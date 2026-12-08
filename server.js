const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const QRCode = require('qrcode');
const GAMES = Object.assign({}, require('./questions'), require('./questions_extra'));

for (const g of Object.values(GAMES)) for (const rd of g.rounds) for (const q of rd.questions) {
  const right = q.o[q.c];
  for (let i = q.o.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [q.o[i], q.o[j]] = [q.o[j], q.o[i]]; }
  q.c = q.o.indexOf(right);
}

const app = express();
const server = http.createServer(app);
const io = new Server(server);
app.use(express.static('public'));
app.get('/play', (_, res) => res.sendFile(__dirname + '/public/play.html'));

app.get('/api/games', (_, res) =>
  res.json(Object.entries(GAMES).map(([id, g]) => ({
    id, title: g.title, emoji: g.emoji, desc: g.desc,
    rounds: g.rounds.length,
    questions: g.rounds.reduce((s, r) => s + r.questions.length, 0)
  }))));

app.get('/api/qr', async (req, res) => {
  res.json({ img: await QRCode.toDataURL(String(req.query.u || ''), { margin: 1, width: 360 }) });
});

const cache = new Map();
const tokens = s => String(s).toLowerCase().replace(/[^\p{L}\p{N} ]/gu, ' ').split(/\s+/).filter(Boolean);
async function resolvePreview(q) {
  if (cache.has(q)) return cache.get(q);
  const qt = tokens(q);
  for (const country of ['RU', 'US']) {
    try {
      const url = 'https://itunes.apple.com/search?media=music&entity=song&limit=15&country=' + country + '&term=' + encodeURIComponent(q);
      const ctl = new AbortController();
      const t = setTimeout(() => ctl.abort(), 6000);
      const j = await (await fetch(url, { signal: ctl.signal })).json();
      clearTimeout(t);
      const list = (j.results || []).filter(r => r.previewUrl).map(r => {
        const rt = new Set(tokens(r.artistName + ' ' + r.trackName));
        return { r, score: qt.filter(x => rt.has(x)).length };
      }).sort((a, b) => b.score - a.score);
      if (list.length && list[0].score >= Math.min(2, qt.length)) {
        const out = { url: list[0].r.previewUrl };
        cache.set(q, out);
        return out;
      }
    } catch (e) {}
  }
  return {};
}
app.get('/api/preview', async (req, res) => res.json(await resolvePreview(String(req.query.q || ''))));

const rooms = {};
const QTIME = 20, REVEAL = 6, INTRO = 4;
const genCode = () => {
  let c;
  do { c = String(Math.floor(1000 + Math.random() * 9000)); } while (rooms[c]);
  return c;
};
const board = (r) => Object.values(r.players)
  .map(p => ({ name: p.name, score: p.score, color: p.color, online: p.online }))
  .sort((a, b) => b.score - a.score);
const COLORS = ['#ff4d6d','#ffb703','#06d6a0','#4cc9f0','#b388ff','#ff8fab','#80ed99','#f9844a','#90e0ef','#e9c46a'];

function clear(r) { clearTimeout(r.timer); r.timer = null; }
function later(r, ms, fn) { clear(r); r.timer = setTimeout(fn, ms); }

function startGame(r) {
  r.ri = 0; r.qi = -1; r.phase = 'intro';
  Object.values(r.players).forEach(p => p.score = 0);
  intro(r);
}
function intro(r) {
  const g = GAMES[r.game], rd = g.rounds[r.ri];
  r.phase = 'intro';
  io.to(r.code).emit('intro', { round: r.ri + 1, rounds: g.rounds.length, title: rd.title, desc: rd.desc, count: rd.questions.length });
  later(r, INTRO * 1000, () => nextQ(r));
}
async function nextQ(r) {
  const g = GAMES[r.game], rd = g.rounds[r.ri];
  r.qi++;
  if (r.qi >= rd.questions.length) {
    r.ri++; r.qi = -1;
    if (r.ri >= g.rounds.length) return finish(r);
    r.phase = 'roundEnd';
    io.to(r.code).emit('scores', { board: board(r), title: 'Итоги раунда ' + r.ri });
    return later(r, 7000, () => intro(r));
  }
  const q = rd.questions[r.qi];
  if (q.s && !q.f) {
    r.phase = 'loading'; clear(r);
    const p = await resolvePreview(q.s);
    if (!rooms[r.code]) return;
    if (!p.url) { console.log('Нет превью, вопрос пропущен:', q.s); return nextQ(r); }
  }
  r.phase = 'question'; r.qStart = Date.now();
  Object.values(r.players).forEach(p => { p.answer = null; p.gain = 0; });
  io.to(r.code).emit('question', {
    round: r.ri + 1, num: r.qi + 1, total: rd.questions.length,
    text: q.t, options: q.o, search: q.s || null, file: q.f || null, time: QTIME, kind: q.s || q.f ? 'music' : 'text'
  });
  later(r, QTIME * 1000, () => reveal(r));
}
function reveal(r) {
  if (r.phase !== 'question') return;
  const q = GAMES[r.game].rounds[r.ri].questions[r.qi];
  r.phase = 'reveal';
  const counts = [0, 0, 0, 0];
  Object.values(r.players).forEach(p => { if (p.answer != null) counts[p.answer]++; });
  io.to(r.code).emit('reveal', { correct: q.c, counts, board: board(r), fact: q.i || '' });
  Object.values(r.players).forEach(p => {
    if (p.sid) io.to(p.sid).emit('result', { correct: p.answer === q.c, answered: p.answer != null, gain: p.gain, score: p.score });
  });
  later(r, REVEAL * 1000, () => nextQ(r));
}
function finish(r) {
  r.phase = 'final';
  io.to(r.code).emit('final', { board: board(r) });
}

