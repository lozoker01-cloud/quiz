const socket = io();
const app = document.getElementById('app');
const render = h => { app.innerHTML = '<div class="screen">' + h + '</div>'; };
const SHAPES = ['▲','◆','●','■'];
let me = null, raf = null, moneyOn = false, tInt = null, B = null, BM = null, W = null, WM = null;
let nyEnds = 0, nyOff = 0, nyPaused = false, nyPausedAt = 0, nyScore = 0, GM = null, gmTo = '', gmText = '', lastScreen = null;
let avatar = localStorage.qavatar || AVATARS[Math.floor(Math.random() * AVATARS.length)];

function joinForm(err = '') {
  const code = new URLSearchParams(location.search).get('code') || localStorage.qcode || '';
  render(`<div class="pform"><h1 class="logo small">PartyQuiz</h1>
    <input id="code" inputmode="numeric" maxlength="4" placeholder="Код комнаты" value="${esc(code)}">
    <input id="name" maxlength="14" placeholder="Ваше имя" value="${esc(localStorage.qname || '')}">
    <input id="pass" type="password" placeholder="Пароль (только для ведущего)" style="display:none">
    <div class="sub">Выберите аватар</div>
    <div class="avgrid">${AVATARS.map(a => `<button class="avb ${a === avatar ? 'sel' : ''}" data-a="${a}">${a}</button>`).join('')}</div>
    <div class="err">${esc(err)}</div>
    <button id="go" class="btn big">Играть</button></div>`);
  const nameEl = document.getElementById('name'), passEl = document.getElementById('pass');
  const chk = () => { passEl.style.display = nameEl.value.trim().toLowerCase() === 'admin' ? '' : 'none'; };
  nameEl.oninput = chk; chk();
  document.querySelectorAll('.avb').forEach(b => b.onclick = () => {
    avatar = b.dataset.a;
    document.querySelectorAll('.avb').forEach(x => x.classList.toggle('sel', x === b));
  });
  document.getElementById('go').onclick = () => {
    const code = document.getElementById('code').value.trim();
    const name = nameEl.value.trim(), pass = passEl.value;
    socket.emit('player:join', { code, name, avatar, pass }, r => {
      if (r.error) return joinForm(r.error);
      localStorage.qcode = code; localStorage.qname = name; localStorage.qavatar = avatar; me = r;
      if (name.toLowerCase() === 'admin') sessionStorage.qpass = pass;
      if (r.kind === 'secret') document.body.classList.add('ny');
      if (r.gm) gmRender(); else wait('Вы в игре! Ждите старта на большом экране.');
    });
  };
}
function wait(t) {
  cancelAnimationFrame(raf);
  render(`<div class="pform"><div class="bigav" style="background:${me.color}">${me.avatar}</div>
    <h2>${esc(me.name)}</h2><p class="sub">${esc(t)}</p></div>`);
}

socket.on('connect', () => {
  if (me) socket.emit('player:join', { code: localStorage.qcode, name: localStorage.qname, avatar, pass: sessionStorage.qpass || '' }, () => {});
});
socket.on('lobby', () => me && !me.gm && me.kind && !lastScreen && wait('Вы в игре! Ждите старта.'));
socket.on('intro', d => me && wait(`Раунд ${d.round}: ${d.title}`));
socket.on('skipped', () => me && wait('Ведущий пропустил вопрос'));

