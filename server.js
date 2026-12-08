const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const QRCode = require('qrcode');
const GAMES = Object.assign({}, require('./questions'), require('./questions_extra'), require('./questions_more'), require('./questions_ru'), require('./questions_party'));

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

/* ---------- Музыка (iTunes preview) ---------- */
const cache = new Map();
const tokens = s => String(s).toLowerCase().replace(/[^\p{L}\p{N} ]/gu, ' ').split(/\s+/).filter(Boolean);
async function resolvePreview(q, must) {
  const musts = must ? [].concat(must).map(x => x.toLowerCase()) : null;
  const key = q + '|' + (musts ? musts.join(',') : '');
  if (cache.has(key)) return cache.get(key);
  const qt = tokens(q);
  for (const country of ['RU', 'US']) {
    try {
      const url = 'https://itunes.apple.com/search?media=music&entity=song&limit=25&country=' + country + '&term=' + encodeURIComponent(q);
      const ctl = new AbortController();
      const t = setTimeout(() => ctl.abort(), 6000);
      const j = await (await fetch(url, { signal: ctl.signal })).json();
      clearTimeout(t);
      const list = (j.results || []).filter(r => r.previewUrl)
        .filter(r => {
          if (!musts) return true;
          const hay = (r.trackName + ' ' + (r.collectionName || '')).toLowerCase();
          return musts.some(m => hay.includes(m));
        })
        .map(r => {
          const rt = new Set(tokens(r.artistName + ' ' + r.trackName));
          return { r, score: qt.filter(x => rt.has(x)).length };
        }).sort((a, b) => b.score - a.score);
      if (list.length && list[0].score >= Math.min(2, qt.length)) {
        const r = list[0].r;
        const out = { url: r.previewUrl, artist: r.artistName, track: r.trackName, cover: (r.artworkUrl100 || '').replace('100x100', '400x400') };
        cache.set(key, out);
        return out;
      }
    } catch (e) {}
  }
  return {};
}
app.get('/api/preview', async (req, res) => res.json(await resolvePreview(String(req.query.q || ''))));

/* ---------- Картинки (Wikipedia) ---------- */
async function resolveImage(title) {
  const key = 'img:' + title;
  if (cache.has(key)) return cache.get(key);
  try {
    const ctl = new AbortController();
    const t = setTimeout(() => ctl.abort(), 6000);
    const j = await (await fetch('https://en.wikipedia.org/api/rest_v1/page/summary/' + encodeURIComponent(title),
      { signal: ctl.signal, headers: { 'User-Agent': 'PartyQuiz/1.0 (private party quiz)' } })).json();
    clearTimeout(t);
    const o = j.originalimage, th = j.thumbnail;
    const src = (o && o.width <= 1500 ? o.source : th && th.source) || (o && o.source);
    if (src) { const out = { url: src }; cache.set(key, out); return out; }
  } catch (e) {}
  return {};
}

/* ---------- Игра ---------- */
const rooms = {};
const QTIME = 20, INTRO = 4, ROUNDEND = 10;
const INTERLUDES = ['Pink Panther Theme Henry Mancini', 'The Pink Panther Theme Henry Mancini', 'Pink Panther Henry Mancini'];
const AVATARS = ['🦊','🐼','🐯','🦁','🐸','🐵','🐙','🦄','🐲','🐧','🦉','🐶','🐱','🐰','🐨','🦖','👽','🤖','👻','🎃','🧙','🧛','🥷','👸'];
const COLORS = ['#ff4d6d','#ffb703','#06d6a0','#4cc9f0','#b388ff','#ff8fab','#80ed99','#f9844a','#90e0ef','#e9c46a'];
const genCode = () => {
  let c;
  do { c = String(Math.floor(1000 + Math.random() * 9000)); } while (rooms[c]);
  return c;
};
const board = (r) => Object.values(r.players)
  .map(p => ({ name: p.name, score: p.score, color: p.color, avatar: p.avatar, online: p.online, gain: p.gain || 0, streak: p.streak || 0 }))
  .sort((a, b) => b.score - a.score);

function clear(r) { clearTimeout(r.timer); r.timer = null; }
function later(r, ms, fn) { clear(r); r.timer = setTimeout(fn, ms); }

