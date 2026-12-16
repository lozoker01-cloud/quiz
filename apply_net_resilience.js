#!/usr/bin/env node
// apply_net_resilience.js — устойчивость к плохой сети (прокси, фильтры, «госсеть»): игра больше не «зависает» на вопросе.
// Что делает:
//  1) Сервер терпит паузы связи до 60 с и шлёт keep-alive каждые 10 с (прокси не обрывают «тихое» соединение).
//  2) Если соединение ведущего оборвалось, комната живёт ещё 3 минуты; экран ведущего сам переподключается и получает текущее состояние игры.
//  3) Если экран ведущего или телефон игрока 50 секунд ничего не получал, он сам запрашивает у сервера актуальное состояние.
//  4) Сверху экрана появляется плашка «Связь потеряна…»; режим диагностики: откройте страницу с ?debug=1 (транспорт, последнее событие, ошибки).
// Запуск:  cd /opt/quiz && node apply_net_resilience.js && pm2 restart all   (затем Ctrl+F5 на экране ведущего и обновить страницы игроков)
const fs = require('fs'), path = require('path');
const root = process.cwd();
const FS = path.join(root, 'server.js'), FH = path.join(root, 'public/host.js'), FP = path.join(root, 'public/play.js');
for (const f of [FS, FH]) if (!fs.existsSync(f)) { console.error('✖ Не найден ' + f + '\nЗапускайте из /opt/quiz'); process.exit(1); }
let server = fs.readFileSync(FS, 'utf8'), host = fs.readFileSync(FH, 'utf8'), play = fs.existsSync(FP) ? fs.readFileSync(FP, 'utf8') : null;
const SM = '/* netres_68 */';
if (server.includes(SM) && host.includes(SM) && (!play || play.includes(SM))) { console.log('Уже установлено.'); process.exit(0); }
const fail = m => { console.error('✖ ' + m + '\nНичего не изменено.'); process.exit(1); };
const warns = [];

// ---------- server.js ----------
if (!server.includes(SM)) {
  const A_IO = 'const io = new Server(server);';
  const A_START = 'function startGame(r) {';
  const A_CONN = "io.on('connection', (s) => {";
  for (const a of [A_START, A_CONN]) if ((server.split(a).length - 1) !== 1) fail('В server.js не найден ожидаемый фрагмент: ' + a);
  if (server.includes(A_IO)) server = server.replace(A_IO, () => 'const io = new Server(server, { pingInterval: 10000, pingTimeout: 60000 });');
  else warns.push('не найдена строка создания Server (таймауты связи не изменены)');
  server = server.replace(A_START, () => String.raw`/* netres_68 */
(function () {
  const _to = io.to.bind(io);
  const SKIP = new Set(['answered', 'lobby', 'closed', 'skipped']);
  io.to = function (room) {
    const op = _to(room);
    const r = typeof room === 'string' ? rooms[room] : null;
    if (r && op && typeof op.emit === 'function') {
      const _e = op.emit.bind(op);
      op.emit = function (ev, ...args) { if (!SKIP.has(ev)) r.lastEv = { ev, args, at: Date.now() }; return _e(ev, ...args); };
    }
    return op;
  };
})();
function netReplayArgs(r, p) {
  let a = r.lastEv.args;
  if (a[0] && typeof a[0] === 'object' && a[0].endsAt && a[0].now) {
    a = [Object.assign({}, a[0], { now: Date.now() }, p ? { rejoin: true, answered: p.answer != null } : {})].concat(a.slice(1));
  }
  return a;
}
` + A_START);
  server = server.replace(A_CONN, () => A_CONN + String.raw`
  s.on('host:resume', (d, cb) => {
    const code = d && d.code, r = rooms[code];
    if (!r) return cb && cb({ error: 'Комната не найдена' });
    if (r.hostTimer) { clearTimeout(r.hostTimer); r.hostTimer = null; }
    r.host = s.id; s.join(code); s.data.code = code; s.data.host = true;
    cb && cb({ ok: true, phase: r.phase, kind: r.kind });
    if (r.phase === 'lobby') io.to(r.host).emit('lobby', { board: board(r) });
    else if (r.lastEv) s.emit(r.lastEv.ev, ...netReplayArgs(r, null));
  });
  s.on('player:resync', () => {
    const r = rooms[s.data.code];
    if (!r || s.data.host || s.data.gm || r.phase === 'lobby' || !r.lastEv) return;
    s.emit(r.lastEv.ev, ...netReplayArgs(r, r.players[s.data.pname]));
  });`);
  const reD = /if \(s\.data\.host\) \{ clear\(r\); if \(r\.s && r\.s\.tid\) clearTimeout\(r\.s\.tid\); io\.to\(r\.code\)\.emit\('closed'\); delete rooms\[r\.code\]; return; \}/;
  if (reD.test(server)) server = server.replace(reD, () => "if (s.data.host) { if (r.host && r.host !== s.id) return; if (r.hostTimer) clearTimeout(r.hostTimer); r.hostTimer = setTimeout(() => { if (rooms[r.code] !== r) return; clear(r); if (r.s && r.s.tid) clearTimeout(r.s.tid); io.to(r.code).emit('closed'); delete rooms[r.code]; }, 180000); return; }");
  else warns.push('не найден обработчик отключения ведущего (комната по-прежнему закрывается сразу при обрыве)');
}

