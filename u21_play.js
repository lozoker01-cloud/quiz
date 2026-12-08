
/* games21 */
(function () {
  const st = document.createElement('style');
  st.textContent = `
  .gp{padding:14px 14px 40px;display:flex;flex-direction:column;gap:12px;align-items:stretch;text-align:center}
  .gp h2{margin:0}
  .gp-role{padding:18px;border-radius:20px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.22);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px)}
  .gp-role .em{font-size:64px}
  .gp-role b{font-size:24px;display:block}
  .gp-btn{font:inherit;color:#fff;padding:13px 14px;border-radius:14px;cursor:pointer;border:1px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);font-size:16px}
  .gp-btn.sel{background:linear-gradient(135deg,rgba(255,196,60,.5),rgba(184,102,255,.5));border-color:#fff}
  .gp-btn:disabled{opacity:.4}
  .gp-g{display:grid;grid-template-columns:1fr 1fr;gap:8px}
  .gp-note{padding:10px 12px;border-radius:12px;background:rgba(6,214,160,.16);border:1px solid rgba(6,214,160,.4);text-align:left}
  .gp-q{padding:10px 12px;border-radius:12px;background:rgba(255,255,255,.08);text-align:left}
  .gp-q .row{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}
  .gp-q .row button{flex:1;min-width:70px}
  .gp-word{font-size:clamp(30px,9vw,54px);font-weight:800;padding:18px;border-radius:20px;background:rgba(255,255,255,.12);word-break:break-word}
  .gp-dark{position:fixed;inset:0;background:#02030a;z-index:50;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;color:#7d86a8;text-align:center;padding:20px}
  .gp-lg{padding:7px 10px;border-radius:10px;background:rgba(255,255,255,.07);text-align:left;font-size:14px}
  .gp-lg b{float:right}
  .gp input.gp-in{font:inherit;color:#fff;background:rgba(0,0,0,.35);border:1px solid rgba(255,255,255,.3);border-radius:12px;padding:12px;width:100%;box-sizing:border-box}
  `;
  document.head.appendChild(st);
})();

