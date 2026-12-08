const socket = io();
const app = document.getElementById('app');
const audio = document.getElementById('audio');
const SHAPES = ['▲','◆','●','■'];
let raf = null, fadeInt = null, moneyOn = false, bgActive = false, mode = 'menu', bState = null, wState = null, tInt = null;
const render = h => { app.innerHTML = '<div class="screen">' + h + '</div>'; };
const av = p => `<span class="av" style="background:${p.color}">${p.avatar}</span>`;

function setRate(r) {
  audio.defaultPlaybackRate = r; audio.playbackRate = r;
  audio.preservesPitch = false; audio.webkitPreservesPitch = false; audio.mozPreservesPitch = false;
}
function stopAudio() { audio.pause(); audio.loop = false; clearInterval(fadeInt); audio.volume = 1; setRate(1); bgActive = false; }
function stopTimer() { cancelAnimationFrame(raf); raf = null; clearInterval(tInt); }
function stopVideo() { const v = document.getElementById('qvid'); if (v) { v.pause(); } }
function playUrl(url, from = 0, rate = 1, loop = false, vol = 1) {
  clearInterval(fadeInt); audio.volume = vol; audio.loop = loop; setRate(rate);
  if (audio.getAttribute('src') !== url) audio.src = url;
  setRate(rate);
  const go = () => { try { audio.currentTime = from; } catch (e) {} setRate(rate); audio.volume = vol; audio.play().catch(() => {}); };
  if (audio.readyState >= 1) go(); else audio.addEventListener('loadedmetadata', go, { once: true });
}

function hostBar(state) {
  return `<div class="hostbar">
    <span class="hb-label">🎤 Ведущий</span>
    <button class="hb" id="hbSkip">⏭ Пропустить вопрос</button>
    <button class="hb" id="hbHold" ${state === 'hold' ? 'disabled' : ''}>🎧 Дослушать</button>
    <button class="hb main" id="hbNext">▶ ${state === 'question' ? 'Показать ответ' : 'Дальше'}</button></div>`;
}
function bindHostBar() {
  const s = document.getElementById('hbSkip'), h = document.getElementById('hbHold'), n = document.getElementById('hbNext');
  if (s) s.onclick = () => socket.emit('host:skipq');
  if (h) h.onclick = () => socket.emit('host:hold');
  if (n) n.onclick = () => socket.emit('host:skip');
}

async function menu() {
  mode = 'menu';
  const games = await (await fetch('/api/games')).json();
  render(`<div class="center"><h1 class="logo">PartyQuiz</h1>
    <p class="sub">Выберите игру. Этот экран — ведущий, телефоны — пульты.</p>
    <div class="cards">${games.map((g, i) => `
      <button class="card g${i % 4}" data-id="${g.id}">
        <div class="emoji">${g.emoji}</div><h2>${esc(g.title)}</h2>
        <p>${esc(g.desc)}</p><small>${g.meta ? esc(g.meta) : g.rounds + ' раундов · ' + g.questions + ' вопросов'}</small>
      </button>`).join('')}</div></div>`);
  document.querySelectorAll('.card').forEach(b => b.onclick = () => create(b.dataset.id));
}