function drawQuestion(q, emitName) {
  cancelAnimationFrame(raf);
  render(`<div class="pq"><div class="top"><span class="pill">${q.hard ? '🔥 ХАРД · ' : ''}${q.num ? 'Вопрос ' + q.num : esc(q.lvlTitle || 'Вопрос')}</span>
    <div class="phtimer"><div class="tbar"><div id="ptb"></div></div><b id="pcd"></b></div></div>
    ${q.letters ? `<div class="lettersrow">${q.letters.map(c => `<span class="lt ${c === '_' ? '' : 'on'}">${c === '_' ? '' : esc(c)}</span>`).join('')}</div>` : ''}
    <div class="pgrid">${q.options.map((o, i) => `<button class="pbtn c${i}" data-i="${i}">
      <b>${SHAPES[i]}</b><span>${esc(o)}</span></button>`).join('')}</div>
    ${emitName === 'ny:answer' && q.pq ? '<div class="guessrow"><input id="g" placeholder="Знаете волшебное слово?" autocomplete="off"><button id="gb" class="btn">OK</button><div class="err" id="gm"></div></div>' : ''}</div>`);
  nyEnds = q.endsAt; nyOff = q.now - Date.now();
  const total = q.time * 1000;
  const tick = () => {
    const left = nyPaused ? (nyEnds - nyPausedAt - nyOff) : Math.max(0, nyEnds - (Date.now() + nyOff));
    const b = document.getElementById('ptb'), c = document.getElementById('pcd');
    if (!b) return;
    b.style.width = (Math.max(0, Math.min(1, left / total)) * 100) + '%'; c.textContent = Math.ceil(Math.max(0, left) / 1000);
    if (left > 0 || nyPaused) raf = requestAnimationFrame(tick);
  };
  tick();
  document.querySelectorAll('.pbtn').forEach(b => b.onclick = () => {
    if (navigator.vibrate) navigator.vibrate(40);
    socket.emit(emitName, +b.dataset.i);
  });
  bindGuess();
}
socket.on('question', q => {
  if (!me) return;
  if (q.answered) return wait('Ответ принят. Ждём остальных…');
  drawQuestion(q, 'player:answer');
});
socket.on('locked', () => wait('Ответ принят. Ждём остальных…'));
socket.on('ny:locked', () => me && !me.gm && wait('Ответ принят. Ждём остальных…'));

function drawResult(r) {
  cancelAnimationFrame(raf);
  const title = !r.answered ? '⏰ Время вышло' : r.correct ? '✅ Верно!' : '❌ Мимо';
  const clean = s => String(s).replace(/^(✅ Верно|❌ Не так)\. /, '');
  const expl = r.exc ? clean(r.exc) : '';
  render(`<div class="pform ${r.correct ? 'ok' : 'bad'}"><h1>${title}</h1>
    ${r.correct ? `<div class="gainbig">+${r.gain}</div>
      <p class="sub">за скорость: ${r.speed}${r.bonus ? ` · серия 🔥${r.streak}: +${r.bonus}` : ''}</p>` : ''}
    <p class="sub">Всего очков: <b>${r.score}</b> · место <b>${r.rank}</b></p>
    ${r.letter ? `<div class="xbox sm ok">✨ Открыта буква: <b>${esc(r.letter.ch)}</b></div>` : ''}
    ${r.ex && !r.correct ? `<div class="xbox sm">Ваш ответ: ${esc(clean(r.ex))}</div>` : ''}
    ${expl ? `<div class="xbox sm">📖 ${esc(expl)}</div>` : ''}</div>`);
}
socket.on('result', r => { if (me) drawResult(r); });
socket.on('ny:result', r => { if (me && !me.gm) { nyScore = r.score; drawResult(r); } });
socket.on('scores', () => me && wait('Итоги раунда на большом экране'));
function drawFinal(board, title) {
  cancelAnimationFrame(raf);
  const pos = board.findIndex(p => p.name === me.name) + 1;
  const win = pos === 1;
  render(`<div class="pform"><div class="winner">${win ? '👑' : '🏁'}</div><h1>${title || (win ? 'Вы победили!' : 'Игра окончена')}</h1>
    <p class="sub">Ваше место: <b>${pos}</b></p>
    ${win ? '<div class="hint">Тапайте по экрану — летят деньги! 💸</div>' : ''}
    <button class="btn" onclick="location.reload()">Ещё раз</button></div>`);
  if (win) {
    confetti(); document.body.classList.add('tap');
    if (!moneyOn) { moneyOn = true; enableMoney(); }
    for (let i = 0; i < 5; i++) setTimeout(() => moneyBurst(innerWidth * (.2 + Math.random() * .6), innerHeight * .5), i * 300);
  }
}
socket.on('final', ({ board }) => { if (me) drawFinal(board); });

