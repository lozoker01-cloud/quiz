const socket = io();
const app = document.getElementById('app');
const audio = document.getElementById('audio');
const SHAPES = ['▲','◆','●','■'];
let raf = null, fadeInt = null, moneyOn = false, bgActive = false, mode = 'menu', bState = null, wState = null, tInt = null, credTimer = null;
let qEnds = 0, qTotal = 1, qOff = 0, qPaused = false, qPausedAt = 0, sentNear = false, partyFull = false, curBgVol = 0.15;
const render = h => { app.innerHTML = '<div class="screen">' + h + '</div>'; };
const av = p => `<span class="av" style="background:${p.color}">${p.avatar}</span>`;
(function injectCss() {
  const st = document.createElement('style');
  st.textContent = `
  .imgbox{height:46vh!important;min-height:220px;width:min(1000px,94%)!important}
  .imgbox img,.imgbox video{height:100%!important;width:auto!important;max-width:100%!important;object-fit:contain!important}
  .qwrap.rv{padding-top:8px;gap:6px}
  .qwrap.rv .qtext{font-size:clamp(18px,2.2vw,30px)!important;padding:2px 0!important;margin:0!important}
  .qwrap.rv .imgbox{height:28vh!important;min-height:150px}
  .qwrap.rv .opts{gap:6px!important}
  .qwrap.rv .opt{padding:8px 14px!important;font-size:clamp(14px,1.7vw,22px)!important;min-height:0!important}
  .qwrap.rv .mini{display:none!important}
  .qwrap.rv .trackcard img{width:46px;height:46px}
  .qwrap.rv .trackcard{font-size:18px;margin:0}
  .qwrap.rv .xbox{font-size:clamp(16px,2vw,26px);padding:12px 18px;margin:4px auto}
  .qwrap.rv .timebar,.qwrap.rv .top{transform:scale(.9)}
  .cstage{position:fixed;inset:0;perspective:800px;perspective-origin:50% 50%;overflow:hidden;display:flex;align-items:center;justify-content:center;z-index:20;background:radial-gradient(ellipse at 50% 50%,rgba(22,41,77,.35),rgba(0,0,0,.65))}
  .ctitle{position:absolute;text-align:center;width:min(1100px,92vw);font-family:Georgia,'Times New Roman',serif;opacity:0;text-shadow:0 0 30px rgba(232,200,114,.45);animation:cfly var(--per,9000ms) cubic-bezier(.22,.7,.25,1) forwards}
  .ctitle .ca{color:#e8c872;font-size:clamp(18px,2.6vw,36px);letter-spacing:.2em;text-transform:uppercase;margin-bottom:14px}
  .ctitle .cb{color:#fff6dc;font-size:clamp(34px,6vw,86px);font-weight:700;line-height:1.15}
  .ctitle.solo .cb{color:#e8c872;font-size:clamp(34px,6.4vw,90px)}
  @keyframes cfly{
    0%{transform:translateZ(-2600px) scale(.15);opacity:0;filter:blur(10px)}
    14%{transform:translateZ(0) scale(1);opacity:1;filter:blur(0)}
    86%{transform:translateZ(70px) scale(1.03);opacity:1;filter:blur(0)}
    100%{transform:translateZ(1500px) scale(2.4);opacity:0;filter:blur(6px)}
  }
  .storyhint{opacity:.7;font-size:clamp(14px,1.6vw,20px);margin-top:10px}
  `;
  document.head.appendChild(st);
})();

