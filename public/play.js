const socket = io();
const app = document.getElementById('app');
const render = h => { app.innerHTML = '<div class="screen">' + h + '</div>'; };
const SHAPES = ['▲','◆','●','■'];
let me = null, raf = null, moneyOn = false, tInt = null, B = null, BM = null, W = null, WM = null;
let avatar = localStorage.qavatar || AVATARS[Math.floor(Math.random() * AVATARS.length)];

function joinForm(err = '') {
  const code = new URLSearchParams(location.search).get('code') || localStorage.qcode || '';
  render(`<div class="pform"><h1 class="logo small">PartyQuiz</h1>
    <input id="code" inputmode="numeric" maxlength="4" placeholder="Код комнаты" value="${esc(code)}">
    <input id="name" maxlength="14" placeholder="Ваше имя" value="${esc(localStorage.qname || '')}">
    <div class="sub">Выберите аватар</div>
    <div class="avgrid">${AVATARS.map(a => `<button class="avb ${a === avatar ? 'sel' : ''}" data-a="${a}">${a}</button>`).join('')}</div>
    <div class="err">${esc(err)}</div>
    <button id="go" class="btn big">Играть</button></div>`);
  document.querySelectorAll('.avb').forEach(b => b.onclick = () => {
    avatar = b.dataset.a;
    document.querySelectorAll('.avb').forEach(x => x.classList.toggle('sel', x === b));
  });
  document.getElementById('go').onclick = () => {
    const code = document.getElementById('code').value.trim();
    const name = document.getElementById('name').value.trim();
    socket.emit('player:join', { code, name, avatar }, r => {
      if (r.error) return joinForm(r.error);
      localStorage.qcode = code; localStorage.qname = name; localStorage.qavatar = avatar; me = r;
      wait('Вы в игре! Ждите старта на большом экране.');
    });
  };
}
function wait(t) {
  cancelAnimationFrame(raf);
  render(`<div class="pform"><div class="bigav" style="background:${me.color}">${me.avatar}</div>
    <h2>${esc(me.name)}</h2><p class="sub">${esc(t)}</p></div>`);
}

socket.on('connect', () => {
  if (me) socket.emit('player:join', { code: localStorage.qcode, name: localStorage.qname, avatar }, () => {});
});
socket.on('lobby', () => me && me.kind && wait('Вы в игре! Ждите старта.'));
socket.on('intro', d => me && wait(`Раунд ${d.round}: ${d.title}`));
socket.on('skipped', () => me && wait('Ведущий пропустил вопрос'));

socket.on('question', q => {
  if (!me) return;
  cancelAnimationFrame(raf);
  if (q.answered) return wait('Ответ принят. Ждём остальных…');
  render(`<div class="pq"><div class="top"><span class="pill">${q.hard ? '🔥 ХАРД · ' : ''}Вопрос ${q.num}</span>
    <div class="phtimer"><div class="tbar"><div id="ptb"></div></div><b id="pcd"></b></div></div>
    <div class="pgrid">${q.options.map((o, i) => `<button class="pbtn c${i}" data-i="${i}">
      <b>${SHAPES[i]}</b><span>${esc(o)}</span></button>`).join('')}</div></div>`);
  const off = q.now - Date.now(), total = q.time * 1000;
  const tick = () => {
    const left = Math.max(0, q.endsAt - (Date.now() + off));
    const b = document.getElementById('ptb'), c = document.getElementById('pcd');
    if (!b) return;
    b.style.width = (left / total * 100) + '%'; c.textContent = Math.ceil(left / 1000);
    if (left > 0) raf = requestAnimationFrame(tick);
  };
  tick();
  document.querySelectorAll('.pbtn').forEach(b => b.onclick = () => {
    if (navigator.vibrate) navigator.vibrate(40);
    socket.emit('player:answer', +b.dataset.i);
  });
});
socket.on('locked', () => wait('Ответ принят. Ждём остальных…'));

socket.on('result', r => {
  if (!me) return;
  cancelAnimationFrame(raf);
  const title = !r.answered ? '⏰ Время вышло' : r.correct ? '✅ Верно!' : '❌ Мимо';
  const expl = r.exc ? String(r.exc).replace(/^✅ Верно\. /, '') : '';
  render(`<div class="pform ${r.correct ? 'ok' : 'bad'}"><h1>${title}</h1>
    ${r.correct ? `<div class="gainbig">+${r.gain}</div>
      <p class="sub">за скорость: ${r.speed}${r.bonus ? ` · серия 🔥${r.streak}: +${r.bonus}` : ''}</p>` : ''}
    <p class="sub">Всего очков: <b>${r.score}</b> · место <b>${r.rank}</b></p>
    ${r.ex && !r.correct ? `<div class="xbox sm">Ваш ответ: ${esc(r.ex)}</div>` : ''}
    ${expl ? `<div class="xbox sm">📖 ${esc(expl)}</div>` : ''}</div>`);
});
socket.on('scores', () => me && wait('Итоги раунда на большом экране'));
socket.on('final', ({ board }) => {
  if (!me) return;
  cancelAnimationFrame(raf);
  const pos = board.findIndex(p => p.name === me.name) + 1;
  const win = pos === 1;
  render(`<div class="pform"><div class="winner">${win ? '👑' : '🏁'}</div><h1>${win ? 'Вы победили!' : 'Игра окончена'}</h1>
    <p class="sub">Ваше место: <b>${pos}</b></p>
    ${win ? '<div class="hint">Тапайте по экрану — летят деньги! 💸</div>' : ''}
    <button class="btn" onclick="location.reload()">Ещё раз</button></div>`);
  if (win) {
    confetti(); document.body.classList.add('tap');
    if (!moneyOn) { moneyOn = true; enableMoney(); }
    for (let i = 0; i < 5; i++) setTimeout(() => moneyBurst(innerWidth * (.2 + Math.random() * .6), innerHeight * .5), i * 300);
  }
});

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

socket.on('closed', () => { me = null; joinForm('Игра закрыта хостом'); });
joinForm();
