const socket = io();
const app = document.getElementById('app');
const audio = document.getElementById('audio');
let cdInt = null;
const SHAPES = ['▲','◆','●','■'];
const render = h => { app.innerHTML = '<div class="screen">' + h + '</div>'; };
const av = p => `<span class="av" style="background:${p.color}">${p.avatar}</span>`;

async function menu() {
  const games = await (await fetch('/api/games')).json();
  render(`<div class="center"><h1 class="logo">PartyQuiz</h1>
    <p class="sub">Выберите игру. Телефоны станут пультами.</p>
    <div class="cards">${games.map((g, i) => `
      <button class="card g${i % 4}" data-id="${g.id}">
        <div class="emoji">${g.emoji}</div><h2>${esc(g.title)}</h2>
        <p>${esc(g.desc)}</p><small>${g.rounds} раундов · ${g.questions} вопросов</small>
      </button>`).join('')}</div></div>`);
  document.querySelectorAll('.card').forEach(b => b.onclick = () => create(b.dataset.id));
}

function create(game) {
  audio.play().catch(() => {});
  socket.emit('host:create', { game }, async ({ code }) => {
    const url = location.origin + '/play?code=' + code;
    const { img } = await (await fetch('/api/qr?u=' + encodeURIComponent(url))).json();
    render(`<div class="lobby">
      <div class="join glass">
        <h2>Подключайтесь с телефона</h2>
        <img class="qr" src="${img}">
        <p>или откройте <b>${esc(location.host)}/play</b></p>
        <div class="code">${code}</div>
      </div>
      <div class="players"><h2>Игроки · <span id="cnt">0</span></h2><div id="plist" class="plist"></div>
        <button id="start" class="btn big" disabled>Начать игру</button>
        <button id="back" class="btn ghost">Назад</button></div></div>`);
    document.getElementById('start').onclick = () => socket.emit('host:start');
    document.getElementById('back').onclick = () => location.reload();
  });
}

socket.on('lobby', ({ board }) => {
  const pl = document.getElementById('plist');
  if (!pl) return;
  pl.innerHTML = board.map(p => `<div class="pl">${av(p)}<span>${esc(p.name)}</span></div>`).join('');
  document.getElementById('cnt').textContent = board.length;
  document.getElementById('start').disabled = board.length < 1;
});

socket.on('intro', d => {
  stopAudio(); clearInterval(cdInt);
  render(`<div class="center intro"><div class="roundnum">Раунд ${d.round} из ${d.rounds}</div>
    <h1>${esc(d.title)}</h1><p class="sub">${esc(d.desc)}</p><span class="pill">${d.count} вопросов</span></div>`);
});

async function playMusic(q) {
  let url = q.file ? '/music/' + q.file : null;
  if (!url && q.search) url = (await (await fetch('/api/preview?q=' + encodeURIComponent(q.search))).json()).url;
  if (url) { audio.src = url; audio.currentTime = 0; audio.play().catch(() => {}); }
}
function stopAudio() { audio.pause(); }

socket.on('question', q => {
  clearInterval(cdInt);
  const music = q.kind === 'music';
  render(`<div class="qwrap">
    <div class="top"><span class="pill">Раунд ${q.round} · ${q.num}/${q.total}</span>
      <span class="cd" id="cd">${q.time}</span><span class="pill" id="ans">Ответили: 0</span></div>
    <div class="timebar"><div id="tb"></div></div>
    <h1 class="qtext">${music ? '<span class="eq"><i></i><i></i><i></i><i></i><i></i></span>' : ''}${esc(q.text)}</h1>
    <div class="opts">${q.options.map((o, i) => `<div class="opt c${i}" id="o${i}"><b>${SHAPES[i]}</b><span>${esc(o)}</span></div>`).join('')}</div>
    <div id="after"></div></div>`);
  const tb = document.getElementById('tb');
  tb.style.transition = `width ${q.time}s linear`;
  requestAnimationFrame(() => requestAnimationFrame(() => tb.style.width = '0%'));
  let left = q.time;
  cdInt = setInterval(() => { left--; const c = document.getElementById('cd'); if (c) c.textContent = Math.max(left, 0); if (left <= 0) clearInterval(cdInt); }, 1000);
  if (music) playMusic(q); else stopAudio();
});

socket.on('answered', ({ count, total }) => {
  const e = document.getElementById('ans'); if (e) e.textContent = `Ответили: ${count}/${total}`;
});

function boardHtml(board, showGain) {
  const max = Math.max(1, ...board.map(p => p.score));
  return board.slice(0, 8).map((p, i) => `<div class="row"><span class="pos">${i + 1}</span>${av(p)}
    <span class="nm">${esc(p.name)}${p.streak >= 2 && showGain ? ' <u>🔥' + p.streak + '</u>' : ''}</span>
    <div class="bar"><div style="width:${p.score / max * 100}%;background:${p.color}"></div></div>
    <span class="pts">${p.score}</span>${showGain ? `<span class="gain">${p.gain ? '+' + p.gain : ''}</span>` : ''}</div>`).join('');
}

socket.on('reveal', d => {
  stopAudio(); clearInterval(cdInt);
  for (let i = 0; i < 4; i++) {
    const el = document.getElementById('o' + i); if (!el) continue;
    el.classList.add(i === d.correct ? 'right' : 'wrong');
    el.insertAdjacentHTML('beforeend', `<em>${d.counts[i]}</em>`);
  }
  const a = document.getElementById('after');
  if (a) a.innerHTML = `${d.fact ? `<div class="fact">${esc(d.fact)}</div>` : ''}<div class="mini glass">${boardHtml(d.board, true)}</div>`;
});

socket.on('scores', d => {
  render(`<div class="center"><h1>${esc(d.title)}</h1><div class="mini big glass">${boardHtml(d.board, false)}</div></div>`);
});

socket.on('final', ({ board }) => {
  stopAudio(); confetti();
  const medals = ['🥇', '🥈', '🥉'];
  const order = [1, 0, 2].filter(i => board[i]);
  render(`<div class="center"><h1 class="logo">Финал</h1>
    <div class="podium">${order.map(i => `<div class="pod p${i}">
      <div class="medal">${medals[i]}</div>${av(board[i])}<b>${esc(board[i].name)}</b><span>${board[i].score}</span></div>`).join('')}</div>
    <div class="mini big glass">${boardHtml(board, false)}</div>
    <button class="btn" onclick="location.reload()">Сыграть ещё</button></div>`);
});

socket.on('closed', () => location.reload());
document.addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === ' ') { e.preventDefault(); socket.emit('host:skip'); } if (e.key === 'f') toggleFullscreen(); });
menu();