const gp = { show: false, t: null, last: '' };
function gpTimer(endsAt, now, id) {
  clearInterval(gp.t); if (!endsAt) return;
  const off = now - Date.now();
  const u = () => { const e = document.getElementById(id); if (!e) return clearInterval(gp.t); const s = Math.max(0, Math.ceil((endsAt - (Date.now() + off)) / 1000)); e.textContent = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  u(); gp.t = setInterval(u, 300);
}

/* ---------- МАФИЯ ---------- */
let MFS = null, MFM = null;
function mfRender() {
  if (!me || me.gm || !MFS || !MFM) return;
  document.body.classList.remove('ny');
  const M = MFM, S = MFS, R = S.rolesInfo;
  clearInterval(gp.t);
  const roleCard = '<div class="gp-role"><div class="em">' + M.emoji + '</div><b>' + esc(M.roleName) + '</b><p class="sub">' + esc(M.desc) + '</p>' +
    (M.mates && M.mates.length ? '<p class="sub">Ваша команда: ' + M.mates.map(x => esc(x.name) + ' ' + R[x.role].e + (x.alive ? '' : ' ☠️')).join(', ') + '</p>' : '') + '</div>';
  const roleToggle = '<button class="gp-btn" id="gprole">' + (gp.show ? '🙈 Скрыть роль' : '👁 Показать мою роль') + '</button>' + (gp.show ? roleCard : '');
  const notes = M.notes.length ? '<div class="gp-note"><b>🔎 Ваши результаты</b>' + M.notes.map(n => '<div>Ночь ' + n.night + ': ' + esc(n.text) + '</div>').join('') + '</div>' : '';
  const timer = S.endsAt ? '<span class="cd sm" id="gpt"></span>' : '';
  const top = '<div class="top"><span class="pill">🕵️ Мафия</span><span class="pill">' + (M.alive ? 'Вы в игре' : '☠️ Вы выбыли') + '</span>' + timer + '</div>';
  let body = '', dark = '';
  const spectate = !M.alive && M.all ? '<div class="sub">Вы выбыли и видите все роли. Молчите и не подсказывайте!</div>' + M.all.map(x => '<div class="gp-lg">' + x.emoji + ' ' + esc(x.name) + ' — ' + esc(x.role) + (x.alive ? '' : ' ☠️') + '</div>').join('') : '';
  if (S.phase === 'roles') {
    body = M.ready ? '<div class="sub">Роль запомнена. Ждём остальных…</div>' + roleToggle : '<h2>Ваша роль</h2>' + roleCard + '<button class="btn big" id="gprdy">Я запомнил роль</button><div class="sub">Никому не показывайте экран!</div>';
  } else if (S.phase === 'night') {
    if (M.act && M.alive) {
      const A = M.act;
      body = '<h2>' + esc(A.prompt) + '</h2>' + (A.done ? '<div class="gp-note">Выбор сделан. Закройте экран.</div>' : '') +
        (A.picks && A.picks.length ? '<div class="sub">Команда выбирает: ' + A.picks.map(p => esc(p.by) + ' → ' + esc(p.to)).join(', ') + '</div>' : '') +
        '<div class="gp-g">' + A.targets.map(t => '<button class="gp-btn ' + (A.sel === t ? 'sel' : '') + '" data-t="' + esc(t) + '" ' + (A.done ? 'disabled' : '') + '>' + esc(t) + '</button>').join('') + '</div>' + notes;
    } else if (M.alive && S.intro && M.team === 'mafia') {
      body = '<h2>🌑 Ночь знакомства</h2>' + roleCard + '<div class="sub">Посмотрите друг на друга. Никто не убивается.</div>';
    } else if (M.alive) {
      dark = '<div class="gp-dark"><div style="font-size:60px">🌙</div><h2 style="color:#aab">Город спит</h2><div>Закройте глаза и не поднимайте голову.</div></div>';
    } else body = '<h2>🌙 Ночь</h2>' + spectate;
  } else if (S.phase === 'vote') {
    if (M.alive && M.vote) {
      body = '<h2>🗳 Кого казним?</h2>' + (S.revote ? '<div class="sub">Переголосование</div>' : '') + '<div class="gp-g">' + M.vote.targets.map(t => '<button class="gp-btn ' + (M.vote.sel === t ? 'sel' : '') + '" data-v="' + esc(t) + '">' + esc(t) + '</button>').join('') +
        '<button class="gp-btn ' + (M.vote.sel === '-' ? 'sel' : '') + '" data-v="">🤷 Воздержаться</button></div>' + notes;
    } else body = '<h2>🗳 Идёт голосование</h2>' + spectate;
  } else if (S.phase === 'final') {
    const W = { city: 'Победили мирные жители', mafia: 'Победила мафия', man: 'Победил маньяк', draw: 'Ничья', ended: 'Игра завершена' };
    const mine = M.team === (S.won === 'city' ? 'city' : S.won);
    body = '<div class="winner" style="font-size:64px">' + (S.won === 'draw' || S.won === 'ended' ? '🤝' : mine ? '🏆' : '😔') + '</div><h2>' + W[S.won] + '</h2>' + roleCard + (M.all || []).map(x => '<div class="gp-lg">' + x.emoji + ' ' + esc(x.name) + ' — ' + esc(x.role) + '</div>').join('') + '<button class="btn" onclick="location.reload()">Ещё раз</button>';
  } else {
    const l = S.last;
    let msg = S.phase === 'morning' ? '☀️ Город просыпается' : S.phase === 'day' ? '🗣 Обсуждение' : S.phase === 'vresult' ? '⚖️ Итог голосования' : '';
    let res = '';
    if (l && (S.phase === 'morning' || S.phase === 'vresult')) res = l.dead.length ? l.dead.map(d => d.avatar + ' ' + esc(d.name) + (d.role ? ' — ' + R[d.role].e + ' ' + esc(R[d.role].n) : '') + ' выбывает').join('<br>') : (l.type === 'night' ? 'Никто не погиб' : 'Никого не казнили');
    body = '<h2>' + msg + '</h2>' + (res ? '<div class="xbox sm">' + res + '</div>' : '') + notes + roleToggle + (M.alive ? '' : spectate) + '<div class="sub">Живые: ' + S.players.filter(p => p.alive).map(p => esc(p.name)).join(', ') + '</div>';
  }
  render('<div class="gp">' + top + body + '</div>' + dark);
  const rb = document.getElementById('gprole'); if (rb) rb.onclick = () => { gp.show = !gp.show; mfRender(); };
  const rd = document.getElementById('gprdy'); if (rd) rd.onclick = () => socket.emit('m:ready');
  document.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { if (navigator.vibrate) navigator.vibrate(40); socket.emit('m:act', b.dataset.t); });
  document.querySelectorAll('[data-v]').forEach(b => b.onclick = () => { if (navigator.vibrate) navigator.vibrate(40); socket.emit('m:vote', b.dataset.v); });
  if (S.endsAt) gpTimer(S.endsAt, S.now, 'gpt');
}
socket.on('m:state', st => { MFS = st; mfRender(); });
socket.on('m:me', m => { MFM = m; mfRender(); });