function create(game) {
  audio.play().catch(() => {});
  socket.emit('host:create', { game }, async ({ code }) => {
    mode = 'lobby';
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
        <div class="err" id="lerr"></div>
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
socket.on('b:error', m => { const e = document.getElementById('lerr'); if (e) e.textContent = m; });
socket.on('w:error', m => { const e = document.getElementById('lerr'); if (e) e.textContent = m; });

socket.on('intro', d => {
  mode = 'quiz'; stopAudio(); stopTimer();
  render(`<div class="center intro"><div class="roundnum">Раунд ${d.round} из ${d.rounds}</div>
    <h1>${esc(d.title)}</h1><p class="sub">${esc(d.desc)}</p><span class="pill">${d.count} вопросов</span></div>`);
});

socket.on('question', q => {
  mode = 'quiz'; stopTimer(); stopAudio(); stopVideo();
  const hasImg = !!q.image, hasVid = !!q.video, music = q.kind === 'music';
  const media = hasImg ? `<div class="imgbox"><img id="qimg" referrerpolicy="no-referrer" src="${esc(q.image)}"></div>`
    : hasVid ? `<div class="imgbox ${q.mode === 'voice' ? 'voice' : ''}"><video id="qvid" playsinline loop src="${esc(q.video)}" ${q.mode === 'voice' ? 'style="display:none"' : ''}></video>
        ${q.mode === 'voice' ? '<div class="voicebox">🎙️<span class="eq big"><i></i><i></i><i></i><i></i><i></i></span></div>' : ''}</div>` : '';
  render(`<div class="qwrap ${q.hard ? 'hard' : ''}">
    <div class="top"><span class="pill">${q.hard ? '🔥 ХАРД · ' : ''}Раунд ${q.round} · ${q.num}/${q.total}${q.rate > 1 ? ' · ×' + q.rate : ''}${q.mult > 1 ? ' · очки ×' + q.mult : ''}</span>
      <span class="cd" id="cd">${Math.round(q.time)}</span><span class="pill" id="ans">Ответили: 0</span></div>
    <div class="timebar"><div id="tb"></div></div>
    <h1 class="qtext ${(hasImg || hasVid) ? 'small' : ''}">${music ? '<span class="eq"><i></i><i></i><i></i><i></i><i></i></span>' : ''}${esc(q.text)}</h1>
    ${media}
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
  const v = document.getElementById('qvid'); if (v) { v.currentTime = 0; v.play().catch(() => {}); }
  if (q.audio) playUrl(q.audio, 0, q.rate || 1, !!q.loop);
  else if (q.bg) { bgActive = true; playUrl(q.bg, 0, 1, true, 0.22); }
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
  stopTimer();
  const cd = document.getElementById('cd'); if (cd) cd.textContent = '0';
  const im = document.getElementById('qimg');
  if (im) { im.style.transition = 'filter .6s, transform .6s'; im.style.filter = 'none'; im.style.transform = 'none'; }
  const vid = document.getElementById('qvid');
  if (vid && vid.style.display === 'none') vid.style.display = '';
  for (let i = 0; i < 4; i++) {
    const el = document.getElementById('o' + i); if (!el) continue;
    el.classList.add(i === d.correct ? 'right' : 'wrong');
    el.insertAdjacentHTML('beforeend', `<em>${d.counts[i]}</em>`);
    if (d.x && i !== d.correct && d.x[i] && !d.x[i].startsWith('❌ Не так')) el.insertAdjacentHTML('beforeend', `<small class="optx">${esc(d.x[i])}</small>`);
  }
  if (!bgActive && d.info && d.info.cover && audio.getAttribute('src') && !vid) {
    clearInterval(fadeInt); audio.volume = 1; setRate(1); audio.loop = false;
    if (d.ch > 0) { try { audio.currentTime = d.ch; } catch (e) {} }
    audio.play().catch(() => {});
  } else if (!bgActive && !vid) audio.pause();
  const a = document.getElementById('after');
  const expl = d.x ? d.x[d.correct] : d.fact;
  if (a) a.innerHTML = `${d.info ? `<div class="trackcard"><img src="${esc(d.info.cover)}"><div>${esc(d.info.track)}<small>${esc(d.info.artist)}</small></div></div>` : ''}
    ${expl ? `<div class="xbox">📖 ${esc(expl.replace(/^✅ Верно\. /, ''))}</div>` : ''}<div class="mini glass">${boardHtml(d.board, true)}</div>`;
  const hb = document.querySelector('.hostbar'); if (hb) { hb.outerHTML = hostBar('reveal'); bindHostBar(); }
});

socket.on('hold', () => {
  clearInterval(fadeInt); audio.loop = false;
  if (!bgActive && audio.getAttribute('src')) { audio.volume = 1; setRate(1); try { audio.currentTime = 0; } catch (e) {} audio.play().catch(() => {}); }
  const v = document.getElementById('qvid'); if (v) { try { v.currentTime = 0; } catch (e) {} v.play().catch(() => {}); }
  const hb = document.querySelector('.hostbar'); if (hb) { hb.outerHTML = hostBar('hold'); bindHostBar(); }
});
socket.on('skipped', () => { stopAudio(); stopTimer(); stopVideo(); });

socket.on('scores', d => {
  stopTimer(); stopAudio();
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
  stopAudio(); stopTimer(); confetti();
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

const PH = { brief: 'Брифинг', reveal: 'Открываем карты', discuss: 'Обсуждение', vote: 'Голосование', result: 'Итог раунда', final: 'Финал' };
function timerLoop(st) {
  clearInterval(tInt);
  if (!st.endsAt) return;
  const off = st.now - Date.now();
  const upd = () => { const el = document.getElementById('btimer'); if (!el) return clearInterval(tInt); const s = Math.max(0, Math.ceil((st.endsAt - (Date.now() + off)) / 1000)); el.textContent = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  upd(); tInt = setInterval(upd, 250);
}
function bunkerRender() {
  const st = bState; if (!st) return;
  mode = 'bunker'; stopAudio();
  const sc = st.scenario;
  const next = { brief: '▶ Начать раунд 1', reveal: '▶ К обсуждению', discuss: '▶ К голосованию', vote: '▶ Подвести итог', result: '▶ Следующий раунд' }[st.phase];
  const pcards = st.players.map(p => `<div class="bk-card ${p.alive ? '' : 'dead'} ${st.last && st.last.name === p.name ? 'out' : ''}">
      <div class="bk-head">${av(p)}<b>${esc(p.name)}</b>${!p.alive ? '<span class="tag red">изгнан</span>' : p.done ? '<span class="tag green">✓</span>' : ''}</div>
      <div class="bk-cards">${p.revealed.map(c => `<div class="chip2"><small>${esc(c.label)}</small>${esc(c.text)}</div>`).join('')}${p.alive && p.hidden ? `<div class="chip2 hid">🔒 ×${p.hidden}</div>` : ''}</div></div>`).join('');
  if (st.phase === 'final') {
    render(`<div class="center"><h1 class="logo">Бункер закрыт</h1><p class="sub">Выжили ${st.survivors.length} из ${st.total}</p>
      <div class="bk-grid">${st.survivors.map(p => `<div class="bk-card"><div class="bk-head">${av(p)}<b>${esc(p.name)}</b><span class="tag green">выжил</span></div>
        <div class="bk-cards">${p.cards.map(c => `<div class="chip2"><small>${esc(c.label)}</small>${esc(c.text)}</div>`).join('')}</div></div>`).join('')}</div>
      <button class="btn" onclick="location.reload()">Сыграть ещё</button></div>`);
    confetti(); return;
  }
  render(`<div class="bk">
    <div class="bk-top"><div class="bk-dis"><span class="tag red">☢️ ${esc(sc.disaster)}</span> <span class="bk-text">${esc(sc.text)}</span></div>
      <div class="bk-bun"><span class="tag blue">🛡️ ${esc(sc.bunker)}</span> ${esc(sc.area)} · ${esc(sc.food)} · ${esc(sc.features)} · ждать ${sc.years} ${sc.years === 1 ? 'год' : 'года'}</div></div>
    <div class="bk-bar"><span class="pill">${st.round ? 'Раунд ' + st.round + ' · ' : ''}${PH[st.phase]}</span>
      <span class="pill gold">Мест в бункере: ${st.places} · В игре: ${st.alive}</span>
      ${st.endsAt ? '<span class="cd" id="btimer">0:00</span>' : ''}</div>
    ${st.note ? `<div class="fact">${esc(st.note)}</div>` : ''}
    ${st.phase === 'result' && st.last ? `<div class="xbox big">🚪 Изгнан: ${esc(st.last.avatar)} <b>${esc(st.last.name)}</b> (${st.last.votes} гол.) ${esc(st.last.reason)}
      <div class="bk-cards">${st.last.cards.map(c => `<div class="chip2"><small>${esc(c.label)}</small>${esc(c.text)}</div>`).join('')}</div></div>` : ''}
    <div class="bk-grid">${pcards}</div>
    ${st.phase === 'brief' ? '<div class="fact">Каждый игрок видит на телефоне свои карточки. Решайте, кому место в бункере.</div>' : ''}
    </div>${next ? `<div class="hostbar"><span class="hb-label">🎤 Ведущий</span><button class="hb main" id="bnext">${next}</button></div>` : ''}`);
  const b = document.getElementById('bnext'); if (b) b.onclick = () => socket.emit('b:next');
  timerLoop(st);
}
socket.on('b:state', st => { bState = st; bunkerRender(); });

function whoRender() {
  const st = wState; if (!st) return;
  mode = 'whoami'; stopAudio();
  const solved = st.players.filter(p => p.solved).length;
  if (st.phase === 'final') {
    const sorted = st.players.slice().sort((a, b) => b.score - a.score);
    render(`<div class="center"><h1 class="logo">Кто был кем?</h1><div class="wh-grid">
      ${sorted.map(p => `<div class="wh-card ${p.solved ? 'ok' : ''}">${av(p)}<b>${esc(p.name)}</b>
        <div class="wh-ch">${p.char ? p.char.e : '❓'}</div><div>${p.char ? esc(p.char.n) : ''}</div><small>${p.solved ? '✅ +' + p.score : '❌ не угадал'} · ошибок: ${p.wrong}</small></div>`).join('')}</div>
      <button class="btn" onclick="location.reload()">Сыграть ещё</button></div>`);
    confetti(); return;
  }
  render(`<div class="wh">
    <div class="bk-bar"><span class="pill">Угадали: ${solved} / ${st.players.length}</span><span class="cd" id="btimer">15:00</span></div>
    <h1 class="qtext">🎭 Угадайте, кто вы!</h1>
    <p class="sub">Свой персонаж виден всем, кроме вас. Задавайте вопросы вслух — «да» или «нет». Ответ вводите на телефоне.</p>
    <div class="wh-grid">${st.players.map(p => `<div class="wh-card ${p.solved ? 'ok' : ''}">${av(p)}<b>${esc(p.name)}</b>
      <div class="wh-ch">${p.solved ? p.char.e : '❓'}</div><div>${p.solved ? esc(p.char.n) : 'думает…'}</div>
      <small>${p.solved ? '+' + p.score : 'ошибок: ' + p.wrong}</small></div>`).join('')}</div>
    </div><div class="hostbar"><span class="hb-label">🎤 Ведущий</span><button class="hb main" id="wend">⏹ Завершить игру</button></div>`);
  document.getElementById('wend').onclick = () => socket.emit('w:end');
  timerLoop(st);
}
socket.on('w:state', st => { wState = st; whoRender(); });
socket.on('w:final', st => { wState = st; whoRender(); });

socket.on('closed', () => location.reload());
document.addEventListener('keydown', e => {
  if (mode !== 'quiz') return;
  if (e.key === 'ArrowRight' || e.key === ' ') { e.preventDefault(); socket.emit('host:skip'); }
  if (e.key === 'f') toggleFullscreen();
  if (e.key === 's') socket.emit('host:skipq');
  if (e.key === 'h') socket.emit('host:hold');
});
menu();
