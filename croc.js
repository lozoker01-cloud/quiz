
const WORDS = require('./croc_words');
module.exports = function (io, h) {
  const { clear, later } = h;
  const DEF = { time: 60, diff: 'mix', endBy: 'score', endVal: 10, skips: 2, len: true, chain: true };
  const DN = { easy: 'Лёгкое', medium: 'Среднее', hard: 'Сложное' };
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const rnd = a => a[Math.floor(Math.random() * a.length)];
  const num = (v, lo, hi, d) => { v = Math.round(+v); return isFinite(v) ? Math.max(lo, Math.min(hi, v)) : d; };
  const getCfg = r => (r.cfg = r.cfg || Object.assign({}, DEF));

  function pick(r) {
    const c = r.c, cfg = r.cfg;
    for (let t = 0; t < 60; t++) {
      const d = cfg.diff === 'mix' ? rnd(['easy', 'easy', 'medium', 'medium', 'hard']) : cfg.diff;
      const cat = rnd(Object.keys(WORDS[d])), w = rnd(WORDS[d][cat]);
      if (!c.used.has(w) || t > 50) { c.used.add(w); return { word: w, cat, diff: d }; }
    }
  }
  const pl = (r, k) => { const p = r.players[k]; return p ? { name: p.name, avatar: p.avatar, color: p.color } : null; };
  function board(r) {
    return Object.values(r.players).map(p => ({ name: p.name, avatar: p.avatar, color: p.color, score: p.score || 0 })).sort((a, b) => b.score - a.score);
  }
  function pub(r) {
    const c = r.c, cfg = r.cfg;
    return { now: Date.now(), phase: c.phase, endsAt: c.endsAt || 0, time: cfg.time, exp: pl(r, c.exp), cat: c.cat, diff: DN[c.diff], diffId: c.diff,
      lens: cfg.len && c.word && c.phase !== 'result' ? c.word.split(' ').map(x => x.length) : null,
      last: c.last, board: board(r), endBy: cfg.endBy, endVal: cfg.endVal, turns: c.turns, nPlayers: Object.keys(r.players).length };
  }
  function me(r, k) {
    const c = r.c, isExp = k === c.exp;
    return { exp: isExp, phase: c.phase, word: isExp && c.phase !== 'result' ? c.word : null, cat: c.cat, skipsLeft: c.skipsLeft,
      targets: isExp ? Object.entries(r.players).filter(([x]) => x !== k).map(([, p]) => p.name) : [] };
  }
  function push(r) {
    io.to(r.code).emit('c:state', pub(r));
    Object.entries(r.players).forEach(([k, p]) => p.sid && io.to(p.sid).emit('c:me', me(r, k)));
  }
  function sync(r, p, s) { s.emit('c:state', pub(r)); s.emit('c:me', me(r, p.name.toLowerCase())); }

  function start(r) {
    const keys = Object.keys(r.players);
    if (keys.length < 2) { io.to(r.host).emit('c:error', 'Нужно минимум 2 игрока'); return false; }
    getCfg(r);
    Object.values(r.players).forEach(p => { p.score = 0; });
    r.c = { phase: 'ready', order: shuffle(keys), turn: 0, turns: 0, used: new Set(), last: null };
    r.phase = 'croc';
    beginTurn(r, r.c.order[0]);
    return true;
  }
  function beginTurn(r, k) {
    const c = r.c, w = pick(r);
    Object.assign(c, { phase: 'ready', exp: k, word: w.word, cat: w.cat, diff: w.diff, skipsLeft: r.cfg.skips, endsAt: Date.now() + 45000, last: c.last });
    push(r);
    later(r, 45000, () => { c.last = { word: c.word, idle: true, exp: pl(r, c.exp) }; result(r, null); });
  }
  function go(r) {
    const c = r.c; c.phase = 'play'; c.endsAt = Date.now() + r.cfg.time * 1000;
    push(r);
    later(r, r.cfg.time * 1000, () => { c.last = { word: c.word, none: true, exp: pl(r, c.exp) }; result(r, null); });
  }
  function result(r, guesserKey) {
    const c = r.c; c.phase = 'result'; c.guesser = guesserKey; c.endsAt = Date.now() + 6000; c.turns++;
    push(r);
    later(r, 6000, () => nextTurn(r));
  }
  function ended(r) {
    const c = r.c, cfg = r.cfg, n = Object.keys(r.players).length;
    if (cfg.endBy === 'score') return Object.values(r.players).some(p => (p.score || 0) >= cfg.endVal);
    return c.turns >= cfg.endVal * n;
  }
  function nextTurn(r) {
    const c = r.c;
    if (ended(r)) { c.phase = 'final'; c.endsAt = 0; clear(r); push(r); return; }
    let k = null;
    if (r.cfg.chain && c.guesser && r.players[c.guesser] && r.players[c.guesser].online) k = c.guesser;
    if (!k) {
      const n = c.order.length;
      for (let i = 1; i <= n; i++) { const x = c.order[(c.turn + i) % n]; if (r.players[x] && r.players[x].online) { k = x; c.turn = (c.turn + i) % n; break; } }
    }
    if (!k) k = c.order[0];
    c.turn = Math.max(0, c.order.indexOf(k));
    beginTurn(r, k);
  }

  function attach(s, rooms) {
    const mine = () => { const r = rooms[s.data.code]; return r && r.kind === 'croc' ? r : null; };
    const hostR = () => { const r = mine(); return r && s.data.host ? r : null; };
    s.on('c:get', () => { const r = hostR(); if (r && r.phase === 'lobby') s.emit('c:cfg', getCfg(r)); });
    s.on('c:set', p => {
      const r = hostR(); if (!r || r.phase !== 'lobby' || !p) return; const c = getCfg(r);
      if ('time' in p) c.time = num(p.time, 20, 180, 60);
      if (['mix', 'easy', 'medium', 'hard'].includes(p.diff)) c.diff = p.diff;
      if (['score', 'turns'].includes(p.endBy)) { c.endBy = p.endBy; c.endVal = p.endBy === 'score' ? 10 : 2; }
      if ('endVal' in p) c.endVal = num(p.endVal, 1, 50, c.endVal);
      if ('skips' in p) c.skips = num(p.skips, 0, 5, 2);
      if ('len' in p) c.len = !!p.len;
      if ('chain' in p) c.chain = !!p.chain;
      s.emit('c:cfg', c);
    });
    s.on('c:go', () => {
      const r = mine(); if (!r || !r.c || r.c.phase !== 'ready' || s.data.pname !== r.c.exp) return;
      go(r);
    });
    s.on('c:skip', () => {
      const r = mine(); if (!r || !r.c || r.c.phase !== 'play' || s.data.pname !== r.c.exp || r.c.skipsLeft <= 0) return;
      const c = r.c, w = pick(r); c.skipsLeft--; c.word = w.word; c.cat = w.cat; c.diff = w.diff; push(r);
    });
    s.on('c:guess', name => {
      const r = mine(); if (!r || !r.c || r.c.phase !== 'play' || s.data.pname !== r.c.exp) return;
      const g = String(name || '').toLowerCase(), c = r.c;
      if (!r.players[g] || g === c.exp) return;
      r.players[g].score = (r.players[g].score || 0) + 1;
      r.players[c.exp].score = (r.players[c.exp].score || 0) + 1;
      c.last = { word: c.word, guesser: pl(r, g), exp: pl(r, c.exp) };
      result(r, g);
    });
    s.on('c:foul', () => {
      const r = hostR(); if (!r || !r.c || r.c.phase !== 'play') return;
      r.c.last = { word: r.c.word, foul: true, exp: pl(r, r.c.exp) }; result(r, null);
    });
    s.on('c:next', () => {
      const r = hostR(); if (!r || !r.c) return; const c = r.c;
      if (c.phase === 'ready') { c.last = { word: c.word, idle: true, exp: pl(r, c.exp) }; result(r, null); }
      else if (c.phase === 'play') { c.last = { word: c.word, none: true, exp: pl(r, c.exp) }; result(r, null); }
      else if (c.phase === 'result') nextTurn(r);
    });
    s.on('c:end', () => { const r = hostR(); if (r && r.c && r.c.phase !== 'final') { r.c.phase = 'final'; r.c.endsAt = 0; clear(r); push(r); } });
  }
  return { start, attach, sync };
};
