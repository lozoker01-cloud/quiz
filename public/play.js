const socket = io();
const app = document.getElementById('app');
const render = h => { app.innerHTML = '<div class="screen">' + h + '</div>'; };
const SHAPES = ['▲','◆','●','■'];
let me = null, avatar = localStorage.qavatar || AVATARS[Math.floor(Math.random() * AVATARS.length)];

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
  render(`<div class="pform"><div class="bigav" style="background:${me.color}">${me.avatar}</div>
    <h2>${esc(me.name)}</h2><p class="sub">${esc(t)}</p></div>`);
}

socket.on('connect', () => {
  if (me) socket.emit('player:join', { code: localStorage.qcode, name: localStorage.qname, avatar }, () => {});
});
socket.on('lobby', () => me && wait('Вы в игре! Ждите старта.'));
socket.on('intro', d => me && wait(`Раунд ${d.round}: ${d.title}`));

socket.on('question', q => {
  if (!me) return;
  if (q.answered) return wait('Ответ принят. Ждём остальных…');
  render(`<div class="pq"><div class="top"><span class="pill">Вопрос ${q.num}</span></div>
    <div class="pgrid">${q.options.map((o, i) => `<button class="pbtn c${i}" data-i="${i}">
      <b>${SHAPES[i]}</b><span>${esc(o)}</span></button>`).join('')}</div></div>`);
  document.querySelectorAll('.pbtn').forEach(b => b.onclick = () => {
    if (navigator.vibrate) navigator.vibrate(40);
    socket.emit('player:answer', +b.dataset.i);
  });
});
socket.on('locked', () => wait('Ответ принят. Ждём остальных…'));

socket.on('result', r => {
  if (!me) return;
  const title = !r.answered ? '⏰ Время вышло' : r.correct ? '✅ Верно!' : '❌ Мимо';
  render(`<div class="pform ${r.correct ? 'ok' : 'bad'}"><h1>${title}</h1>
    ${r.correct ? `<div class="gainbig">+${r.gain}</div>
      <p class="sub">за скорость: ${r.speed}${r.bonus ? ` · серия 🔥${r.streak}: +${r.bonus}` : ''}</p>` : ''}
    <p class="sub">Всего очков: <b>${r.score}</b> · место <b>${r.rank}</b></p></div>`);
});
socket.on('scores', () => me && wait('Итоги раунда на большом экране'));
socket.on('final', ({ board }) => {
  if (!me) return;
  const pos = board.findIndex(p => p.name === me.name) + 1;
  if (pos === 1) confetti();
  render(`<div class="pform"><h1>🏆 Игра окончена</h1><p class="sub">Ваше место: <b>${pos}</b></p>
    <button class="btn" onclick="location.reload()">Ещё раз</button></div>`);
});
socket.on('closed', () => { me = null; joinForm('Игра закрыта хостом'); });
joinForm();