function setRate(r) {
  audio.defaultPlaybackRate = r; audio.playbackRate = r;
  audio.preservesPitch = false; audio.webkitPreservesPitch = false; audio.mozPreservesPitch = false;
}
function stopAudio() { audio.pause(); audio.loop = false; clearInterval(fadeInt); audio.volume = 1; setRate(1); bgActive = false; sentNear = false; }
function stopTimer() { cancelAnimationFrame(raf); raf = null; clearInterval(tInt); }
function stopVideo() { const v = document.getElementById('qvid'); if (v) { v.pause(); } }
function playUrl(url, from = 0, rate = 1, loop = false, vol = 1) {
  clearInterval(fadeInt); audio.volume = vol; audio.loop = loop; setRate(rate);
  if (audio.getAttribute('src') !== url) audio.src = url;
  setRate(rate);
  const go = () => {
    let f = from;
    if (f < 0) f = audio.duration && isFinite(audio.duration) ? Math.max(0, Math.min(audio.duration - 25, Math.floor(audio.duration * 0.35))) : 0;
    try { audio.currentTime = f; } catch (e) {} setRate(rate); audio.volume = vol; audio.play().catch(() => {});
  };
  if (audio.readyState >= 1) go(); else audio.addEventListener('loadedmetadata', go, { once: true });
}
audio.addEventListener('ended', () => { if (mode === 'ny' && !audio.loop) socket.emit('ny:audioended'); });
audio.addEventListener('timeupdate', () => {
  if (mode === 'ny' && partyFull && !sentNear && audio.duration && audio.duration - audio.currentTime <= 30) { sentNear = true; socket.emit('ny:near'); }
});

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

const bgA = new Audio(); bgA.volume = 0.15;
const SILENT = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';
let bgList = [], bgIdx = 0, bgWanted = false;
function unlockAudio() { try { bgA.src = SILENT; bgA.play().catch(() => {}); audio.play().catch(() => {}); } catch (e) {} }
function nyBgNext() { if (!bgList.length) return; bgA.src = bgList[bgIdx++ % bgList.length]; bgA.play().catch(() => {}); }
bgA.addEventListener('ended', () => { if (bgA.src.startsWith('data:')) return; nyBgNext(); });
function nyBgPlay(vol) {
  bgWanted = true; if (vol !== undefined) { curBgVol = vol; bgA.volume = vol; }
  if (!bgList.length) return;
  if (!bgA.src || bgA.src.startsWith('data:')) nyBgNext();
  else if (bgA.paused) bgA.play().catch(() => {});
}
function nyBgPause() { bgWanted = false; bgA.pause(); }

async function menu() {
  mode = 'menu'; document.body.classList.remove('ny');
  const games = await (await fetch('/api/games')).json();
  render(`<div class="center"><h1 class="logo">PartyQuiz</h1>
    <p class="sub">Выберите игру. Этот экран — ведущий, телефоны — пульты.</p>
    <div class="cards">${games.map((g, i) => `
      <button class="card g${i % 4}" data-id="${g.id}">
        <div class="emoji">${g.emoji}</div><h2>${esc(g.title)}</h2>
        <p>${esc(g.desc)}</p><small>${g.meta ? esc(g.meta) : g.rounds + ' раундов · ' + g.questions + ' вопросов'}</small>
      </button>`).join('')}</div>
    <button class="secretlink" id="secretBtn">🔒</button></div>`);
  document.querySelectorAll('.card').forEach(b => b.onclick = () => create(b.dataset.id));
  document.getElementById('secretBtn').onclick = () => {
    const code = prompt('Код доступа к секретному уровню');
    if (code) create('secret', code);
  };
}

