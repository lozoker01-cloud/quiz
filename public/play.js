const socket = io();
const app = document.getElementById('app');
const render = h => { app.innerHTML = h; };
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const LET = ['A','B','C','D'];
let me = null;

function joinForm(err = '') {
  const code = new URLSearchParams(location.search).get('code') || localStorage.qcode || '';
  render(`<div class="pform"><h1 class="logo">🎉 PartyQuiz</h1>
    <input id="code" inputmode="numeric" maxlength="4" placeholder="Код комнаты" value="${esc(code)}">
    <input id="name" maxlength="14" placeholder="Ваше имя" value="${esc(localStorage.qname || '')}">
    <div class="err">${esc(err)}</div>
    <button id="go" class="btn big">Играть</button></div>`);
  document.getElementById('go').onclick = () => {
    const code = document.getElementById('code').value.trim();
    const name = document.getElementById('name').value.trim();
    socket.emit('player:join', { code, name }, r => {
      if (r.error) return joinForm(r.error);
      localStorage.qcode = code; localStorage.qname = name; me = r;
      wait('Вы в игре! Ждите старта на большом экране.');
    });
  };
}
function wait(t) {
  render(`<div class="pform"><div class="avatar" style="background:${me.color}">${esc(me.name[0].toUpperCase())}</div>
    <h2>${esc(me.name)}</h2><p class="sub">${esc(t)}</p></div>`);
}

socket.on('connect', () => {
  if (me) socket.emit('player:join', { code: localStorage.qcode, name: localStorage.qname }, () => {});
});
socket.on('lobby', () => me && wait('Вы в игре! Ждите старта.'));
socket.on('intro', d => me && wait(`Раунд ${d.round}: ${d.title}`));

socket.on('question', q => {
  if (!me) return;
  if (q.answered) return wait('Ответ принят. Ждём остальных…');
  render(`<div class="pq"><div class="top"><span>Вопрос ${q.num}</span></div>
    <div class="pgrid">${q.options.map((o, i) => `<button class="pbtn c${i}" data-i="${i}">
      <b>${LET[i]}</b><span>${esc(o)}</span></button>`).join('')}</div></div>`);
  document.querySelectorAll('.pbtn').forEach(b => b.onclick = () => {
    if (navigator.vibrate) navigator.vibrate(40);
    socket.emit('player:answer', +b.dataset.i);
  });
});
socket.on('locked', () => wait('Ответ принят. Ждём остальных…'));

socket.on('result', r => {
  if (!me) return;
  const cls = r.correct ? 'ok' : 'bad';
  const title = !r.answered ? '⏰ Время вышло' : r.correct ? '✅ Верно!' : '❌ Мимо';
  render(`<div class="pform ${cls}"><h1>${title}</h1>
    ${r.correct ? `<div class="gain">+${r.gain}</div>` : ''}
    <p class="sub">Всего очков: <b>${r.score}</b></p></div>`);
});
socket.on('scores', () => me && wait('Итоги раунда на большом экране'));
socket.on('final', ({ board }) => {
  if (!me) return;
  const pos = board.findIndex(p => p.name === me.name) + 1;
  render(`<div class="pform"><h1>🏆 Игра окончена</h1><p class="sub">Ваше место: <b>${pos}</b></p>
    <button class="btn" onclick="location.reload()">Ещё раз</button></div>`);
});
socket.on('closed', () => { me = null; joinForm('Игра закрыта хостом'); });
joinForm();