function calcScore(elapsedMs, streak, qMs, mult) {
  const frac = Math.min(1, Math.max(0, elapsedMs / qMs));
  const speed = Math.round((1000 - 500 * frac) * mult);
  const bonus = streak >= 2 ? Math.min(streak - 1, 5) * 50 : 0;
  return { speed, bonus, total: speed + bonus };
}

function startGame(r) {
  r.ri = 0; r.qi = -1; r.phase = 'intro';
  Object.values(r.players).forEach(p => { p.score = 0; p.streak = 0; p.gain = 0; });
  intro(r);
}
function intro(r) {
  const g = GAMES[r.game], rd = g.rounds[r.ri];
  r.phase = 'intro';
  io.to(r.code).emit('intro', { round: r.ri + 1, rounds: g.rounds.length, title: rd.title, desc: rd.desc, count: rd.questions.length });
  later(r, INTRO * 1000, () => nextQ(r));
}
async function roundEnd(r) {
  r.phase = 'roundEnd';
  Object.values(r.players).forEach(p => p.gain = 0);
  const b = board(r);
  let m = {};
  for (const pick of INTERLUDES) { m = await resolvePreview(pick); if (m.url) break; }
  if (!rooms[r.code] || r.phase !== 'roundEnd') return;
  io.to(r.code).emit('scores', { board: b, title: 'Итоги раунда ' + r.ri, audio: m.url || null, ms: ROUNDEND * 1000 });
  later(r, ROUNDEND * 1000, () => intro(r));
}
async function nextQ(r) {
  const g = GAMES[r.game], rd = g.rounds[r.ri];
  r.qi++;
  if (r.qi >= rd.questions.length) {
    r.ri++; r.qi = -1;
    if (r.ri >= g.rounds.length) return finish(r);
    return roundEnd(r);
  }
  const q = rd.questions[r.qi];
  r.cur = {};
  if (q.s || q.w) {
    r.phase = 'loading'; clear(r);
    if (q.s && !q.f) {
      const must = q.mu || (q.rx ? 'remix' : '');
      const p = await resolvePreview(q.s, must);
      if (!rooms[r.code]) return;
      if (!p.url) { console.log('Нет превью, вопрос пропущен:', q.s); return nextQ(r); }
      r.cur.audio = p;
    }
    if (q.w) {
      const im = await resolveImage(q.w);
      if (!rooms[r.code]) return;
      if (!im.url) { console.log('Нет картинки, вопрос пропущен:', q.w); return nextQ(r); }
      r.cur.image = im.url;
    }
  }
  r.phase = 'question'; r.qStart = Date.now(); r.qMs = (q.tm || QTIME) * 1000;
  Object.values(r.players).forEach(p => { p.answer = null; p.gain = 0; p.speed = 0; p.bonus = 0; });
  io.to(r.code).emit('question', {
    round: r.ri + 1, num: r.qi + 1, total: rd.questions.length,
    text: q.t, options: q.o, time: r.qMs / 1000, now: Date.now(), endsAt: r.qStart + r.qMs,
    audio: r.cur.audio ? r.cur.audio.url : (q.f ? '/music/' + q.f : null), rate: q.rate || 1,
    loop: r.qMs > 25000, hard: !!q.tm, mult: q.mult || 1,
    image: r.cur.image || null, mode: q.m || 'plain', kind: q.s || q.f ? 'music' : 'text'
  });
  later(r, r.qMs, () => reveal(r));
}
function reveal(r) {
  if (r.phase !== 'question') return;
  const q = GAMES[r.game].rounds[r.ri].questions[r.qi];
  r.phase = 'reveal';
  const counts = [0, 0, 0, 0];
  Object.values(r.players).forEach(p => {
    if (p.answer != null) counts[p.answer]++;
    if (p.answer !== q.c) p.streak = 0;
  });
  const b = board(r);
  const a = r.cur && r.cur.audio;
  io.to(r.code).emit('reveal', {
    correct: q.c, counts, board: b, fact: q.i || '',
    ch: q.ch === undefined ? 12 : q.ch, info: a ? { artist: a.artist, track: a.track, cover: a.cover } : null
  });
  Object.values(r.players).forEach(p => {
    if (!p.sid) return;
    io.to(p.sid).emit('result', {
      correct: p.answer === q.c, answered: p.answer != null, gain: p.gain, speed: p.speed, bonus: p.bonus,
      streak: p.streak, score: p.score, rank: b.findIndex(x => x.name === p.name) + 1
    });
  });
  later(r, (a ? 12 : 7) * 1000, () => nextQ(r));
}
function finish(r) {
  r.phase = 'final';
  io.to(r.code).emit('final', { board: board(r) });
}