// ---------- клиентский код (общий вид для ведущего и игрока) ----------
const COMMON = String.raw`
  var NET = window.__net = { lastEv: '', lastAt: Date.now(), errs: [], reconnects: 0 };
  var bar = document.createElement('div'); bar.id = 'netbar'; bar.textContent = '';
  var st = document.createElement('style');
  st.textContent = '#netbar{position:fixed;top:8px;left:50%;transform:translateX(-50%);z-index:100000;padding:7px 18px;border-radius:20px;background:#b8341e;color:#fff;font:15px Arial,sans-serif;display:none;box-shadow:0 4px 16px rgba(0,0,0,.5)}' +
    '#netdbg{position:fixed;left:6px;bottom:6px;z-index:100000;padding:6px 10px;border-radius:8px;background:rgba(0,0,0,.72);color:#9f9;font:12px/1.4 monospace;max-width:70vw;display:none;white-space:pre-wrap}';
  document.head.appendChild(st); document.body.appendChild(bar);
  function say(t) { bar.textContent = t; bar.style.display = t ? 'block' : 'none'; }
  window.addEventListener('error', function (e) { NET.errs.push((e.message || 'error') + ' @' + String(e.filename || '').split('/').pop() + ':' + (e.lineno || '')); if (NET.errs.length > 5) NET.errs.shift(); });
  window.addEventListener('unhandledrejection', function (e) { NET.errs.push('promise: ' + (e.reason && e.reason.message || e.reason)); if (NET.errs.length > 5) NET.errs.shift(); });
  var dbg = null;
  if (/[?&]debug/.test(location.search) || localStorage.netdebug) {
    dbg = document.createElement('div'); dbg.id = 'netdbg'; dbg.style.display = 'block'; document.body.appendChild(dbg);
    setInterval(function () {
      var tr = ''; try { tr = socket.io.engine.transport.name; } catch (e) {}
      dbg.textContent = (socket.connected ? '● связь есть' : '○ нет связи') + ' | транспорт: ' + (tr || '?') + ' | событие: ' + NET.lastEv + ' (' + Math.round((Date.now() - NET.lastAt) / 1000) + ' с назад) | переподключений: ' + NET.reconnects +
        (NET.errs.length ? '\nОшибки: ' + NET.errs.join(' ; ') : '') + '\n' + navigator.userAgent;
    }, 1000);
  }
  var IDLE_OK = { final: 1, closed: 1, hold: 1, lobby: 1, answered: 1 };
  if (typeof socket.onAny === 'function') socket.onAny(function (ev) { NET.lastAt = Date.now(); if (ev !== 'answered') NET.lastEv = ev; });
  socket.on('disconnect', function () { say('Связь потеряна. Переподключаемся…'); });
  socket.on('connect_error', function () { say('Нет связи с сервером. Пробуем снова…'); });
  socket.on('connect', function () { if (NET.seen) { NET.reconnects++; say('Связь восстановлена'); setTimeout(function () { say(''); }, 2500); } NET.seen = true; });
`;
const HOST_BLOCK = String.raw`
/* netres_68 */
(function () {` + COMMON + String.raw`
  var _emit = socket.emit;
  socket.emit = function (ev) {
    var a = Array.prototype.slice.call(arguments);
    if (ev === 'host:create' && typeof a[a.length - 1] === 'function') {
      var cb = a[a.length - 1];
      a[a.length - 1] = function (res) { if (res && res.code) NET.code = res.code; return cb.apply(this, arguments); };
    }
    return _emit.apply(socket, a);
  };
  function resume() { if (NET.code) socket.emit('host:resume', { code: NET.code }, function (r) { if (r && r.error) say('Комната закрыта: ' + r.error); }); }
  socket.on('connect', function () { if (NET.reconnects > 0 || NET.dropped) { NET.dropped = false; resume(); } });
  socket.on('disconnect', function () { NET.dropped = true; });
  setInterval(function () {
    if (!socket.connected || !NET.code || typeof mode === 'undefined' || mode !== 'quiz') return;
    if (!NET.lastEv || IDLE_OK[NET.lastEv]) return;
    if (Date.now() - NET.lastAt > (window.NETRES_IDLE || 50000)) { NET.lastAt = Date.now(); resume(); }
  }, window.NETRES_TICK || 5000);
})();
`;
const PLAY_BLOCK = String.raw`
/* netres_68 */
(function () {` + COMMON + String.raw`
  socket.on('connect', function () { setTimeout(function () { if (typeof me !== 'undefined' && me) socket.emit('player:resync'); }, 1500); });
  setInterval(function () {
    if (!socket.connected || typeof me === 'undefined' || !me || me.kind !== 'quiz') return;
    if (!NET.lastEv || IDLE_OK[NET.lastEv]) return;
    if (Date.now() - NET.lastAt > (window.NETRES_IDLE || 50000)) { NET.lastAt = Date.now(); socket.emit('player:resync'); }
  }, window.NETRES_TICK || 5000);
})();
`;
if (!host.includes(SM)) host = host.replace(/\n(menu\(\);\s*)$/, (m, g) => '\n' + HOST_BLOCK + '\n' + g) === host ? host + '\n' + HOST_BLOCK : host.replace(/\n(menu\(\);\s*)$/, (m, g) => '\n' + HOST_BLOCK + '\n' + g);
if (play && !play.includes(SM)) play = play + '\n' + PLAY_BLOCK;
if (!play) warns.push('public/play.js не найден: телефоны игроков не получат автоматическое восстановление');
const bak = f => { const b = f + '.bak-netres'; if (!fs.existsSync(b)) fs.copyFileSync(f, b); };
bak(FS); bak(FH); if (play) bak(FP);
fs.writeFileSync(FS, server); fs.writeFileSync(FH, host); if (play) fs.writeFileSync(FP, play);
console.log('✔ Защита от обрывов связи установлена (сервер, экран ведущего' + (play ? ', телефоны игроков' : '') + ')');
warns.forEach(w => console.log('! ' + w));
console.log('Копии: *.bak-netres. Перезапустите сервер: pm2 restart all, затем Ctrl+F5 на экране ведущего и обновите страницы игроков.');
console.log('Диагностика на проблемном компьютере: откройте адрес с «?debug=1» в конце.');