/* ---------- КРОКОДИЛ ---------- */
let CRS = null, CRM = null;
function crRender() {
  if (!me || me.gm || !CRS || !CRM) return;
  const S = CRS, M = CRM; clearInterval(gp.t);
  if (S.phase === 'final') {
    const pos = S.board.findIndex(p => p.name === me.name) + 1;
    render('<div class="pform"><div class="winner">' + (pos === 1 ? '👑' : '🏁') + '</div><h1>Игра окончена</h1><p class="sub">Ваше место: <b>' + pos + '</b></p><button class="btn" onclick="location.reload()">Ещё раз</button></div>');
    return;
  }
  const mine = (S.board.find(p => p.name === me.name) || {}).score || 0;
  const top = '<div class="top"><span class="pill">🐊 Крокодил</span><span class="pill">Очки: ' + mine + '</span><span class="cd sm" id="gpt"></span></div>';
  let body = '';
  const lens = S.lens ? '<div class="sub">Букв: ' + S.lens.join(' + ') + '</div>' : '';
  if (S.phase === 'ready') {
    body = M.exp ? '<h2>Ваша очередь показывать!</h2><div class="sub">Категория: ' + esc(S.cat) + ' · ' + esc(S.diff) + '</div><div class="sub">Слово увидите только вы. Нажмите, когда будете готовы — пойдёт время.</div><button class="btn big" id="cgo">Я готов показывать</button>'
      : '<h2>Показывает ' + esc(S.exp.name) + '</h2><div class="sub">Категория: ' + esc(S.cat) + '</div>' + lens + '<div class="sub">Смотрите на экран и угадывайте вслух.</div>';
  } else if (S.phase === 'play') {
    body = M.exp ? '<div class="sub">Категория: ' + esc(M.cat) + '</div><div class="gp-word">' + esc(M.word) + '</div><div class="sub">Показывайте без слов и звуков!</div>' +
      '<button class="gp-btn" id="cskip" ' + (M.skipsLeft > 0 ? '' : 'disabled') + '>🔄 Другое слово (' + M.skipsLeft + ')</button><h2>Кто угадал?</h2><div class="gp-g">' + M.targets.map(t => '<button class="gp-btn" data-g="' + esc(t) + '">' + esc(t) + '</button>').join('') + '</div>'
      : '<h2>Угадывайте!</h2><div class="sub">Показывает ' + esc(S.exp.name) + ' · ' + esc(S.cat) + '</div>' + lens + '<div class="sub">Называйте слово вслух. Угадавший — следующим показывает.</div>';
  } else if (S.phase === 'result') {
    const l = S.last || {};
    body = '<h2>Слово: ' + esc(l.word || '') + '</h2><div class="xbox sm">' + (l.guesser ? '🎉 Угадал(а): ' + esc(l.guesser.name) : l.foul ? '🚫 Фол' : l.idle ? '😴 Не успели начать' : '⏰ Время вышло') + '</div>';
  }
  render('<div class="gp">' + top + body + '</div>');
  const g = document.getElementById('cgo'); if (g) g.onclick = () => socket.emit('c:go');
  const k = document.getElementById('cskip'); if (k) k.onclick = () => socket.emit('c:skip');
  document.querySelectorAll('[data-g]').forEach(b => b.onclick = () => { if (navigator.vibrate) navigator.vibrate(60); socket.emit('c:guess', b.dataset.g); });
  if (S.phase === 'play') gpTimer(S.endsAt, S.now, 'gpt');
}
socket.on('c:state', st => { CRS = st; crRender(); });
socket.on('c:me', m => { CRM = m; crRender(); });

