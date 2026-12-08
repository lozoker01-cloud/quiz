const D = require('./bunker_data');
const CATS = [['profession','Профессия'],['bio','Биология'],['health','Здоровье'],['hobby','Хобби'],['baggage','Багаж'],['fact','Факт'],['phobia','Фобия'],['ability','Спецкарта']];
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = a => a[Math.floor(Math.random() * a.length)];

module.exports = function (io, h) {
  const { clear, later } = h;
  const alive = r => Object.values(r.players).filter(p => p.alive);

  function pub(r) {
    const b = r.b;
    return {
      phase: b.phase, round: b.round, scenario: b.scenario, places: b.places, now: Date.now(), endsAt: b.endsAt,
      alive: alive(r).length, total: Object.keys(r.players).length, last: b.last || null, note: b.note || '',
      players: Object.values(r.players).map(p => ({
        name: p.name, avatar: p.avatar, color: p.color, alive: p.alive,
        revealed: p.cards.filter(c => c.revealed).map(c => ({ label: c.label, text: c.text })),
        hidden: p.cards.filter(c => !c.revealed).length,
        done: b.phase === 'reveal' ? !!p.doneReveal : (b.phase === 'vote' ? !!p.vote : false)
      })),
      survivors: b.phase === 'final' ? alive(r).map(p => ({ name: p.name, avatar: p.avatar, color: p.color, cards: p.cards.map(c => ({ label: c.label, text: c.text })) })) : null
    };
  }
  function me(r, p) {
    return { alive: p.alive, vote: p.vote || null, canReveal: r.b.phase === 'reveal' && p.alive && !p.doneReveal,
      cards: p.cards.map((c, i) => ({ id: i, label: c.label, text: c.text, revealed: c.revealed })) };
  }
  function push(r) {
    io.to(r.code).emit('b:state', pub(r));
    Object.values(r.players).forEach(p => p.sid && io.to(p.sid).emit('b:me', me(r, p)));
  }
  function sync(r, p, s) { s.emit('b:state', pub(r)); s.emit('b:me', me(r, p)); }

  function start(r) {
    const ps = Object.values(r.players);
    if (ps.length < 3 || ps.length > 15) { io.to(r.host).emit('b:error', 'Для «Бункера» нужно от 3 до 15 игроков'); return false; }
    const pools = {};
    CATS.forEach(([k]) => { if (k !== 'bio') pools[k] = shuffle(D[k]); });
    ps.forEach((p, i) => {
      const male = Math.random() < .5, age = 18 + Math.floor(Math.random() * 60);
      const bio = (male ? 'Мужчина' : 'Женщина') + ', ' + age + ' ' + (age % 10 === 1 && age !== 11 ? 'год' : (age % 10 >= 2 && age % 10 <= 4 && (age < 12 || age > 14) ? 'года' : 'лет'));
      p.cards = CATS.map(([k, label]) => ({ cat: k, label, text: k === 'bio' ? bio : pools[k][i], revealed: false }));
      p.alive = true; p.vote = null; p.doneReveal = false;
    });
    const [dt, dd] = pick(D.disasters), [bn, area, food, feat] = pick(D.bunkers);
    r.b = { phase: 'brief', round: 0, places: Math.ceil(ps.length / 2), endsAt: null, last: null, note: '',
      scenario: { disaster: dt, text: dd, bunker: bn, area, food, features: feat, years: 1 + Math.floor(Math.random() * 3) } };
    r.phase = 'bunker';
    push(r);
    return true;
  }

  function startRound(r) {
    const b = r.b; b.round++; b.last = null; b.note = '';
    alive(r).forEach(p => { p.vote = null; p.doneReveal = false; });
    if (b.round === 1) {
      alive(r).forEach(p => { p.cards[0].revealed = true; p.doneReveal = true; });
      b.note = 'Раунд 1: все открывают профессию';
      return discuss(r);
    }
    if (alive(r).every(p => p.cards.every(c => c.revealed))) { b.note = 'Все карты открыты'; return discuss(r); }
    b.phase = 'reveal'; b.endsAt = Date.now() + 45000;
    alive(r).forEach(p => { if (p.cards.every(c => c.revealed)) p.doneReveal = true; });
    push(r);
    later(r, 45000, () => finishReveal(r));
  }
  function revealOne(p, id) {
    const c = p.cards[id];
    if (!c || c.revealed || id === 0) return false;
    c.revealed = true; p.doneReveal = true; return true;
  }
  function finishReveal(r) {
    if (r.b.phase !== 'reveal') return;
    alive(r).forEach(p => {
      if (!p.doneReveal) { const hid = p.cards.map((c, i) => i).filter(i => !p.cards[i].revealed && i !== 0); if (hid.length) revealOne(p, pick(hid)); p.doneReveal = true; }
    });
    discuss(r);
  }
  function discuss(r) {
    r.b.phase = 'discuss'; r.b.endsAt = Date.now() + 90000;
    push(r);
    later(r, 90000, () => voting(r));
  }
  function voting(r) {
    if (r.b.phase !== 'discuss') return;
    r.b.phase = 'vote'; r.b.endsAt = Date.now() + 45000;
    alive(r).forEach(p => p.vote = null);
    push(r);
    later(r, 45000, () => tally(r));
  }
  function tally(r) {
    if (r.b.phase !== 'vote') return;
    const counts = {};
    alive(r).forEach(p => { if (p.vote) counts[p.vote] = (counts[p.vote] || 0) + 1; });
    let reason = '';
    let names = Object.keys(counts);
    let max = Math.max(0, ...Object.values(counts));
    let top = names.filter(n => counts[n] === max);
    if (!names.length) { top = alive(r).map(p => p.name.toLowerCase()); reason = 'Никто не проголосовал — решил жребий.'; }
    else if (top.length > 1) reason = 'Ничья в голосах — решил жребий.';
    const outKey = pick(top), out = r.players[outKey];
    out.alive = false; out.cards.forEach(c => c.revealed = true);
    r.b.last = { name: out.name, avatar: out.avatar, color: out.color, votes: counts[outKey] || 0, reason, cards: out.cards.map(c => ({ label: c.label, text: c.text })) };
    if (alive(r).length <= r.b.places) { r.b.phase = 'final'; r.b.endsAt = null; clear(r); push(r); return; }
    r.b.phase = 'result'; r.b.endsAt = Date.now() + 15000;
    push(r);
    later(r, 15000, () => startRound(r));
  }
  function next(r) {
    const ph = r.b.phase;
    if (ph === 'brief' || ph === 'result') startRound(r);
    else if (ph === 'reveal') finishReveal(r);
    else if (ph === 'discuss') voting(r);
    else if (ph === 'vote') tally(r);
  }

  function attach(s, rooms) {
    s.on('b:next', () => { const r = rooms[s.data.code]; if (r && r.kind === 'bunker' && s.data.host && r.b) next(r); });
    s.on('b:reveal', id => {
      const r = rooms[s.data.code]; if (!r || r.kind !== 'bunker' || !r.b || r.b.phase !== 'reveal') return;
      const p = r.players[s.data.pname]; if (!p || !p.alive || p.doneReveal) return;
      if (revealOne(p, +id)) {
        push(r);
        if (alive(r).every(x => x.doneReveal)) later(r, 1200, () => finishReveal(r));
      }
    });
    s.on('b:vote', name => {
      const r = rooms[s.data.code]; if (!r || r.kind !== 'bunker' || !r.b || r.b.phase !== 'vote') return;
      const p = r.players[s.data.pname]; if (!p || !p.alive) return;
      const key = String(name).toLowerCase(), t = r.players[key];
      if (!t || !t.alive || key === s.data.pname) return;
      p.vote = key; push(r);
      if (alive(r).every(x => x.vote)) later(r, 1500, () => tally(r));
    });
  }
  return { start, attach, sync };
};
