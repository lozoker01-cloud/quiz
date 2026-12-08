const socket = io();
const app = document.getElementById('app');
const audio = document.getElementById('audio');
let code = null, timerInt = null;
const LET = ['A','B','C','D'];
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const render = h => { app.innerHTML = h; };

async function menu() {
  const games = await (await fetch('/api/games')).json();
  render(`<div class="center"><h1 class="logo">🎉 PartyQuiz</h1>
    <p class="sub">Выберите игру. Телефоны станут пультами.</p>
    <div class="cards">${games.map(g => `
      <button class="card" data-id="${g.id}">
        <div class="emoji">${g.emoji}</div><h2>${esc(g.title)}</h2>
        <p>${esc(g.desc)}</p><small>${g.rounds} раундов · ${g.questions} вопросов</small>
      </button>`).join('')}</div></div>`);
  document.querySelectorAll('.card').forEach(b => b.onclick = () => create(b.dataset.id));
}

function create(game) {
  audio.play().catch(() => {});
  socket.emit('host:create', { game }, async ({ code: c }) => {
    code = c;
    const url = location.origin + '/play?code=' + c;
    const { img } = await (await fetch('/api/qr?u=' + encodeURIComponent(url))).json();
    render(`<div class="lobby">
      <div class="join">
        <h2>Подключайтесь с телефона</h2>
        <img class="qr" src="${img}">
        <p>или откройте <b>${esc(location.host)}/play</b></p>
        <div class="code">${c}</div>
      </div>
      <div class="players"><h2>Игроки <span id="cnt">0</span></h2><div id="plist" class="plist"></div>
        <button id="start" class="btn big" disabled>Начать игру</button>
        <button id="back" class="btn ghost">Назад</button></div></div>`);
    document.getElementById('start').onclick = () => socket.emit('host:start');
    document.getElementById('back').onclick = () => location.reload();
  });
}

socket.on('lobby', ({ board }) => {
  const pl = document.getElementById('plist');
  if (!pl) return;
  pl.innerHTML = board.map(p => `<span class="chip" style="background:${p.color}">${esc(p.name)}</span>`).join('');
  document.getElementById('cnt').textContent = board.length;
  document.getElementById('start').disabled = board.length < 1;
});

socket.on('intro', d => {
  stopAudio();
  render(`<div class="center intro"><div class="roundnum">Раунд ${d.round} из ${d.rounds}</div>
    <h1>${esc(d.title)}</h1><p class="sub">${esc(d.desc)}</p><small>${d.count} вопросов</small></div>`);
});

async function playMusic(q) {
  let url = q.file ? '/music/' + q.file : null;
  if (!url && q.search) {
    const r = await (await fetch('/api/preview?q=' + encodeURIComponent(q.search))).json();
    url = r.url;
  }
  if (url) { audio.src = url; audio.currentTime = 0; audio.play().catch(() => {}); }
  return !!url;
}
function stopAudio() { audio.pause(); }

socket.on('question', async q => {
  clearInterval(timerInt);
  const hasMusic = q.kind === 'music';
  render(`<div class="qwrap">
    <div class="top"><span>Раунд ${q.round} · Вопрос ${q.num}/${q.total}</span>
      <span id="ans">Ответили: 0</span></div>
    <div class="timebar"><div id="tb"></div></div>
    <h1 class="qtext">${hasMusic ? '<span class="eq"><i></i><i></i><i></i><i></i></span> ' : ''}${esc(q.text)}</h1>
    <div class="opts">${q.options.map((o, i) => `<div class="opt c${i}" id="o${i}"><b>${LET[i]}</b>${esc(o)}</div>`).join('')}</div>
    <button id="skip" class="btn ghost small">Пропустить ⏭</button></div>`);
  document.getElementById('skip').onclick = () => socket.emit('host:skip');
  const tb = document.getElementById('tb');
  tb.style.transition = `width ${q.time}s linear`;
  requestAnimationFrame(() => requestAnimationFrame(() => tb.style.width = '0%'));
  if (hasMusic) playMusic(q); else stopAudio();
});

socket.on('answered', ({ count, total }) => {
  const e = document.getElementById('ans'); if (e) e.textContent = `Ответили: ${count}/${total}`;
});

function boardHtml(board) {
  const max = Math.max(1, ...board.map(p => p.score));
  return board.slice(0, 10).map((p, i) => `<div class="row"><span class="pos">${i + 1}</span>
    <span class="nm">${esc(p.name)}</span>
    <div class="bar"><div style="width:${p.score / max * 100}%;background:${p.color}"></div></div>
    <span class="pts">${p.score}</span></div>`).join('');
}

socket.on('reveal', d => {
  stopAudio();
  for (let i = 0; i < 4; i++) {
    const el = document.getElementById('o' + i); if (!el) continue;
    el.classList.add(i === d.correct ? 'right' : 'wrong');
    el.insertAdjacentHTML('beforeend', `<em>${d.counts[i]}</em>`);
  }
  const q = document.querySelector('.qwrap');
  if (q) q.insertAdjacentHTML('beforeend', `<div class="fact">${esc(d.fact)}</div><div class="mini">${boardHtml(d.board)}</div>`);
});

socket.on('scores', d => {
  render(`<div class="center"><h1>${esc(d.title)}</h1><div class="mini big">${boardHtml(d.board)}</div></div>`);
});

socket.on('final', ({ board }) => {
  stopAudio();
  const medals = ['🥇', '🥈', '🥉'];
  render(`<div class="center"><h1 class="logo">🏆 Финал</h1>
    <div class="podium">${board.slice(0, 3).map((p, i) => `<div class="pod p${i}">
      <div class="medal">${medals[i]}</div><b>${esc(p.name)}</b><span>${p.score}</span></div>`).join('')}</div>
    <div class="mini big">${boardHtml(board)}</div>
    <button class="btn big" onclick="location.reload()">Сыграть ещё</button></div>`);
});

socket.on('closed', () => location.reload());
document.addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === ' ') socket.emit('host:skip'); });
menu();
