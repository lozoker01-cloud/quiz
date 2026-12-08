
const DATA = require('./danetki_data');
module.exports = function (io, h) {
  const { clear, later } = h;
  const DEF = { diff: 0, rounds: 5, limit: 0 };
  const num = (v, lo, hi, d) => { v = Math.round(+v); return isFinite(v) ? Math.max(lo, Math.min(hi, v)) : d; };
  const getCfg = r => (r.cfg = r.cfg || Object.assign({}, DEF));
  const ANS = { yes: 'Да', no: 'Нет', any: 'Не важно', bad: 'Вопрос задан неверно' };
  const GANS = { right: 'Верно!', close: 'Горячо, близко', wrong: 'Нет, не так' };
  const pl = (r, k) => { const p = r.players[k]; return p ? { name: p.name, avatar: p.avatar, color: p.color } : null; };
  const board = r => Object.values(r.players).map(p => ({ name: p.name, avatar: p.avatar, color: p.color, score: p.score || 0 })).sort((a, b) => b.score - a.score);

  function pickSit(r) {
    const d = r.d, cfg = r.cfg;
    let pool = DATA.map((x, i) => i).filter(i => !d.used.has(i) && (!cfg.diff || DATA[i].d === cfg.diff));
    if (!pool.length) { d.used.clear(); pool = DATA.map((x, i) => i).filter(i => !cfg.diff || DATA[i].d === cfg.diff); }
    const i = pool[Math.floor(Math.random() * pool.length)];
    d.used.add(i); return i;
  }
  function pub(r) {
    const d = r.d, S = DATA[d.idx], solved = d.phase === 'solved' || d.phase === 'final';
    return { now: Date.now(), phase: d.phase, no: d.no, rounds: r.cfg.rounds, endsAt: d.endsAt || 0, narr: pl(r, d.narr),
      title: S.t, text: S.q, diff: S.d, hint: d.hintOn ? S.h : null, answer: solved ? S.a : null,
      log: d.log.slice(-14), qcount: d.qcount, pending: d.queue.length, how: d.how, board: board(r) };
  }
  function me(r, k) {
    const d = r.d, S = DATA[d.idx], isN = k === d.narr;
    const o = { narr: isN, phase: d.phase, title: S.t, text: S.q, qcount: d.qcount, hintOn: d.hintOn };
    if (isN) { o.answer = S.a; o.hint = S.h; o.queue = d.queue.map(q => ({ id: q.id, by: q.by, text: q.text, type: q.type })); }
    return o;
  }
  function push(r) {
    io.to(r.code).emit('d:state', pub(r));
    Object.entries(r.players).forEach(([k, p]) => p.sid && io.to(p.sid).emit('d:me', me(r, k)));
  }
  function sync(r, p, s) { s.emit('d:state', pub(r)); s.emit('d:me', me(r, p.name.toLowerCase())); }

  function start(r) {
    const keys = Object.keys(r.players);
    if (keys.length < 3) { io.to(r.host).emit('d:error', 'Нужно минимум 3 игрока: один ведущий и двое угадывающих'); return false; }
    getCfg(r);
    Object.values(r.players).forEach(p => { p.score = 0; });
    r.d = { phase: 'play', no: 0, used: new Set(), order: keys.slice().sort(() => Math.random() - 0.5), ni: -1, log: [], queue: [], qid: 0 };
    r.phase = 'danetki';
    nextSit(r);
    return true;
  }
  function nextSit(r) {
    const d = r.d;
    if (r.cfg.rounds && d.no >= r.cfg.rounds) return fin(r);
    d.no++; d.idx = pickSit(r); d.log = []; d.queue = []; d.qcount = 0; d.hintOn = false; d.how = null; d.phase = 'play'; d.endsAt = 0;
    for (let i = 0; i < d.order.length; i++) {
      d.ni = (d.ni + 1) % d.order.length;
      const k = d.order[d.ni]; if (r.players[k] && r.players[k].online) { d.narr = k; break; }
      d.narr = d.order[d.ni];
    }
    if (r.cfg.limit) { d.endsAt = Date.now() + r.cfg.limit * 60000; later(r, r.cfg.limit * 60000, () => solve(r, null, 'time')); }
    else clear(r);
    push(r);
  }
  function solve(r, guesserKey, how) {
    const d = r.d; if (d.phase !== 'play') return;
    d.phase = 'solved'; d.how = how; d.endsAt = 0; d.queue = []; clear(r);
    if (guesserKey) {
      r.players[guesserKey].score += 3; r.players[d.narr].score += 1;
      d.log.push({ k: 's', by: r.players[guesserKey].name, text: 'Разгадал(а) ситуацию! +3' });
      d.how = { by: pl(r, guesserKey) };
    }
    push(r);
  }
  function fin(r) { r.d.phase = 'final'; clear(r); push(r); }

  function attach(s, rooms) {
    const mine = () => { const r = rooms[s.data.code]; return r && r.kind === 'danetki' ? r : null; };
    const hostR = () => { const r = mine(); return r && s.data.host ? r : null; };
    const narrR = () => { const r = mine(); return r && r.d && s.data.pname === r.d.narr ? r : null; };
    s.on('d:get', () => { const r = hostR(); if (r && r.phase === 'lobby') s.emit('d:cfg', Object.assign({ total: DATA.length }, getCfg(r))); });
    s.on('d:set', p => {
      const r = hostR(); if (!r || r.phase !== 'lobby' || !p) return; const c = getCfg(r);
      if ('diff' in p) c.diff = num(p.diff, 0, 3, 0);
      if ('rounds' in p) c.rounds = num(p.rounds, 0, 30, 5);
      if ('limit' in p) c.limit = num(p.limit, 0, 60, 0);
      s.emit('d:cfg', Object.assign({ total: DATA.length }, c));
    });
    s.on('d:q', (text, type) => {
      const r = mine(); if (!r || !r.d || r.d.phase !== 'play') return;
      const k = s.data.pname, d = r.d, p = r.players[k];
      if (!p || k === d.narr) return;
      text = String(text || '').trim().slice(0, 160); if (text.length < 2) return;
      const now = Date.now(); if (now - (p.lastQ || 0) < 2000) return; p.lastQ = now;
      if (d.queue.length >= 25) return;
      d.queue.push({ id: ++d.qid, by: p.name, text, type: type === 'g' ? 'g' : 'q' });
      push(r);
    });
    s.on('d:ans', (id, ans) => {
      const r = narrR(); if (!r || r.d.phase !== 'play') return; const d = r.d;
      const i = d.queue.findIndex(q => q.id === id); if (i < 0) return;
      const q = d.queue[i];
      if (q.type === 'q') {
        if (!ANS[ans]) return;
        d.queue.splice(i, 1); d.qcount++;
        d.log.push({ k: 'q', by: q.by, text: q.text, ans: ANS[ans], a: ans });
        push(r);
      } else {
        if (!GANS[ans]) return;
        d.queue.splice(i, 1);
        if (ans === 'right') return solve(r, q.by.toLowerCase(), 'guess');
        d.log.push({ k: 'g', by: q.by, text: q.text, ans: GANS[ans], a: ans });
        push(r);
      }
    });
    s.on('d:hint', () => { const r = narrR(); if (!r || r.d.phase !== 'play' || r.d.hintOn) return; r.d.hintOn = true; push(r); });
    s.on('d:reveal', () => { const r = narrR() || hostR(); if (r && r.d && r.d.phase === 'play') solve(r, null, 'giveup'); });
    s.on('d:next', () => { const r = narrR() || hostR(); if (r && r.d && r.d.phase === 'solved') nextSit(r); });
    s.on('d:end', () => { const r = hostR(); if (r && r.d && r.d.phase !== 'final') fin(r); });
  }
  return { start, attach, sync };
};
