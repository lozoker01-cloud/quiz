const POOL = require('./characters');
const norm = s => String(s).toLowerCase().replace(/ё/g, 'е').replace(/[^a-zа-я0-9]/g, '');
function lev(a, b) {
  const m = a.length, n = b.length; if (!m) return n; if (!n) return m;
  let prev = Array.from({ length: n + 1 }, (_, i) => i);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[n];
}
function matches(ch, guess) {
  const g = norm(guess); if (g.length < 2) return false;
  const keys = [ch.n, ...ch.a].map(norm).filter(Boolean);
  if (keys.some(k => k === g)) return true;
  return keys.some(k => k.length >= 5 && lev(k, g) <= (k.length >= 10 ? 2 : 1));
}
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

module.exports = function (io, h) {
  const { clear, later } = h;
  const TIME = 15 * 60 * 1000;

  function pub(r, full) {
    return { now: Date.now(), endsAt: r.w.endsAt, phase: r.w.phase,
      players: Object.values(r.players).map(p => ({ name: p.name, avatar: p.avatar, color: p.color, solved: p.solved, wrong: p.wrong, score: p.score,
        char: (full || p.solved) ? { n: p.char.n, e: p.char.e, c: p.char.c } : null })) };
  }
  function me(r, p) {
    return { solved: p.solved, wrong: p.wrong, score: p.score, hint: p.hintUsed ? p.char.c : null, own: p.solved ? { n: p.char.n, e: p.char.e } : null,
      others: Object.values(r.players).filter(x => x !== p).map(x => ({ name: x.name, avatar: x.avatar, color: x.color, char: { n: x.char.n, e: x.char.e, c: x.char.c } })) };
  }
  function push(r) {
    io.to(r.code).emit('w:state', pub(r, false));
    Object.values(r.players).forEach(p => p.sid && io.to(p.sid).emit('w:me', me(r, p)));
  }
  function sync(r, p, s) { s.emit('w:state', pub(r, r.w.phase === 'final')); s.emit('w:me', me(r, p)); if (r.w.phase === 'final') s.emit('w:final', pub(r, true)); }
  function start(r) {
    const ps = Object.values(r.players);
    if (ps.length < 2) { io.to(r.host).emit('w:error', 'Нужно минимум 2 игрока'); return false; }
    const chars = shuffle(POOL).slice(0, ps.length);
    ps.forEach((p, i) => { p.char = chars[i]; p.solved = false; p.wrong = 0; p.score = 0; p.hintUsed = false; p.lastGuess = 0; });
    r.w = { phase: 'play', endsAt: Date.now() + TIME, solvedCount: 0 };
    r.phase = 'whoami';
    push(r);
    later(r, TIME, () => end(r));
    return true;
  }
  function end(r) {
    if (!r.w || r.w.phase === 'final') return;
    r.w.phase = 'final'; clear(r);
    io.to(r.code).emit('w:final', pub(r, true));
  }
  function attach(s, rooms) {
    s.on('w:end', () => { const r = rooms[s.data.code]; if (r && r.kind === 'whoami' && s.data.host && r.w) end(r); });
    s.on('w:hint', () => {
      const r = rooms[s.data.code]; if (!r || r.kind !== 'whoami' || !r.w || r.w.phase !== 'play') return;
      const p = r.players[s.data.pname]; if (!p || p.solved || p.hintUsed) return;
      p.hintUsed = true; s.emit('w:me', me(r, p));
    });
    s.on('w:guess', (text, cb) => {
      const r = rooms[s.data.code]; if (!r || r.kind !== 'whoami' || !r.w || r.w.phase !== 'play') return cb && cb({ msg: 'Игра не идёт' });
      const p = r.players[s.data.pname]; if (!p || p.solved) return cb && cb({ msg: 'Вы уже угадали' });
      const now = Date.now(); if (now - p.lastGuess < 1500) return cb && cb({ msg: 'Не так быстро' });
      p.lastGuess = now;
      if (matches(p.char, text)) {
        const pts = Math.max(100, Math.max(300, 1000 - 100 * r.w.solvedCount) - Math.min(300, 50 * p.wrong) - (p.hintUsed ? 100 : 0));
        p.solved = true; p.score = pts; r.w.solvedCount++;
        cb && cb({ ok: true, msg: 'Верно! Вы — ' + p.char.n + '. +' + pts });
        push(r);
        if (Object.values(r.players).every(x => x.solved)) later(r, 3000, () => end(r));
      } else { p.wrong++; cb && cb({ ok: false, msg: 'Нет, это не он(а). Попыток: ' + p.wrong }); push(r); }
    });
  }
  return { start, attach, sync };
};
