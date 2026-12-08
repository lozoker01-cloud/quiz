const socket = io();
const app = document.getElementById('app');
const audio = document.getElementById('audio');
const SHAPES = ['▲','◆','●','■'];
let raf = null, fadeInt = null, moneyOn = false, stage = 'menu';
const render = h => { app.innerHTML = '<div class="screen">' + h + '</div>'; };
const av = p => `<span class="av" style="background:${p.color}">${p.avatar}</span>`;

function setRate(r) {
  audio.defaultPlaybackRate = r; audio.playbackRate = r;
  audio.preservesPitch = false; audio.webkitPreservesPitch = false; audio.mozPreservesPitch = false;
}
function stopAudio() { audio.pause(); audio.loop = false; clearInterval(fadeInt); audio.volume = 1; setRate(1); }
function stopTimer() { cancelAnimationFrame(raf); raf = null; }
function playUrl(url, from = 0, rate = 1, loop = false) {
  clearInterval(fadeInt); audio.volume = 1; audio.loop = loop; setRate(rate);
  if (audio.getAttribute('src') !== url) audio.src = url;
  setRate(rate);
  const go = () => { try { audio.currentTime = from; } catch (e) {} setRate(rate); audio.play().catch(() => {}); };
  if (audio.readyState >= 1) go(); else audio.addEventListener('loadedmetadata', go, { once: true });
}

/* Панель ведущего (планшет) */
function hostBar(state) {
  return `<div class="hostbar">
    <span class="hb-label">🎤 Ведущий</span>
    <button class="hb" id="hbSkip">⏭ Пропустить вопрос</button>
    <button class="hb" id="hbHold" ${state === 'hold' ? 'disabled' : ''}>🎧 Дослушать песню</button>
    <button class="hb main" id="hbNext">▶ ${state === 'question' ? 'Показать ответ' : 'Дальше'}</button></div>`;
}
function bindHostBar() {
  const s = document.getElementById('hbSkip'), h = document.getElementById('hbHold'), n = document.getElementById('hbNext');
  if (s) s.onclick = () => socket.emit('host:skipq');
  if (h) h.onclick = () => socket.emit('host:hold');
  if (n) n.onclick = () => socket.emit('host:skip');
}