/* ---------- ДАНЕТКИ ---------- */
let DNS = null, DNM = null, dnText = '';
function dnRender() {
  if (!me || me.gm || !DNS || !DNM) return;
  const ae = document.activeElement, hadFocus = !!(ae && ae.id === 'dnin'); if (hadFocus) dnText = ae.value;
  const S = DNS, M = DNM; clearInterval(gp.t);
  if (S.phase === 'final') {
    const pos = S.board.findIndex(p => p.name === me.name) + 1;
    render('<div class="pform"><div class="winner">' + (pos === 1 ? '👑' : '🏁') + '</div><h1>Игра окончена</h1><p class="sub">Ваше место: <b>' + pos + '</b></p><button class="btn" onclick="location.reload()">Ещё раз</button></div>');
    return;
  }
  const top = '<div class="top"><span class="pill">🔍 Данетки ' + S.no + '</span><span class="pill">' + (M.narr ? '🎙 Вы — ведущий' : 'Ведущий: ' + esc(S.narr.name)) + '</span></div>';
  const logHtml = '<div class="sub">Вопросов: ' + S.qcount + '</div>' + S.log.slice(-6).map(l => '<div class="gp-lg">' + esc(l.by) + ': ' + esc(l.text) + (l.ans ? '<b>' + esc(l.ans) + '</b>' : '') + '</div>').join('');
  let body = '';
  if (M.narr) {
    const btns = q => (q.type === 'q' ? [['yes', '✅ Да'], ['no', '❌ Нет'], ['any', '🤷 Не важно'], ['bad', '⚠️ Не так']] : [['right', '🏆 Верно!'], ['close', '🔥 Близко'], ['wrong', '❌ Нет']])
      .map(b => '<button class="gp-btn" data-qa="' + q.id + '|' + b[0] + '">' + b[1] + '</button>').join('');
    body = '<div class="gp-role" style="text-align:left"><b>' + esc(S.title) + '</b><p class="sub">' + esc(S.text) + '</p><p><b>🔑 Решение:</b> ' + esc(M.answer) + '</p></div>';
    if (S.phase === 'play') {
      body += '<div class="gp-g"><button class="gp-btn" id="dhint" ' + (M.hintOn ? 'disabled' : '') + '>💡 Подсказка всем</button><button class="gp-btn" id="dreveal">🏳 Показать решение</button></div>' +
        '<h2>Вопросы (' + M.queue.length + ')</h2>' + (M.queue.length ? M.queue.map(q => '<div class="gp-q">' + (q.type === 'g' ? '💡 ВЕРСИЯ' : '❓') + ' <b>' + esc(q.by) + '</b>: ' + esc(q.text) + '<div class="row">' + btns(q) + '</div></div>').join('') : '<div class="sub">Пока вопросов нет. Можете отвечать и вслух.</div>') + logHtml;
    } else body += '<div class="xbox sm">' + (S.how && S.how.by ? '🏆 Разгадал(а) ' + esc(S.how.by.name) : 'Не разгадали') + '</div><button class="btn big" id="dnext">▶ Следующая ситуация</button>';
  } else {
    body = '<div class="gp-role" style="text-align:left"><b>' + esc(S.title) + '</b><p class="sub">' + esc(S.text) + '</p>' + (S.hint ? '<p>💡 ' + esc(S.hint) + '</p>' : '') + '</div>';
    if (S.phase === 'play') body += '<input class="gp-in" id="dnin" maxlength="160" placeholder="Вопрос (ответ «да» или «нет») или версия" value="' + esc(dnText) + '"><div class="gp-g"><button class="gp-btn" id="dq">❓ Спросить</button><button class="gp-btn" id="dg">💡 Моя версия</button></div>' + logHtml;
    else body += '<div class="xbox sm">📖 ' + esc(S.answer) + '</div>' + (S.how && S.how.by ? '<div class="sub">🏆 Разгадал(а) ' + esc(S.how.by.name) + '</div>' : '');
  }
  render('<div class="gp">' + top + body + '</div>');
  const on = (id, fn) => { const e = document.getElementById(id); if (e) e.onclick = fn; };
  const send = type => { const i = document.getElementById('dnin'); const t = i ? i.value.trim() : ''; if (t.length < 2) return; socket.emit('d:q', t, type); dnText = ''; i.value = ''; };
  on('dq', () => send('q')); on('dg', () => send('g'));
  on('dhint', () => socket.emit('d:hint')); on('dreveal', () => confirm('Показать решение? Ситуация будет закрыта.') && socket.emit('d:reveal')); on('dnext', () => socket.emit('d:next'));
  const inp = document.getElementById('dnin'); if (inp) inp.oninput = () => { dnText = inp.value; };
  document.querySelectorAll('[data-qa]').forEach(b => b.onclick = () => { const [id, a] = b.dataset.qa.split('|'); socket.emit('d:ans', +id, a); });
  if (hadFocus && inp) { inp.focus(); try { inp.setSelectionRange(inp.value.length, inp.value.length); } catch (e) {} }
}
socket.on('d:state', st => { DNS = st; dnRender(); });
socket.on('d:me', m => { DNM = m; dnRender(); });