const BPH = { brief: 'Брифинг на главном экране', reveal: 'Откройте одну карту', discuss: 'Обсуждение — убеждайте других', vote: 'Голосуйте: кого изгнать?', result: 'Итог раунда на экране', final: 'Игра окончена' };
function bTimer() {
  clearInterval(tInt);
  if (!B || !B.endsAt) return;
  const off = B.now - Date.now();
  const upd = () => { const el = document.getElementById('bt'); if (!el) return clearInterval(tInt); const s = Math.max(0, Math.ceil((B.endsAt - (Date.now() + off)) / 1000)); el.textContent = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  upd(); tInt = setInterval(upd, 300);
}
function bRender() {
  if (!me || !B || !BM) return;
  const sc = B.scenario;
  const cards = BM.cards.map(c => `<div class="mycard ${c.revealed ? 'open' : ''}">
    <small>${esc(c.label)} ${c.revealed ? '· открыта' : '· скрыта'}</small><div>${esc(c.text)}</div>
    ${B.phase === 'reveal' && BM.canReveal && !c.revealed && c.id !== 0 ? `<button class="btn small rv" data-id="${c.id}">Открыть всем</button>` : ''}</div>`).join('');
  let action = '';
  if (!BM.alive) action = '<div class="xbox sm">☠️ Вы изгнаны. Наблюдайте за игрой.</div>';
  else if (B.phase === 'vote') {
    action = BM.vote ? `<div class="xbox sm">Ваш голос: <b>${esc(BM.vote)}</b></div>` :
      `<div class="sub">Кого изгнать?</div><div class="votegrid">${B.players.filter(p => p.alive && p.name.toLowerCase() !== me.name.toLowerCase()).map(p => `<button class="votebtn" data-n="${esc(p.name)}"><span class="av" style="background:${p.color}">${p.avatar}</span>${esc(p.name)}</button>`).join('')}</div>`;
  } else if (B.phase === 'reveal') action = BM.canReveal ? '<div class="sub">Выберите карту и откройте её</div>' : '<div class="sub">Карта открыта. Ждём остальных…</div>';
  if (B.phase === 'final') {
    const win = B.survivors.some(p => p.name.toLowerCase() === me.name.toLowerCase());
    render(`<div class="pform"><div class="winner">${win ? '🛡️' : '☠️'}</div><h1>${win ? 'Вы в бункере!' : 'Вы остались снаружи'}</h1><button class="btn" onclick="location.reload()">Ещё раз</button></div>`);
    return;
  }
  render(`<div class="bp"><div class="top"><span class="pill">${B.round ? 'Раунд ' + B.round : 'Старт'}</span><span class="cd sm" id="bt"></span></div>
    <div class="sub">${esc(BPH[B.phase])}</div>
    <div class="xbox sm">☢️ ${esc(sc.disaster)} · 🛡️ ${esc(sc.bunker)} · мест: ${B.places}</div>
    ${action}<div class="mycards">${cards}</div></div>`);
  document.querySelectorAll('.rv').forEach(b => b.onclick = () => socket.emit('b:reveal', +b.dataset.id));
  document.querySelectorAll('.votebtn').forEach(b => b.onclick = () => { if (navigator.vibrate) navigator.vibrate(40); socket.emit('b:vote', b.dataset.n); });
  bTimer();
}
socket.on('b:state', st => { B = st; bRender(); });
socket.on('b:me', m => { BM = m; bRender(); });

function wRender(msg) {
  if (!me || !W || !WM) return;
  if (W.phase === 'final') {
    const mine = W.players.find(p => p.name === me.name);
    render(`<div class="pform"><div class="winner">${WM.solved ? '🏆' : '🎭'}</div><h1>${WM.solved ? 'Вы угадали!' : 'Время вышло'}</h1>
      <p class="sub">Ваш персонаж: <b>${mine && mine.char ? mine.char.e + ' ' + esc(mine.char.n) : ''}</b></p>
      <p class="sub">Очки: <b>${WM.score}</b></p><button class="btn" onclick="location.reload()">Ещё раз</button></div>`);
    return;
  }
  const others = WM.others.map(o => `<div class="wcard"><span class="av" style="background:${o.color}">${o.avatar}</span>
    <div class="wn"><small>${esc(o.name)}</small><b>${o.char.e} ${esc(o.char.n)}</b></div><em>${esc(o.char.c)}</em></div>`).join('');
  render(`<div class="wp"><div class="top"><span class="pill">🎭 Кто я?</span><span class="pill">Ошибок: ${WM.wrong}</span></div>
    ${WM.solved ? `<div class="xbox sm ok">✅ Вы — ${WM.own.e} <b>${esc(WM.own.n)}</b>! Очки: ${WM.score}</div>` : `
      <div class="sub">Ваш персонаж скрыт. Узнайте у остальных, задавая вопросы «да/нет».</div>
      ${WM.hint ? `<div class="xbox sm">💡 Категория: <b>${esc(WM.hint)}</b></div>` : ''}
      <div class="guess"><input id="g" placeholder="Кто я?" autocomplete="off"><button id="gb" class="btn">Ответить</button></div>
      <div class="err" id="gm">${esc(msg || '')}</div>
      ${WM.hint ? '' : '<button id="hint" class="btn ghost">💡 Подсказка (−100)</button>'}`}
    <div class="sub">Вот кто есть кто у остальных:</div><div class="wlist">${others}</div></div>`);
  const gb = document.getElementById('gb'), g = document.getElementById('g');
  if (gb) {
    const send = () => { const t = g.value.trim(); if (!t) return; socket.emit('w:guess', t, r => { wRender(r && r.msg); }); };
    gb.onclick = send; g.onkeydown = e => { if (e.key === 'Enter') send(); };
  }
  const hint = document.getElementById('hint'); if (hint) hint.onclick = () => socket.emit('w:hint');
}
socket.on('w:state', st => { W = st; if (WM) wRender(); });
socket.on('w:me', m => { WM = m; wRender(); });
socket.on('w:final', st => { W = st; wRender(); });

function bindGuess() {
  const g = document.getElementById('g'), gb = document.getElementById('gb'), m = document.getElementById('gm');
  if (!gb) return;
  const send = () => {
    const t = g.value.trim(); if (!t) return;
    socket.emit('ny:guess', t, r => { if (m) { m.textContent = (r && r.msg) || ''; m.style.color = r && r.ok ? '#06d6a0' : ''; } if (r && r.ok) g.value = ''; });
  };
  gb.onclick = send; g.onkeydown = e => { if (e.key === 'Enter') send(); };
}
socket.on('ny:begin', () => document.body.classList.add('ny'));
socket.on('ny:screen', p => {
  if (!me || me.gm) { if (me && me.gm) { lastScreen = p; gmRender(); } return; }
  lastScreen = p; cancelAnimationFrame(raf); clearInterval(tInt);
  document.body.classList.add('ny');
  const head = `<div class="nyhead">❄ ${esc(p.lvlTitle || p.title || '')} ❄</div>`;
  if (p.kind === 'q') return drawQuestion(p, 'ny:answer');
  if (p.kind === 'story') render(`<div class="nystage">${head}<div class="storybox"><h1>${esc(p.title)}</h1><p class="storytext sm">${esc(p.text)}</p><p class="sub">🎤 Ведущий читает рассказ вслух</p></div></div>`);
  else if (p.kind === 'round') render(`<div class="nystage center"><div class="bigemoji">${p.emoji || '🎄'}</div><h2>${esc(p.lvlTitle)}</h2><h1>${esc(p.title)}</h1><p class="sub">${esc(p.desc)}</p></div>`);
  else if (p.kind === 'code') {
    render(`<div class="nystage center"><h1>Волшебное слово</h1><div class="lettersrow">${p.pattern.map(c => `<span class="lt ${c === '_' ? '' : 'on'}">${c === '_' ? '' : esc(c)}</span>`).join('')}</div>
      <div class="guessrow"><input id="g" placeholder="Введите слово" autocomplete="off"><button id="gb" class="btn">OK</button><div class="err" id="gm"></div></div></div>`);
    bindGuess();
  } else if (p.kind === 'party') render(`<div class="nystage center"><div class="bigemoji">🎄🎶</div><h1>С Новым годом!</h1><p class="sub">Танцуем, пока играет музыка. Очки: <b>${nyScore}</b></p></div>`);
  else if (p.kind === 'riddle') {
    render(`<div class="nystage">${head}<h1>🔐 Загадка двери</h1><div class="riddlebox">${esc(p.text)}</div>${(p.hints || []).map(h => `<div class="fact">💡 ${esc(h)}</div>`).join('')}
      <div class="guessrow"><input id="g" placeholder="Ваш ответ" autocomplete="off"><button id="gb" class="btn">OK</button><div class="err" id="gm"></div></div></div>`);
    bindGuess();
  } else if (p.kind === 'riddleok') render(`<div class="nystage center"><div class="bigemoji">🔓</div><h1>Дверь открыта!</h1><p class="sub">Ответ: <b>${esc(p.answer)}</b>${p.by ? ' · ' + esc(p.by) : ''}</p></div>`);
  else if (p.kind === 'break') {
    render(`<div class="nystage center"><div class="bigemoji">☕</div><h1>${esc(p.title)}</h1><span class="cd" id="nycd"></span></div>`);
    const off = p.now - Date.now();
    tInt = setInterval(() => { const el = document.getElementById('nycd'); if (!el) return clearInterval(tInt); const s = Math.max(0, Math.ceil((p.endsAt - (Date.now() + off)) / 1000)); el.textContent = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }, 300);
  } else if (p.kind === 'gate') render(`<div class="nystage center"><div class="bigemoji">🚪</div><h1>Ведущий решает, что дальше…</h1></div>`);
  else if (p.kind === 'credits') render(`<div class="nystage center"><div class="bigemoji">🎬</div><h1>Титры</h1><p class="sub">Смотрите на большой экран</p></div>`);
  else if (p.kind === 'final') drawFinal(p.board, '🎄 С Новым годом! 🎄');
});
socket.on('ny:time', t => {
  if (!me || me.gm) return;
  if (t.endsAt) { nyEnds = t.endsAt; nyOff = t.now - Date.now(); }
  if (t.paused && !nyPaused) { nyPaused = true; nyPausedAt = Date.now(); document.body.insertAdjacentHTML('beforeend', '<div id="pauseov" class="pauseov">⏸ Пауза</div>'); }
  if (!t.paused && nyPaused) { nyPaused = false; const o = document.getElementById('pauseov'); if (o) o.remove(); }
});
socket.on('ny:me', m => { nyScore = m.score; });
socket.on('ny:hint', h => { if (me && !me.gm) nyToast(h.to === 'all' ? '💡 ' + h.text : '💡 Подсказка для вас: ' + h.text); });
socket.on('ny:codesolved', d => { if (me && !me.gm) nyToast(d.by ? '🎉 ' + d.by + ' угадал(а) слово!' : '✨ Слово: ' + d.word); });
socket.on('ny:letter', d => { if (me && !me.gm) nyToast('✨ Открыта буква: ' + d.ch); });
socket.on('ny:unlock', () => { if (me && !me.gm) nyToast('🚪 Двери уровней открываются!'); });
function nyToast(t) { const el = document.createElement('div'); el.className = 'toast'; el.textContent = t; document.body.appendChild(el); if (navigator.vibrate) navigator.vibrate(80); setTimeout(() => el.remove(), 9000); }

/* ---------- Панель ведущего (Admin) ---------- */
socket.on('gm:state', st => { if (me && me.gm) { GM = st; gmRender(); } });
socket.on('gm:toast', t => nyToast(t));
const PHN = { lobby: 'Ожидание', story: 'Рассказ', round: 'Раунд', q: 'Вопрос', reveal: 'Ответ', code: 'Волшебное слово', party: 'Праздник', riddle: 'Загадка', riddleok: 'Дверь открыта', break: 'Пауза/антракт', gate: 'Ожидает решения', credits: 'Титры', final: 'Финал', loading: 'Загрузка' };
function gmRender() {
  if (!me || !me.gm) return;
  const g = GM;
  if (!g) return render('<div class="pform"><h2>🎅 Ведущий</h2><p class="sub">Подключено. Ждём данные…</p></div>');
  const ae = document.activeElement; if (ae && ae.id === 'gmtext') { gmText = ae.value; return; }
  const clean = s => String(s || '').replace(/^(✅ Верно|❌ Не так)\. /, '');
  const row = arr => `<div class="gmrow">${arr.join('')}</div>`;
  const btn = (id, label, cls = '') => `<button class="gmb ${cls}" id="${id}">${label}</button>`;
  const players = g.players.map(p => `<div class="gmp"><span class="gpn">${p.avatar} ${esc(p.name)} <b>${p.score}</b>${p.online ? '' : ' 📴'}</span>
    <span><button class="pm h1" data-n="${esc(p.name)}">💡</button><button class="pm" data-n="${esc(p.name)}" data-d="-100">−100</button><button class="pm" data-n="${esc(p.name)}" data-d="100">+100</button><button class="pm" data-n="${esc(p.name)}" data-d="500">+500</button></span></div>`).join('');
  if (!gmTo || !g.players.some(p => p.name === gmTo)) gmTo = g.players[0] ? g.players[0].name : '';
  const opts = g.players.map(p => `<option value="${esc(p.name)}" ${p.name === gmTo ? 'selected' : ''}>${p.avatar} ${esc(p.name)}</option>`).join('');
  render(`<div class="gm"><div class="gmtop"><b>🎅 Ведущий</b><span class="pill">${PHN[g.phase] || g.phase}${g.lvl ? ' · ур. ' + g.lvl : ''}</span>${g.paused ? '<span class="pill red">⏸ ПАУЗА</span>' : ''}</div>
   ${g.phase === 'lobby' ? btn('gstart', '🎄 Запустить сказку', 'main') : ''}
   ${g.story ? `<div class="gmq"><b>📖 Читайте вслух: ${esc(g.story.title)}</b><div style="font-size:17px;line-height:1.5">${esc(g.story.text)}</div>${btn('gnext0', '✅ Прочитал — Дальше', 'main')}</div>` : ''}
   ${g.q ? `<div class="gmq"><small>Вопрос:</small> ${esc(g.q.t)}<br><small>Верный ответ:</small> <b>${esc(g.q.correct)}</b>${g.q.hint ? '<br><small>Подсказка:</small> ' + esc(g.q.hint) : ''}
     ${g.q.expl ? '<br><small>' + esc(clean(g.q.expl)) + '</small>' : ''}<br><small>Ответили: ${g.answered}/${g.total}</small></div>` : ''}
   ${g.riddle ? `<div class="gmq"><small>Ответ на загадку:</small> <b>${esc(g.riddle.answer)}</b></div>` : ''}
   ${['code', 'q', 'reveal'].includes(g.phase) ? `<div class="gmq"><small>Слово:</small> <b>${esc(g.word)}</b> · букв открыто ${g.letters}/${g.len}</div>` : ''}
   ${g.phase === 'gate' ? row([btn('gyes', '✅ Открыть доп. уровень', 'main'), btn('gno', '🎆 Завершить финалом')]) : ''}
   ${row([btn('gpause', g.paused ? '▶ Продолжить' : '⏸ Пауза'), btn('gnext', '⏭ Дальше'), btn('gskip', '🗑 Пропустить вопрос')])}
   ${row([btn('gt10', '+10 сек'), btn('gt30', '+30 сек'), btn('gtm10', '−10 сек')])}
   ${row([btn('gopen', '🔓 Открыть дверь'), btn('gletter', '🔤 Открыть букву'), btn('greplay', '🔁 Повтор экрана')])}
   <div class="gmq"><b>💡 Подсказки</b>
     ${row([btn('gh1', 'Всем: убрать вариант'), btn('gh2', 'Всем: подсказка вопроса')])}
     <div class="sub">Кому:</div><select id="gmsel" class="gmsel">${opts}</select>
     ${row([btn('gh3', 'Ему: убрать вариант')])}
     <input id="gmtext" placeholder="Свой текст подсказки" value="${esc(gmText)}">
     ${row([btn('gh4', 'Текст всем'), btn('gh5', 'Текст ему')])}</div>
   <div class="gmq"><b>🏆 Игроки и баллы</b> <small>(💡 — подсказка «убрать вариант» этому игроку)</small><div class="gmplayers">${players}</div></div>
   ${btn('gend', '🎆 Завершить игру (финал)', 'danger')}</div>`);
  const on = (id, fn) => { const e = document.getElementById(id); if (e) e.onclick = fn; };
  const txt = () => (document.getElementById('gmtext') || {}).value || '';
  const sel = () => (document.getElementById('gmsel') || {}).value || gmTo;
  on('gstart', () => socket.emit('gm:start'));
  on('gnext0', () => socket.emit('gm:next'));
  on('gpause', () => socket.emit('gm:pause', !g.paused));
  on('gnext', () => socket.emit('gm:next')); on('gskip', () => confirm('Пропустить вопрос?') && socket.emit('gm:skipq'));
  on('gt10', () => socket.emit('gm:time', 10)); on('gt30', () => socket.emit('gm:time', 30)); on('gtm10', () => socket.emit('gm:time', -10));
  on('gopen', () => socket.emit('gm:open')); on('gletter', () => socket.emit('gm:letter')); on('greplay', () => socket.emit('gm:replay'));
  on('gyes', () => socket.emit('gm:gate', true)); on('gno', () => socket.emit('gm:gate', false));
  on('gend', () => confirm('Завершить игру финалом?') && socket.emit('gm:end'));
  on('gh1', () => socket.emit('gm:hint', { to: 'all', mode: 'eliminate' }));
  on('gh2', () => socket.emit('gm:hint', { to: 'all', mode: 'preset' }));
  on('gh3', () => socket.emit('gm:hint', { to: sel(), mode: 'eliminate' }));
  on('gh4', () => { gmText = txt(); socket.emit('gm:hint', { to: 'all', mode: 'text', text: gmText }); });
  on('gh5', () => { gmText = txt(); socket.emit('gm:hint', { to: sel(), mode: 'text', text: gmText }); });
  const se = document.getElementById('gmsel'); if (se) se.onchange = () => { gmTo = se.value; };
  const te = document.getElementById('gmtext'); if (te) te.oninput = () => { gmText = te.value; };
  document.querySelectorAll('.pm').forEach(b => b.onclick = () => b.classList.contains('h1')
    ? socket.emit('gm:hint', { to: b.dataset.n, mode: 'eliminate' })
    : socket.emit('gm:points', { name: b.dataset.n, delta: +b.dataset.d }));
}

socket.on('closed', () => { me = null; GM = null; joinForm('Игра закрыта хостом'); });
joinForm();