io.on('connection', (s) => {
  s.on('host:create', ({ game }, cb) => {
    if (!GAMES[game]) return;
    const code = genCode();
    rooms[code] = { code, game, host: s.id, players: {}, phase: 'lobby', ri: 0, qi: -1, qMs: QTIME * 1000 };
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
    else if (r.phase === 'reveal' || r.phase === 'hold') nextQ(r);
    else if (r.phase === 'intro') nextQ(r);
    else if (r.phase === 'roundEnd') intro(r);
  });
  /* Ведущий: пропустить вопрос целиком (очки за него отменяются) */
  s.on('host:skipq', () => {
    const r = rooms[s.data.code];
    if (!r || !s.data.host) return;
    if (r.phase === 'question' || r.phase === 'reveal' || r.phase === 'hold') {
      if (r.phase === 'question') Object.values(r.players).forEach(p => { p.score -= p.gain || 0; p.gain = 0; });
      clear(r);
      io.to(r.code).emit('skipped');
      nextQ(r);
    }
  });
  /* Ведущий: остановить авто-переход и дослушать песню с начала */
  s.on('host:hold', () => {
    const r = rooms[s.data.code];
    if (!r || !s.data.host) return;
    if (r.phase === 'question') reveal(r);
    if (r.phase === 'reveal') { clear(r); r.phase = 'hold'; io.to(r.host).emit('hold'); }
  });

  s.on('player:join', ({ code, name, avatar }, cb) => {
    const r = rooms[code];
    if (!r) return cb({ error: 'Комната не найдена' });
    name = String(name || '').trim().slice(0, 14);
    if (!name) return cb({ error: 'Введите имя' });
    const key = name.toLowerCase();
    let p = r.players[key];
    if (!p) {
      if (r.phase !== 'lobby') return cb({ error: 'Игра уже идёт' });
      if (Object.keys(r.players).length >= 30) return cb({ error: 'Комната заполнена' });
      p = r.players[key] = { name, score: 0, answer: null, gain: 0, streak: 0,
        color: COLORS[Object.keys(r.players).length % COLORS.length],
        avatar: AVATARS.includes(avatar) ? avatar : AVATARS[0] };
    } else if (r.phase === 'lobby' && AVATARS.includes(avatar)) p.avatar = avatar;
    p.sid = s.id; p.online = true;
    s.join(code); s.data.code = code; s.data.pname = key;
    cb({ ok: true, name: p.name, color: p.color, avatar: p.avatar });
    io.to(r.host).emit('lobby', { board: board(r) });
    if (r.phase === 'question') {
      const q = GAMES[r.game].rounds[r.ri].questions[r.qi];
      s.emit('question', { round: r.ri + 1, num: r.qi + 1, options: q.o, time: r.qMs / 1000, now: Date.now(),
        endsAt: r.qStart + r.qMs, rejoin: true, answered: p.answer != null });
    }
  });
  s.on('player:answer', (idx) => {
    const r = rooms[s.data.code];
    if (!r || r.phase !== 'question') return;
    const p = r.players[s.data.pname];
    if (!p || p.answer != null || ![0,1,2,3].includes(idx)) return;
    const elapsed = Date.now() - r.qStart;
    if (elapsed > r.qMs + 700) return;
    const q = GAMES[r.game].rounds[r.ri].questions[r.qi];
    p.answer = idx;
    if (idx === q.c) {
      p.streak = (p.streak || 0) + 1;
      const sc = calcScore(elapsed, p.streak, r.qMs, q.mult || 1);
      p.speed = sc.speed; p.bonus = sc.bonus; p.gain = sc.total;
      p.score += sc.total;
    } else { p.streak = 0; }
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
