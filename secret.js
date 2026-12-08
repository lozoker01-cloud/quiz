const fs = require('fs');
const path = require('path');
const C = require('./secret_content');
const norm = s => String(s).toLowerCase().replace(/ё/g, 'е').replace(/[^a-zа-я0-9]/g, '');
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const CODE = C.codeWord;
const PARTY_MS = 150000;

function prepQ(q) {
  const idx = shuffle([0, 1, 2, 3]);
  const o = idx.map(i => q.o[i]);
  const x = q.x ? idx.map(i => q.x[i]) : null;
  return Object.assign({}, q, { o, x, c: idx.indexOf(0) });
}
function levelSteps(n) {
  const L = C.levels[n - 1];
  const st = [{ t: 'story', id: 'L' + n }];
  L.rounds.forEach(rd => {
    st.push({ t: 'round', title: rd.title, desc: rd.desc, lvl: n });
    rd.questions.forEach(q => st.push({ t: 'q', q: prepQ(q), lvl: n }));
  });
  st.push({ t: 'riddle', lvl: n });
  if (L.breakAfter) st.push({ t: 'break', ms: 300000, title: L.breakTitle || 'Антракт' });
  return st;
}

module.exports = function (io, h) {
  const { resolvePreview, resolveMovie, getArtistTracks, calcScore, boardOf, rooms } = h;
  const pubDir = path.join(__dirname, 'public');
  const has = f => fs.existsSync(path.join(pubDir, f));
  const S = r => r.s;
  const players = r => Object.values(r.players);

  /* ---- планировщик с паузой ---- */
  function clearT(r) { clearTimeout(S(r).tid); S(r).tid = null; S(r).tfn = null; }
  function sched(r, ms, fn) {
    clearT(r); const s = S(r);
    s.tfn = fn; s.tdue = Date.now() + ms;
    if (s.paused) { s.rem = ms; return; }
    s.tid = setTimeout(() => { s.tid = null; s.tfn = null; fn(); }, ms);
  }
  function timeEmit(r) {
    const s = S(r);
    io.to(r.code).emit('ny:time', { endsAt: s.endsAt || null, now: Date.now(), paused: s.paused });
  }

  function init(r) {
    r.s = { phase: 'lobby', steps: [], paused: false, tok: 0, letters: [], slots: shuffle([...Array(CODE.length).keys()]),
      pq: [], cur: null, screen: null, lvl: 0, bgTracks: [], gate: null, solvedBy: null, riddle: null, endsAt: null, unlocked: false };
  }
  const pattern = r => CODE.split('').map((ch, i) => (S(r).letters.includes(i) ? ch : '_'));

  function scr(r, p) {
    const s = S(r);
    p.bg = p.bg !== false;
    s.screen = p;
    io.to(r.code).emit('ny:screen', p);
    gmPush(r);
  }

  /* ---- GM ---- */
  function gmInfo(r) {
    const s = S(r), cur = s.cur;
    return {
      phase: s.phase, lvl: s.lvl, paused: s.paused, letters: s.letters.length, len: CODE.length,
      q: cur ? { t: cur.q.t, correct: cur.q.o[cur.q.c], expl: cur.q.x ? cur.q.x[cur.q.c] : (cur.q.i || ''), hint: cur.q.h || '' } : null,
      answered: players(r).filter(p => p.answer != null).length, total: players(r).length,
      players: players(r).map(p => ({ name: p.name, avatar: p.avatar, score: p.score, online: p.online })),
      gate: s.gate, riddle: s.riddle ? { answer: s.riddle.answers[0], hints: s.riddle.hints } : null, word: CODE,
      title: s.screen && s.screen.title || ''
    };
  }
  function gmPush(r) { if (r.gm) io.to(r.gm).emit('gm:state', gmInfo(r)); }

  /* ---- ход игры ---- */
  function begin(r) {
    const s = S(r);
    if (s.phase !== 'lobby' || !players(r).length) return false;
    players(r).forEach(p => { p.score = 0; p.streak = 0; p.gain = 0; p.answer = null; });
    s.pq = C.prologueMain.map(prepQ).concat(shuffle(C.prologueReserve).map(prepQ));
    s.steps = [{ t: 'story', id: 'prologue' }, { t: 'pq' }, { t: 'code' }, { t: 'story', id: 'codeok' }, { t: 'party' }];
    for (let n = 1; n <= 5; n++) s.steps.push({ t: 'next', n }, ...levelSteps(n));
    s.steps.push({ t: 'gate', lvl: 6 });
    r.phase = 'secret';
    getArtistTracks().then(t => { s.bgTracks = t; io.to(r.code).emit('ny:bg', { tracks: t }); });
    io.to(r.code).emit('ny:begin');
    advance(r);
    return true;
  }
  function advance(r) {
    const s = S(r);
    clearT(r); s.tok++; s.endsAt = null; s.cur = null;
    const st = s.steps.shift();
    if (!st) return finalScreen(r);
    run(r, st);
  }
  function run(r, st) {
    const s = S(r);
    if (st.t === 'next') { s.lvl = st.n; return advance(r); }
    if (st.t === 'story') return story(r, st.id);
    if (st.t === 'round') { s.phase = 'round'; scr(r, { kind: 'round', title: st.title, desc: st.desc, lvl: st.lvl, lvlTitle: C.levels[st.lvl - 1].title, emoji: C.levels[st.lvl - 1].emoji }); return sched(r, 4500, () => advance(r)); }
    if (st.t === 'pq') { const q = s.pq.shift(); if (!q) return advance(r); return runQ(r, q, true); }
    if (st.t === 'q') return runQ(r, st.q, false);
    if (st.t === 'code') {
      s.phase = 'code';
      s.endsAt = Date.now() + 90000;
      scr(r, { kind: 'code', pattern: pattern(r), len: CODE.length, endsAt: s.endsAt, now: Date.now(), title: 'Волшебное слово' });
      return sched(r, 90000, () => { s.letters = [...Array(CODE.length).keys()]; io.to(r.code).emit('ny:codesolved', { by: null, word: CODE }); sched(r, 3500, () => advance(r)); });
    }
    if (st.t === 'party') return party(r);
    if (st.t === 'riddle') return riddle(r, st.lvl);
    if (st.t === 'break') {
      s.phase = 'break'; s.endsAt = Date.now() + st.ms;
      scr(r, { kind: 'break', title: st.title, endsAt: s.endsAt, now: Date.now() });
      return sched(r, st.ms, () => advance(r));
    }
    if (st.t === 'gate') {
      s.phase = 'gate'; s.gate = { lvl: st.lvl };
      scr(r, { kind: 'gate', lvl: st.lvl, title: 'Решение ведущего', next: C.levels[st.lvl - 1].title, board: boardOf(r) });
      return;
    }
    advance(r);
  }
  function story(r, id) {
    const s = S(r), c = C.story[id];
    s.phase = 'story';
    const words = c.text.split(/\s+/).length, est = Math.round((words * 0.45 + 5) * 1000);
    const audio = has('narration/' + id + '.mp3') ? '/narration/' + id + '.mp3' : null;
    scr(r, { kind: 'story', id, title: c.title, text: c.text, audio, lvl: s.lvl });
    sched(r, Math.round(est * 1.6), () => advance(r));
  }
  async function party(r) {
    const s = S(r); s.phase = 'party'; s.unlocked = false; s.tok++; const tok = s.tok;
    let url = has('music/kaskade-jingle-bells.mp3') ? '/music/kaskade-jingle-bells.mp3' : null;
    if (!url) { const m = await resolvePreview('Kaskade Jingle Bells'); url = m.url || null; }
    if (tok !== s.tok) return;
    s.endsAt = Date.now() + PARTY_MS;
    scr(r, { kind: 'party', audio: url, loop: true, endsAt: s.endsAt, now: Date.now(), unlockAt: s.endsAt - 30000, title: 'Праздник' });
    sched(r, PARTY_MS - 30000, () => {
      s.unlocked = true;
      io.to(r.code).emit('ny:unlock');
      sched(r, 30000, () => advance(r));
    });
  }
  function riddle(r, n) {
    const s = S(r), rd = C.levels[n - 1].riddle, L = C.levels[n - 1];
    s.phase = 'riddle'; s.riddle = { n, answers: rd.answers, hints: [], solved: false };
    scr(r, { kind: 'riddle', lvl: n, title: L.title, text: rd.text, hints: [], emoji: L.emoji });
    const hint = (k, ms, next) => sched(r, ms, () => {
      s.riddle.hints.push(k === 1 ? rd.h1 : rd.h2);
      scr(r, { kind: 'riddle', lvl: n, title: L.title, text: rd.text, hints: s.riddle.hints.slice(), emoji: L.emoji });
      io.to(r.code).emit('ny:hint', { to: 'all', text: 'Подсказка: ' + s.riddle.hints[s.riddle.hints.length - 1] });
      next();
    });
    hint(1, 70000, () => hint(2, 70000, () => sched(r, 180000, () => openDoor(r, null))));
  }
  function openDoor(r, by) {
    const s = S(r);
    if (s.phase !== 'riddle' || s.riddle.solved) return;
    s.riddle.solved = true;
    const L = C.levels[s.riddle.n - 1];
    scr(r, { kind: 'riddleok', lvl: s.riddle.n, title: L.title, answer: s.riddle.answers[0], by, emoji: L.emoji });
    sched(r, 6000, () => advance(r));
  }
  function finalScreen(r) {
    const s = S(r); s.phase = 'final'; clearT(r);
    scr(r, { kind: 'final', board: boardOf(r), title: 'Финал' });
  }

  async function runQ(r, q, pq) {
    const s = S(r); s.phase = 'loading'; const tok = s.tok;
    const cur = { q, pq, info: null, audio: null, video: null, image: null };
    if (q.s) {
      const p = await resolvePreview(q.s, q.mu);
      if (tok !== s.tok || !rooms[r.code]) return;
      if (!p.url) { console.log('[secret] нет превью:', q.s); return advance(r); }
      cur.audio = p.url; cur.info = { artist: p.artist, track: p.track, cover: p.cover };
    }
    if (q.tr) {
      const mv = await resolveMovie(q.tr);
      if (tok !== s.tok || !rooms[r.code]) return;
      const need = (q.m === 'video' || q.m === 'voice') ? mv.preview : mv.art;
      if (!mv.name || !need) { console.log('[secret] нет фильма:', q.tr, q.m); return advance(r); }
      if (q.m === 'video' || q.m === 'voice') cur.video = mv.preview; else cur.image = mv.art;
      cur.info = { artist: '', track: mv.name, cover: mv.art };
    }
    s.cur = cur; s.phase = 'q';
    s.qStart = Date.now(); s.qMs = (q.tm || 20) * 1000; s.endsAt = s.qStart + s.qMs;
    players(r).forEach(p => { p.answer = null; p.gain = 0; p.speed = 0; p.bonus = 0; });
    const L = s.lvl ? C.levels[s.lvl - 1] : null;
    scr(r, { kind: 'q', lvl: s.lvl, lvlTitle: L ? L.title : 'Пролог', text: q.t, options: q.o, time: s.qMs / 1000, now: Date.now(), endsAt: s.endsAt,
      audio: cur.audio, video: cur.video, image: cur.image, mode: q.m || 'plain', rate: 1, pq: !!pq, letters: pattern(r),
      bg: !(cur.audio || cur.video), qkind: cur.audio ? 'music' : 'text', title: 'Вопрос' });
    sched(r, s.qMs, () => reveal(r));
  }
  function reveal(r) {
    const s = S(r);
    if (s.phase !== 'q') return;
    clearT(r);
    s.phase = 'reveal';
    const { q, pq, info } = s.cur;
    const counts = [0, 0, 0, 0]; let right = 0;
    players(r).forEach(p => { if (p.answer != null) counts[p.answer]++; if (p.answer === q.c) right++; else p.streak = 0; });
    let letter = null;
    if (pq && right >= 1 && s.letters.length < CODE.length) {
      const pos = s.slots.find(i => !s.letters.includes(i));
      s.letters.push(pos); letter = { pos, ch: CODE[pos] };
    }
    const b = boardOf(r);
    const expl = q.x ? q.x[q.c] : (q.i || '');
    io.to(r.code).emit('ny:reveal', { correct: q.c, counts, board: b, expl, info, ch: q.ch === undefined ? 12 : q.ch, letter, pattern: pattern(r), pq: !!pq });
    players(r).forEach(p => p.sid && io.to(p.sid).emit('ny:result', {
      correct: p.answer === q.c, answered: p.answer != null, gain: p.gain, speed: p.speed, bonus: p.bonus, streak: p.streak, score: p.score,
      rank: b.findIndex(x => x.name === p.name) + 1, ex: q.x && p.answer != null ? q.x[p.answer] : null, exc: expl, letter }));
    const secs = q.x ? 14 : (info ? 12 : 8);
    s.endsAt = Date.now() + secs * 1000;
    gmPush(r);
    sched(r, secs * 1000, () => {
      if (pq) {
        if (s.letters.length >= CODE.length) s.steps = s.steps.filter(x => x.t !== 'pq');
        else if (s.pq.length) s.steps.unshift({ t: 'pq' });
      }
      advance(r);
    });
  }

  /* ---- действия ---- */
  function pause(r, on) {
    const s = S(r);
    if (on === s.paused) return;
    if (on) {
      s.paused = true; s.pausedAt = Date.now();
      s.rem = Math.max(0, (s.tdue || Date.now()) - Date.now());
      clearTimeout(s.tid); s.tid = null;
    } else {
      const dt = Date.now() - s.pausedAt;
      s.paused = false;
      if (s.phase === 'q') s.qStart += dt;
      if (s.endsAt) s.endsAt += dt;
      if (s.tfn) { const fn = s.tfn, rem = s.rem; s.tfn = null; sched(r, rem, fn); }
    }
    timeEmit(r); gmPush(r);
  }
  function addTime(r, sec) {
    const s = S(r);
    if (s.phase !== 'q') return;
    const ms = sec * 1000;
    s.qMs += ms; s.endsAt += ms;
    if (s.paused) s.rem += ms;
    else if (s.tfn) { const fn = s.tfn; const left = Math.max(0, s.tdue - Date.now()) + ms; sched(r, left, fn); }
    timeEmit(r);
  }
  function guess(r, p, s, text, cb) {
    const ss = S(r), g = norm(text);
    if (!g) return cb && cb({ msg: 'Введите ответ' });
    const now = Date.now(); if (now - (p.lastGuess || 0) < 1200) return cb && cb({ msg: 'Не так быстро' });
    p.lastGuess = now;
    if (['q', 'reveal', 'code'].includes(ss.phase) && (ss.phase === 'code' || (ss.cur && ss.cur.pq) || ss.lvl === 0)) {
      if (g === norm(CODE)) {
        if (ss.solvedBy) return cb && cb({ msg: 'Слово уже найдено!' });
        ss.solvedBy = p.name; p.score += 500;
        ss.letters = [...Array(CODE.length).keys()];
        clearT(r); ss.steps = ss.steps.filter(x => x.t !== 'pq' && x.t !== 'code');
        io.to(r.code).emit('ny:codesolved', { by: p.name, word: CODE });
        gmPush(r);
        sched(r, 4000, () => advance(r));
        return cb && cb({ ok: true, msg: 'Верно! +500' });
      }
      return cb && cb({ msg: 'Не то слово. Продолжайте отвечать на вопросы!' });
    }
    if (ss.phase === 'riddle' && !ss.riddle.solved) {
      if (ss.riddle.answers.map(norm).includes(g)) {
        p.score += 500; openDoor(r, p.name);
        return cb && cb({ ok: true, msg: 'Дверь открыта! +500' });
      }
      return cb && cb({ msg: 'Нет, подумайте ещё' });
    }
    cb && cb({ msg: 'Сейчас ответ не нужен' });
  }

  function attach(s, rooms2) {
    const R = () => rooms2[s.data.code];
    const gm = () => { const r = R(); return r && r.kind === 'secret' && s.data.gm && r.s ? r : null; };
    s.on('ny:answer', idx => {
      const r = R(); if (!r || r.kind !== 'secret' || !r.s || r.s.phase !== 'q' || r.s.paused) return;
      const p = r.players[s.data.pname]; if (!p || p.answer != null || ![0, 1, 2, 3].includes(idx)) return;
      const ss = r.s, q = ss.cur.q, elapsed = Date.now() - ss.qStart;
      if (elapsed > ss.qMs + 700) return;
      p.answer = idx;
      if (idx === q.c) {
        p.streak = (p.streak || 0) + 1;
        const sc = calcScore(elapsed, p.streak, ss.qMs, 1);
        p.speed = sc.speed; p.bonus = sc.bonus; p.gain = sc.total; p.score += sc.total;
      } else p.streak = 0;
      io.to(r.host).emit('ny:answered', { count: players(r).filter(x => x.answer != null).length, total: players(r).length });
      s.emit('ny:locked'); gmPush(r);
      if (players(r).filter(x => x.online).every(x => x.answer != null)) sched(r, 900, () => reveal(r));
    });
    s.on('ny:guess', (text, cb) => {
      const r = R(); if (!r || r.kind !== 'secret' || !r.s) return;
      const p = r.players[s.data.pname]; if (!p) return;
      guess(r, p, s, text, cb);
    });
    s.on('ny:spoken', id => {
      const r = R(); if (!r || r.kind !== 'secret' || !s.data.host) return;
      const ss = r.s; if (ss && ss.phase === 'story' && ss.screen && ss.screen.id === id && !ss.paused) sched(r, 2500, () => advance(r));
    });
    s.on('gm:start', () => { const r = gm(); if (r) begin(r); });
    s.on('gm:pause', on => { const r = gm(); if (r) pause(r, !!on); });
    s.on('gm:time', sec => { const r = gm(); if (r) addTime(r, Math.max(-20, Math.min(120, +sec || 0))); });
    s.on('gm:next', () => {
      const r = gm(); if (!r) return; const ss = r.s;
      if (ss.paused) return;
      if (ss.phase === 'q') reveal(r);
      else if (['reveal', 'story', 'round', 'break', 'party', 'riddleok', 'code'].includes(ss.phase)) {
        if (ss.phase === 'code') { ss.letters = [...Array(CODE.length).keys()]; }
        advance(r);
      }
    });
    s.on('gm:skipq', () => {
      const r = gm(); if (!r) return; const ss = r.s;
      if (!['q', 'reveal'].includes(ss.phase)) return;
      if (ss.phase === 'q') players(r).forEach(p => { p.score -= p.gain || 0; p.gain = 0; });
      if (ss.cur && ss.cur.pq) ss.steps.unshift({ t: 'pq' });
      io.to(r.code).emit('ny:skipped'); advance(r);
    });
    s.on('gm:open', () => { const r = gm(); if (r && r.s.phase === 'riddle') openDoor(r, null); });
    s.on('gm:letter', () => {
      const r = gm(); if (!r) return; const ss = r.s;
      const pos = ss.slots.find(i => !ss.letters.includes(i));
      if (pos === undefined) return;
      ss.letters.push(pos);
      io.to(r.code).emit('ny:letter', { pos, ch: CODE[pos], pattern: pattern(r) });
      if (ss.screen && ss.screen.kind === 'code') { ss.screen.pattern = pattern(r); }
      gmPush(r);
    });
    s.on('gm:points', ({ name, delta }) => {
      const r = gm(); if (!r) return;
      const p = r.players[String(name).toLowerCase()]; if (!p) return;
      p.score += Math.max(-5000, Math.min(5000, +delta || 0));
      if (p.sid) io.to(p.sid).emit('ny:me', { score: p.score });
      io.to(r.host).emit('ny:board', { board: boardOf(r) });
      gmPush(r);
    });
    s.on('gm:hint', ({ to, mode, text }) => {
      const r = gm(); if (!r) return; const cur = r.s.cur;
      let msg = String(text || '').slice(0, 200);
      if (mode === 'eliminate' && cur) {
        const wrong = cur.q.o.filter((_, i) => i !== cur.q.c);
        msg = 'Подсказка: это точно не «' + wrong[Math.floor(Math.random() * wrong.length)] + '»';
      } else if (mode === 'preset' && cur) msg = cur.q.h ? 'Подсказка: ' + cur.q.h : '';
      if (!msg) return;
      if (to === 'all') io.to(r.code).emit('ny:hint', { to: 'all', text: msg });
      else { const p = r.players[String(to).toLowerCase()]; if (p && p.sid) io.to(p.sid).emit('ny:hint', { to: p.name, text: msg }); io.to(r.host).emit('ny:hint', { to: p ? p.name : '', text: '', private: true }); }
      s.emit('gm:toast', 'Подсказка отправлена');
    });
    s.on('gm:gate', approve => {
      const r = gm(); if (!r || r.s.phase !== 'gate') return;
      const ss = r.s, lvl = ss.gate.lvl; ss.gate = null;
      if (approve) {
        ss.steps = [{ t: 'next', n: lvl }, ...levelSteps(lvl), { t: 'gate', lvl: lvl + 1 }];
        if (lvl >= 7) ss.steps.pop();
        if (lvl === 7) ss.steps.push({ t: 'story', id: 'finale' }, { t: 'final' });
      } else ss.steps = [{ t: 'story', id: 'finale' }, { t: 'final' }];
      advance(r);
    });
    s.on('gm:end', () => { const r = gm(); if (r) { r.s.steps = [{ t: 'story', id: 'finale' }, { t: 'final' }]; advance(r); } });
    s.on('gm:replay', () => { const r = gm(); if (r && r.s.screen) io.to(r.code).emit('ny:screen', r.s.screen); });
  }
  function sync(r, p, s) {
    if (r.s.screen) s.emit('ny:screen', r.s.screen);
    s.emit('ny:time', { endsAt: r.s.endsAt, now: Date.now(), paused: r.s.paused });
    if (r.s.bgTracks.length) s.emit('ny:bg', { tracks: r.s.bgTracks });
    if (p) s.emit('ny:me', { score: p.score });
  }
  function syncGm(r, s) { s.emit('gm:state', gmInfo(r)); }
  return { init, begin, attach, sync, syncGm };
};