io.on('connection', (s) => {
  s.on('host:create', ({ game }, cb) => {
    if (!GAMES[game]) return;
    const code = genCode();
    rooms[code] = { code, game, host: s.id, players: {}, phase: 'lobby', ri: 0, qi: -1 };
    s.join(code); s.data.code = code; s.data.host = true;
    cb && cb({ code });
  });
  s.on('host:start', () => {
    const r = rooms[s.data.code];
    if (r && s.data.host && r.phase === 'lobby' && Object.keys(r.players).length) startGame(r);
  });
  s.on('host:skip', () => {
    const r = rooms[s.data.code];
    if (!r || !s.data.host) return;
    if (r.phase === 'question') reveal(r);
    else if (r.phase === 'reveal') nextQ(r);
    else if (r.phase === 'intro') nextQ(r);
    else if (r.phase === 'roundEnd') intro(r);
  });

  s.on('player:join', ({ code, name }, cb) => {
    const r = rooms[code];
    if (!r) return cb({ error: 'Комната не найдена' });
    name = String(name || '').trim().slice(0, 14);
    if (!name) return cb({ error: 'Введите имя' });
    let p = r.players[name.toLowerCase()];
    if (!p) {
      if (r.phase !== 'lobby') return cb({ error: 'Игра уже идёт' });
      if (Object.keys(r.players).length >= 30) return cb({ error: 'Комната заполнена' });
      p = r.players[name.toLowerCase()] = { name, score: 0, answer: null, gain: 0,
        color: COLORS[Object.keys(r.players).length % COLORS.length] };
    }
    p.sid = s.id; p.online = true;
    s.join(code); s.data.code = code; s.data.pname = name.toLowerCase();
    cb({ ok: true, name: p.name, color: p.color });
    io.to(r.host).emit('lobby', { board: board(r) });
    if (r.phase === 'question') {
      const q = GAMES[r.game].rounds[r.ri].questions[r.qi];
      s.emit('question', { round: r.ri + 1, num: r.qi + 1, options: q.o, time: QTIME, rejoin: true, answered: p.answer != null });
    }
  });
  s.on('player:answer', (idx) => {
    const r = rooms[s.data.code];
    if (!r || r.phase !== 'question') return;
    const p = r.players[s.data.pname];
    if (!p || p.answer != null || ![0,1,2,3].includes(idx)) return;
    const q = GAMES[r.game].rounds[r.ri].questions[r.qi];
    p.answer = idx;
    if (idx === q.c) {
      const left = Math.max(0, QTIME * 1000 - (Date.now() - r.qStart)) / (QTIME * 1000);
      p.gain = Math.round(500 + 500 * left);
      p.score += p.gain;
    }
    io.to(r.host).emit('answered', { count: Object.values(r.players).filter(x => x.answer != null).length,
      total: Object.keys(r.players).length });
    s.emit('locked');
    if (Object.values(r.players).filter(x => x.online).every(x => x.answer != null)) later(r, 800, () => reveal(r));
  });

  s.on('disconnect', () => {
    const r = rooms[s.data.code];
    if (!r) return;
    if (s.data.host) { clear(r); io.to(r.code).emit('closed'); delete rooms[r.code]; return; }
    const p = r.players[s.data.pname];
    if (p) {
      p.online = false;
      if (r.phase === 'lobby') delete r.players[s.data.pname];
      io.to(r.host).emit('lobby', { board: board(r) });
    }
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log('Quiz on :' + PORT));