async function menu() {
  stage = 'menu';
  const games = await (await fetch('/api/games')).json();
  render(`<div class="center"><h1 class="logo">PartyQuiz</h1>
    <p class="sub">Выберите игру. Этот экран — ведущий, телефоны — пульты.</p>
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
    stage = 'lobby';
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
  stage = 'intro'; stopAudio(); stopTimer();
  render(`<div class="center intro"><div class="roundnum">Раунд ${d.round} из ${d.rounds}</div>
    <h1>${esc(d.title)}</h1><p class="sub">${esc(d.desc)}</p><span class="pill">${d.count} вопросов</span></div>`);
});

socket.on('question', q => {
  stage = 'question'; stopTimer(); stopAudio();
  const hasImg = !!q.image, music = q.kind === 'music';
  render(`<div class="qwrap ${q.hard ? 'hard' : ''}">
    <div class="top"><span class="pill">${q.hard ? '🔥 ХАРД · ' : ''}Раунд ${q.round} · ${q.num}/${q.total}${q.rate > 1 ? ' · ×' + q.rate : ''}${q.mult > 1 ? ' · очки ×' + q.mult : ''}</span>
      <span class="cd" id="cd">${Math.round(q.time)}</span><span class="pill" id="ans">Ответили: 0</span></div>
    <div class="timebar"><div id="tb"></div></div>
    <h1 class="qtext ${hasImg ? 'small' : ''}">${music ? '<span class="eq"><i></i><i></i><i></i><i></i><i></i></span>' : ''}${esc(q.text)}</h1>
    ${hasImg ? `<div class="imgbox"><img id="qimg" referrerpolicy="no-referrer" src="${esc(q.image)}"></div>` : ''}
    <div class="opts">${q.options.map((o, i) => `<div class="opt c${i}" id="o${i}"><b>${SHAPES[i]}</b><span>${esc(o)}</span></div>`).join('')}</div>
    <div id="after"></div></div>${hostBar('question')}`);
  bindHostBar();
  const off = q.now - Date.now(), total = q.time * 1000;
  const ox = 20 + Math.random() * 60, oy = 20 + Math.random() * 60;
  const tb = document.getElementById('tb'), cd = document.getElementById('cd'), im = document.getElementById('qimg');
  const tick = () => {
    const left = Math.max(0, q.endsAt - (Date.now() + off));
    const f = left / total;
    tb.style.width = (f * 100) + '%'; cd.textContent = Math.ceil(left / 1000);
    if (im) {
      if (q.mode === 'blur') im.style.filter = `blur(${(f * 32).toFixed(1)}px)`;
      if (q.mode === 'zoom') { im.style.transformOrigin = ox + '% ' + oy + '%'; im.style.transform = `scale(${(1 + f * 4.5).toFixed(2)})`; }
    }
    if (left > 0) raf = requestAnimationFrame(tick);
  };
  tick();
  if (q.audio) playUrl(q.audio, 0, q.rate || 1, !!q.loop);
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
  stage = 'reveal'; stopTimer();
  const cd = document.getElementById('cd'); if (cd) cd.textContent = '0';
  const im = document.getElementById('qimg');
  if (im) { im.style.transition = 'filter .6s, transform .6s'; im.style.filter = 'none'; im.style.transform = 'none'; }
  for (let i = 0; i < 4; i++) {
    const el = document.getElementById('o' + i); if (!el) continue;
    el.classList.add(i === d.correct ? 'right' : 'wrong');
    el.insertAdjacentHTML('beforeend', `<em>${d.counts[i]}</em>`);
  }
  if (d.info && audio.getAttribute('src')) {
    clearInterval(fadeInt); audio.volume = 1; setRate(1); audio.loop = false;
    if (d.ch > 0) { try { audio.currentTime = d.ch; } catch (e) {} }
    audio.play().catch(() => {});
  } else audio.pause();
  const a = document.getElementById('after');
  if (a) a.innerHTML = `${d.info ? `<div class="trackcard"><img src="${esc(d.info.cover)}"><div>${esc(d.info.track)}<small>${esc(d.info.artist)}</small></div></div>` : ''}
    ${d.fact ? `<div class="fact">${esc(d.fact)}</div>` : ''}<div class="mini glass">${boardHtml(d.board, true)}</div>`;
  const hb = document.querySelector('.hostbar'); if (hb) { hb.outerHTML = hostBar('reveal'); bindHostBar(); }
});

socket.on('hold', () => {
  stage = 'hold';
  clearInterval(fadeInt); audio.volume = 1; setRate(1); audio.loop = false;
  if (audio.getAttribute('src')) { try { audio.currentTime = 0; } catch (e) {} audio.play().catch(() => {}); }
  const hb = document.querySelector('.hostbar'); if (hb) { hb.outerHTML = hostBar('hold'); bindHostBar(); }
});

socket.on('skipped', () => { stopAudio(); stopTimer(); });

socket.on('scores', d => {
  stage = 'scores'; stopTimer(); stopAudio();
  render(`<div class="center"><h1>${esc(d.title)}</h1><div class="mini big glass">${boardHtml(d.board, false)}</div>
    ${d.audio ? '<div class="eq"><i></i><i></i><i></i><i></i><i></i></div>' : ''}</div>${hostBar('reveal')}`);
  bindHostBar();
  if (d.audio) {
    playUrl(d.audio, 0, 1);
    const t0 = Date.now(), fadeStart = d.ms - 2500;
    fadeInt = setInterval(() => {
      const e = Date.now() - t0;
      if (e > fadeStart) audio.volume = Math.max(0, 1 - (e - fadeStart) / 2500);
      if (e >= d.ms) { clearInterval(fadeInt); audio.pause(); audio.volume = 1; }
    }, 100);
  }
});

socket.on('final', ({ board }) => {
  stage = 'final'; stopAudio(); stopTimer(); confetti();
  const medals = ['🥇', '🥈', '🥉'];
  const order = [1, 0, 2].filter(i => board[i]);
  render(`<div class="center"><h1 class="logo">Финал</h1>
    <div class="hint">👆 Нажмите на экран — полетят деньги!</div>
    <div class="podium">${order.map(i => `<div class="pod p${i}">
      <div class="medal">${medals[i]}</div>${av(board[i])}<b>${esc(board[i].name)}</b><span>${board[i].score}</span></div>`).join('')}</div>
    <div class="mini big glass">${boardHtml(board, false)}</div>
    <button class="btn" onclick="location.reload()">Сыграть ещё</button></div>`);
  document.body.classList.add('tap');
  if (!moneyOn) { moneyOn = true; enableMoney(); }
  for (let i = 0; i < 6; i++) setTimeout(() => moneyBurst(innerWidth * (.15 + Math.random() * .7), innerHeight * .5), i * 300);
});

socket.on('closed', () => location.reload());
document.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight' || e.key === ' ') { e.preventDefault(); socket.emit('host:skip'); }
  if (e.key === 'f') toggleFullscreen();
  if (e.key === 's') socket.emit('host:skipq');
  if (e.key === 'h') socket.emit('host:hold');
});
menu();