function create(game, secretCode) {
  unlockAudio();
  socket.emit('host:create', { game, code: secretCode }, async (res) => {
    if (!res || res.error) { alert((res && res.error) || 'Ошибка'); return; }
    const code = res.code;
    mode = 'lobby';
    if (res.kind === 'secret') document.body.classList.add('ny');
    const url = location.origin + '/play?code=' + code;
    const { img } = await (await fetch('/api/qr?u=' + encodeURIComponent(url))).json();
    render(`<div class="lobby">
      <div class="join glass">
        <h2>${res.kind === 'secret' ? '🎄 Подключайтесь с телефона' : 'Подключайтесь с телефона'}</h2>
        <img class="qr" src="${img}">
        <p>или откройте <b>${esc(location.host)}/play</b></p>
        <div class="code">${code}</div>
      </div>
      <div class="players"><h2>Игроки · <span id="cnt">0</span></h2><div id="plist" class="plist"></div>
        ${res.kind === 'secret' ? '<p class="sub">Ведущий заходит с телефона под именем <b>Admin</b> и нажимает «Запустить сказку».</p>' : ''}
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

function showQuestion(q, o) {
  stopTimer(); stopAudio(); stopVideo();
  const hasImg = !!q.image, hasVid = !!q.video, music = q.kind === 'music' || q.qkind === 'music';
  const media = hasImg ? `<div class="imgbox"><img id="qimg" referrerpolicy="no-referrer" src="${esc(q.image)}"></div>`
    : hasVid ? `<div class="imgbox ${q.mode === 'voice' ? 'voice' : ''}"><video id="qvid" playsinline loop src="${esc(q.video)}" ${q.mode === 'voice' ? 'style="display:none"' : ''}></video>
        ${q.mode === 'voice' ? '<div class="voicebox">🎙️<span class="eq big"><i></i><i></i><i></i><i></i><i></i></span></div>' : ''}</div>` : '';
  const pill = o.pill || `${q.hard ? '🔥 ХАРД · ' : ''}Раунд ${q.round} · ${q.num}/${q.total}${q.rate > 1 ? ' · ×' + q.rate : ''}${q.mult > 1 ? ' · очки ×' + q.mult : ''}`;
  const letters = q.letters ? `<div class="lettersrow">${q.letters.map(c => `<span class="lt ${c === '_' ? '' : 'on'}">${c === '_' ? '' : esc(c)}</span>`).join('')}</div>` : '';
  render(`<div class="qwrap ${q.hard ? 'hard' : ''}">
    <div class="top"><span class="pill">${esc(pill)}</span>
      <span class="cd" id="cd">${Math.round(q.time)}</span><span class="pill" id="ans">Ответили: 0</span></div>
    <div class="timebar"><div id="tb"></div></div>
    <h1 class="qtext ${(hasImg || hasVid) ? 'small' : ''}">${music ? '<span class="eq"><i></i><i></i><i></i><i></i><i></i></span>' : ''}${esc(q.text)}</h1>
    ${letters}${media}
    <div class="opts">${q.options.map((x, i) => `<div class="opt c${i}" id="o${i}"><b>${SHAPES[i]}</b><span>${esc(x)}</span></div>`).join('')}</div>
    <div id="after"></div></div>${o.bar ? hostBar('question') : ''}`);
  if (o.bar) bindHostBar();
  qEnds = q.endsAt; qTotal = q.time * 1000; qOff = q.now - Date.now(); qPaused = false;
  const ox = 20 + Math.random() * 60, oy = 20 + Math.random() * 60;
  const tb = document.getElementById('tb'), cd = document.getElementById('cd'), im = document.getElementById('qimg');
  const tick = () => {
    const left = qPaused ? Math.max(0, qEnds - (qPausedAt + qOff)) : Math.max(0, qEnds - (Date.now() + qOff));
    const f = Math.min(1, left / qTotal);
    tb.style.width = (f * 100) + '%'; cd.textContent = Math.ceil(left / 1000);
    if (im) {
      if (q.mode === 'blur') im.style.filter = `blur(${(f * 32).toFixed(1)}px)`;
      if (q.mode === 'zoom') { im.style.transformOrigin = ox + '% ' + oy + '%'; im.style.transform = `scale(${(1 + f * 4.5).toFixed(2)})`; }
    }
    if (left > 0 || qPaused) raf = requestAnimationFrame(tick);
  };
  tick();
  const v = document.getElementById('qvid'); if (v) { v.currentTime = 0; v.play().catch(() => {}); }
  if (q.audio) {
    if (o.ny) nyBgPause();
    partyFull = false;
    playUrl(q.audio, (o.ny && q.full) ? (q.from >= 0 ? q.from : -1) : 0, q.rate || 1, !!q.loop);
  } else if (q.bg && !o.ny) { bgActive = true; playUrl(q.bg, 0, 1, true, 0.22); }
}
socket.on('question', q => { mode = 'quiz'; showQuestion(q, { bar: true }); });
socket.on('answered', ({ count, total }) => { const e = document.getElementById('ans'); if (e) e.textContent = `Ответили: ${count}/${total}`; });
socket.on('ny:answered', ({ count, total }) => { const e = document.getElementById('ans'); if (e) e.textContent = `Ответили: ${count}/${total}`; });

function boardHtml(board, showGain) {
  const max = Math.max(1, ...board.map(p => p.score));
  return board.slice(0, 8).map((p, i) => `<div class="row"><span class="pos">${i + 1}</span>${av(p)}
    <span class="nm">${esc(p.name)}${p.streak >= 2 && showGain ? ' <u>🔥' + p.streak + '</u>' : ''}</span>
    <div class="bar"><div style="width:${p.score / max * 100}%;background:${p.color || '#ffd23f'}"></div></div>
    <span class="pts">${p.score}</span>${showGain ? `<span class="gain">${p.gain ? '+' + p.gain : ''}</span>` : ''}</div>`).join('');
}

function showReveal(d, o) {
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
  if (!o.ny) {
    if (!bgActive && d.info && d.info.cover && audio.getAttribute('src') && !vid) {
      clearInterval(fadeInt); audio.volume = 1; setRate(1); audio.loop = false;
      if (d.ch > 0) { try { audio.currentTime = d.ch; } catch (e) {} }
      audio.play().catch(() => {});
    } else if (!bgActive && !vid) audio.pause();
  }
  const a = document.getElementById('after');
  const expl = d.x ? d.x[d.correct] : d.fact;
  const letters = d.pattern ? `<div class="lettersrow">${d.pattern.map((c, i) => `<span class="lt ${c === '_' ? '' : 'on'} ${d.letter && d.letter.pos === i ? 'new' : ''}">${c === '_' ? '' : esc(c)}</span>`).join('')}</div>${d.letter ? '<div class="fact">✨ Открыта новая буква!</div>' : (d.pq ? '<div class="fact">Верных ответов не было — буква осталась скрытой</div>' : '')}` : '';
  if (a) a.innerHTML = `${d.info && d.info.track ? `<div class="trackcard">${d.info.cover ? `<img src="${esc(d.info.cover)}">` : '🎵'}<div>${esc(d.info.track)}<small>${esc(d.info.artist)}</small></div></div>` : ''}
    ${expl ? `<div class="xbox">📖 ${esc(expl.replace(/^(✅ Верно|❌ Не так)\. /, ''))}</div>` : ''}${letters}<div class="mini glass">${boardHtml(d.board, !o.ny)}</div>`;
  const wrap = document.querySelector('.qwrap'); if (wrap) wrap.classList.add('rv');
  setTimeout(() => { const x = document.getElementById('after'); if (x) x.scrollIntoView({ block: 'center', behavior: 'smooth' }); }, 80);
  if (!o.ny) { const hb = document.querySelector('.hostbar'); if (hb) { hb.outerHTML = hostBar('reveal'); bindHostBar(); } }
}
socket.on('reveal', d => showReveal(d, {}));
socket.on('ny:reveal', d => {
  showReveal({ correct: d.correct, counts: d.counts, board: d.board, fact: d.expl, info: d.info, ch: 0, pattern: d.pq ? d.pattern : null, letter: d.letter, pq: d.pq }, { ny: true });
  if (d.audio) { nyBgPause(); stopAudio(); playUrl(d.audio, d.full ? (d.from >= 0 ? d.from : -1) : 0, 1, false, 1); }
});

socket.on('hold', () => {
  clearInterval(fadeInt); audio.loop = false;
  if (!bgActive && audio.getAttribute('src')) { audio.volume = 1; setRate(1); try { audio.currentTime = 0; } catch (e) {} audio.play().catch(() => {}); }
  const v = document.getElementById('qvid'); if (v) { try { v.currentTime = 0; } catch (e) {} v.play().catch(() => {}); }
  const hb = document.querySelector('.hostbar'); if (hb) { hb.outerHTML = hostBar('hold'); bindHostBar(); }
});
socket.on('skipped', () => { stopAudio(); stopTimer(); stopVideo(); });
socket.on('ny:skipped', () => { stopAudio(); stopTimer(); stopVideo(); });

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

function finalScreen(board, title, keepAudio) {
  if (!keepAudio) stopAudio();
  stopTimer(); confetti();
  const medals = ['🥇', '🥈', '🥉'];
  const order = [1, 0, 2].filter(i => board[i]);
  render(`<div class="center"><h1 class="logo">${title || 'Финал'}</h1>
    <div class="hint">👆 Нажмите на экран — полетят деньги!</div>
    <div class="podium">${order.map(i => `<div class="pod p${i}">
      <div class="medal">${medals[i]}</div>${av(board[i])}<b>${esc(board[i].name)}</b><span>${board[i].score}</span></div>`).join('')}</div>
    <div class="mini big glass">${boardHtml(board, false)}</div>
    <button class="btn" onclick="location.reload()">Сыграть ещё</button></div>`);
  document.body.classList.add('tap');
  if (!moneyOn) { moneyOn = true; enableMoney(); }
  for (let i = 0; i < 6; i++) setTimeout(() => moneyBurst(innerWidth * (.15 + Math.random() * .7), innerHeight * .5), i * 300);
}
socket.on('final', ({ board }) => finalScreen(board));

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

socket.on('ny:bg', ({ tracks }) => { bgList = tracks.slice(); if (bgWanted) nyBgPlay(); });
socket.on('ny:begin', () => { document.body.classList.add('ny'); });
function nyTimer(endsAt, now, cdId) {
  clearInterval(tInt);
  const off = now - Date.now();
  const upd = () => { const el = document.getElementById(cdId); if (!el) return clearInterval(tInt); const s = Math.max(0, Math.ceil((endsAt - (Date.now() + off)) / 1000)); el.textContent = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  upd(); tInt = setInterval(upd, 250);
}
function runCredits(p) {
  clearTimeout(credTimer);
  render('<div class="cstage" id="cstage"></div>');
  let i = 0;
  const next = () => {
    const st = document.getElementById('cstage'); if (!st) return;
    const l = p.lines[i]; if (!l) return;
    st.innerHTML = l.b
      ? `<div class="ctitle" style="--per:${p.per}ms"><div class="ca">${esc(l.a)}</div><div class="cb">${esc(l.b)}</div></div>`
      : `<div class="ctitle solo" style="--per:${p.per}ms"><div class="cb">${esc(l.a)}</div></div>`;
    i++;
    if (i < p.lines.length) credTimer = setTimeout(next, p.per);
  };
  next();
}
const KIND_BG = { story: true, round: true, code: true, riddle: true, riddleok: true, break: true, gate: true };
socket.on('ny:screen', p => {
  mode = 'ny'; document.body.classList.add('ny');
  stopTimer(); clearInterval(fadeInt); clearTimeout(credTimer);
  if (p.kind !== 'party' && p.kind !== 'q' && p.kind !== 'credits' && p.kind !== 'final') stopAudio();
  const bgv = p.bgvol !== undefined ? p.bgvol : 0.15;
  if (p.kind === 'q') {
    showQuestion(p, { ny: true, pill: (p.lvlTitle || '') });
    if (p.bg) { stopAudio(); nyBgPlay(bgv); } else nyBgPause();
    return;
  }
  stopVideo();
  if (p.kind === 'party' || p.kind === 'credits' || p.kind === 'final') nyBgPause();
  else if (KIND_BG[p.kind]) nyBgPlay(bgv);
  const top = `<div class="nyhead">❄ ${esc(p.lvlTitle || p.title || '')} ❄</div>`;
  if (p.kind === 'story') {
    render(`<div class="nystage">${top}<div class="storybox"><h1>${esc(p.title)}</h1><p class="storytext">${esc(p.text)}</p><p class="storyhint">🎤 Ведущий читает вслух и нажимает «Дальше» на своём телефоне</p></div></div>`);
  } else if (p.kind === 'round') {
    render(`<div class="nystage center"><div class="bigemoji">${p.emoji || '🎄'}</div><div class="roundnum">${esc(p.lvlTitle)}</div><h1>${esc(p.title)}</h1><p class="sub">${esc(p.desc)}</p></div>`);
  } else if (p.kind === 'code') {
    render(`<div class="nystage center"><h1>Волшебное слово</h1><p class="sub">Угадайте слово и введите его на телефоне!</p>
      <div class="lettersrow big">${p.pattern.map(c => `<span class="lt ${c === '_' ? '' : 'on'}">${c === '_' ? '' : esc(c)}</span>`).join('')}</div>
      <span class="cd" id="nycd">1:30</span></div>`);
    nyTimer(p.endsAt, p.now, 'nycd');
  } else if (p.kind === 'party') {
    render(`<div class="nystage center"><div class="bigemoji">🎄🎶🎅</div><h1>С Новым годом, друзья!</h1><p class="sub" id="partymsg">Танцуем! Когда музыка начнёт затихать, откроются двери уровней</p>
      <div class="eq big"><i></i><i></i><i></i><i></i><i></i></div></div>`);
    partyFull = !!p.full; sentNear = false;
    if (p.audio) playUrl(p.audio, 0, 1, !p.full, 1);
  } else if (p.kind === 'riddle') {
    render(`<div class="nystage center">${top}<h1>🔐 Загадка двери</h1><div class="riddlebox">${esc(p.text)}</div>
      ${(p.hints || []).map(h => `<div class="fact">💡 ${esc(h)}</div>`).join('')}<p class="sub">Ответ вводите на телефоне — кто первый, получает 500 очков</p></div>`);
  } else if (p.kind === 'riddleok') {
    render(`<div class="nystage center"><div class="bigemoji">🔓</div><h1>Дверь открыта!</h1><p class="sub">Ответ: <b>${esc(p.answer)}</b>${p.by ? ' · разгадал(а) ' + esc(p.by) : ''}</p></div>`); confetti();
  } else if (p.kind === 'break') {
    render(`<div class="nystage center"><div class="bigemoji">☕🍪</div><h1>${esc(p.title)}</h1><p class="sub">Пауза. Продолжим через:</p><span class="cd" id="nycd">15:00</span><div class="eq"><i></i><i></i><i></i><i></i><i></i></div></div>`);
    nyTimer(p.endsAt, p.now, 'nycd');
  } else if (p.kind === 'gate') {
    render(`<div class="nystage center"><div class="bigemoji">🚪</div><h1>Что дальше?</h1><p class="sub">Ведущий решает, открывать ли ещё одну дверь: ${esc(p.next)}</p><div class="mini big glass">${boardHtml(p.board, false)}</div></div>`);
  } else if (p.kind === 'credits') {
    partyFull = false;
    runCredits(p);
    if (p.audio) playUrl(p.audio, 0, 1, true, 1);
  } else if (p.kind === 'final') {
    finalScreen(p.board, '🎄 С Новым годом! 🎄', !audio.paused);
  }
});
socket.on('ny:time', t => {
  if (t.endsAt && document.getElementById('tb')) { qEnds = t.endsAt; qOff = t.now - Date.now(); }
  if (t.paused && !qPaused) { qPaused = true; qPausedAt = Date.now(); audio.pause(); bgA.volume = Math.min(curBgVol, 0.08); document.body.insertAdjacentHTML('beforeend', '<div id="pauseov" class="pauseov">⏸ Пауза</div>'); }
  if (!t.paused && qPaused) { qPaused = false; const o = document.getElementById('pauseov'); if (o) o.remove(); bgA.volume = curBgVol; if (audio.getAttribute('src') && mode === 'ny' && !audio.ended) audio.play().catch(() => {}); const tb = document.getElementById('tb'); if (tb) { cancelAnimationFrame(raf); showTick(); } }
});
function showTick() {
  const tb = document.getElementById('tb'), cd = document.getElementById('cd'); if (!tb) return;
  const tick = () => { const left = Math.max(0, qEnds - (Date.now() + qOff)); tb.style.width = (Math.min(1, left / qTotal) * 100) + '%'; cd.textContent = Math.ceil(left / 1000); if (left > 0 && !qPaused) raf = requestAnimationFrame(tick); };
  tick();
}
socket.on('ny:hint', h => {
  if (h.private) { toast('💡 Ведущий отправил подсказку игроку ' + h.to); return; }
  toast('💡 ' + h.text);
});
socket.on('ny:codesolved', d => { toast(d.by ? '🎉 ' + d.by + ' угадал(а) слово: ' + d.word : '✨ Слово: ' + d.word); });
socket.on('ny:letter', d => toast('✨ Открыта буква: ' + d.ch));
socket.on('ny:unlock', () => { const m = document.getElementById('partymsg'); if (m) m.textContent = '✨ Двери начинают открываться… ✨'; toast('🚪 Двери уровней открываются!'); });
function toast(t) {
  const el = document.createElement('div'); el.className = 'toast'; el.textContent = t; document.body.appendChild(el);
  setTimeout(() => el.remove(), 9000);
}

socket.on('closed', () => location.reload());
document.addEventListener('keydown', e => {
  if (mode !== 'quiz') return;
  if (e.key === 'ArrowRight' || e.key === ' ') { e.preventDefault(); socket.emit('host:skip'); }
  if (e.key === 'f') toggleFullscreen();
  if (e.key === 's') socket.emit('host:skipq');
  if (e.key === 'h') socket.emit('host:hold');
});
menu();
