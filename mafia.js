
module.exports = function (io, h) {
  const { clear, later } = h;
  const ROLES = {
    civ: { n: 'Мирный житель', e: '🧑‍🌾', team: 'city', d: 'Днём ищите мафию и голосуйте. Ночью вы спите.' },
    maf: { n: 'Мафия', e: '🔫', team: 'mafia', d: 'Ночью вместе с командой выбираете жертву. Днём изображайте мирного жителя.' },
    don: { n: 'Дон мафии', e: '🎩', team: 'mafia', d: 'Глава мафии. После выстрела ищете Комиссара. Для проверки Комиссара вы выглядите как мирный.' },
    sher: { n: 'Комиссар', e: '🕵️', team: 'city', d: 'Каждую ночь проверяете одного игрока: мафия он или нет.' },
    doc: { n: 'Доктор', e: '💉', team: 'city', d: 'Каждую ночь лечите одного игрока. Одного и того же два раза подряд нельзя, себя — один раз за игру.' },
    lover: { n: 'Любовница', e: '💋', team: 'city', d: 'Каждую ночь отвлекаете одного игрока: в эту ночь он ничего не может делать. Одного и того же два раза подряд нельзя.' },
    man: { n: 'Маньяк', e: '🔪', team: 'man', d: 'Играете сам за себя и каждую ночь убиваете одного. Победа — остаться последним.' }
  };
  const ST = {
    lover: { roles: ['lover'], name: 'Просыпается Любовница', prompt: 'Кого отвлечь этой ночью?' },
    maf: { roles: ['maf', 'don'], name: 'Просыпается Мафия', prompt: 'Выберите жертву' },
    don: { roles: ['don'], name: 'Просыпается Дон мафии', prompt: 'Кто из них Комиссар? Проверьте игрока' },
    sher: { roles: ['sher'], name: 'Просыпается Комиссар', prompt: 'Кого проверить?' },
    doc: { roles: ['doc'], name: 'Просыпается Доктор', prompt: 'Кого лечить?' },
    man: { roles: ['man'], name: 'Просыпается Маньяк', prompt: 'Кого убить?' }
  };
  const ORDER = ['lover', 'maf', 'don', 'sher', 'doc', 'man'];
  const BASE = { intro: true, reveal: true, tts: true, dayT: 90, voteT: 40, nightT: 25 };
  const key = n => String(n || '').trim().toLowerCase();
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const num = (v, lo, hi, d) => { v = Math.round(+v); return isFinite(v) ? Math.max(lo, Math.min(hi, v)) : d; };

  function autoRoles(n) {
    return { mafia: n <= 5 ? 1 : n <= 8 ? 2 : n <= 12 ? 3 : n <= 16 ? 4 : 5, don: n >= 9, sher: n >= 5, doc: n >= 6, lover: n >= 10, man: n >= 12 };
  }
  function validate(c, n) {
    const civ = n - c.mafia - (c.sher ? 1 : 0) - (c.doc ? 1 : 0) - (c.lover ? 1 : 0) - (c.man ? 1 : 0);
    if (n < 4) return { ok: false, civ, msg: 'Нужно минимум 4 игрока' };
    if (c.mafia < 1) return { ok: false, civ, msg: 'Нужна хотя бы одна мафия' };
    if (c.mafia * 2 >= n) return { ok: false, civ, msg: 'Мафии слишком много — она должна быть в меньшинстве' };
    if (civ < 0) return { ok: false, civ, msg: 'Ролей больше, чем игроков — уберите лишние' };
    return { ok: true, civ, msg: '' };
  }
  function getCfg(r) {
    const n = Math.max(4, Object.keys(r.players).length);
    if (!r.cfg) r.cfg = Object.assign({ auto: true }, BASE, autoRoles(n));
    else if (r.cfg.auto) Object.assign(r.cfg, autoRoles(n));
    return r.cfg;
  }
  function comp(c, civ) {
    const out = [];
    const add = (k, cnt) => cnt > 0 && out.push({ e: ROLES[k].e, n: ROLES[k].n, c: cnt });
    add('maf', c.mafia - (c.don ? 1 : 0)); add('don', c.don ? 1 : 0); add('sher', c.sher ? 1 : 0); add('doc', c.doc ? 1 : 0);
    add('lover', c.lover ? 1 : 0); add('man', c.man ? 1 : 0); add('civ', Math.max(0, civ));
    return out;
  }
  function report(r) {
    const cfg = getCfg(r), n = Object.keys(r.players).length, v = validate(cfg, n);
    return { cfg, n, civ: v.civ, ok: v.ok, msg: v.msg, comp: comp(cfg, v.civ) };
  }

  const aliveKeys = m => Object.keys(m.alive).filter(k => m.alive[k]);
  const actorsOf = (m, st) => aliveKeys(m).filter(k => ST[st].roles.includes(m.roles[k]));
  const info = (r, k) => { const p = r.players[k]; return { name: p.name, avatar: p.avatar, color: p.color, role: r.cfg.reveal ? r.m.roles[k] : null }; };

  function pub(r) {
    const m = r.m, fin = m.phase === 'final';
    return {
      now: Date.now(), endsAt: m.endsAt || 0, phase: m.phase, night: m.night, intro: m.intro, stage: m.stage,
      stageName: m.stage && ST[m.stage] ? ST[m.stage].name : '', tts: r.cfg.tts, comp: m.comp,
      players: Object.entries(r.players).map(([k, p]) => ({ name: p.name, avatar: p.avatar, color: p.color, alive: !!m.alive[k], online: !!p.online,
        role: (!m.alive[k] && r.cfg.reveal) || fin ? m.roles[k] : null,
        ready: !!m.ready[k], voted: m.phase === 'vote' && m.votes[k] != null })),
      last: m.last, tally: m.phase === 'vresult' || fin ? m.tally : null, cand: m.cand ? m.cand.map(k => r.players[k].name) : null,
      revote: m.revote, won: m.won, rolesInfo: ROLES
    };
  }
  function targetsFor(r, k, st) {
    const m = r.m;
    return aliveKeys(m).filter(t => {
      if (st === 'lover') return t !== k && t !== m.lastBlock;
      if (st === 'maf') return ROLES[m.roles[t]].team !== 'mafia';
      if (st === 'doc') return t !== m.lastHeal && (t !== k || !m.selfHeal);
      return t !== k;
    }).map(t => r.players[t].name);
  }
  function me(r, k) {
    const m = r.m, p = r.players[k], role = m.roles[k], R = ROLES[role], alive = !!m.alive[k];
    const o = { role, roleName: R.n, emoji: R.e, desc: R.d, team: R.team, alive, phase: m.phase, night: m.night, notes: m.notes[k] || [], ready: !!m.ready[k], tts: false };
    if (R.team === 'mafia') o.mates = Object.keys(m.roles).filter(x => x !== k && ROLES[m.roles[x]].team === 'mafia').map(x => ({ name: r.players[x].name, role: m.roles[x], alive: !!m.alive[x] }));
    if (m.phase === 'night' && alive && m.stage && !m.intro && ST[m.stage].roles.includes(role)) {
      o.act = { stage: m.stage, prompt: ST[m.stage].prompt, targets: targetsFor(r, k, m.stage), sel: m.pend[k] ? r.players[m.pend[k]].name : null, done: !!m.done[k] };
      if (m.stage === 'maf') o.act.picks = actorsOf(m, 'maf').filter(x => m.pend[x]).map(x => ({ by: r.players[x].name, to: r.players[m.pend[x]].name }));
    }
    if (m.phase === 'vote' && alive) {
      const c = (m.cand || aliveKeys(m)).filter(t => t !== k);
      o.vote = { targets: c.map(t => r.players[t].name), sel: m.votes[k] == null ? null : (m.votes[k] === '-' ? '-' : r.players[m.votes[k]].name) };
    }
    if (!alive || m.phase === 'final') o.all = Object.keys(m.roles).map(x => ({ name: r.players[x].name, emoji: ROLES[m.roles[x]].e, role: ROLES[m.roles[x]].n, alive: !!m.alive[x] }));
    return o;
  }
  function push(r) {
    io.to(r.code).emit('m:state', pub(r));
    Object.entries(r.players).forEach(([k, p]) => p.sid && io.to(p.sid).emit('m:me', me(r, k)));
  }
  function sync(r, p, s) { const k = key(p.name); s.emit('m:state', pub(r)); s.emit('m:me', me(r, k)); }

  function start(r) {
    const keys = Object.keys(r.players), n = keys.length, cfg = getCfg(r), v = validate(cfg, n);
    if (!v.ok) { io.to(r.host).emit('m:error', v.msg); return false; }
    cfg.auto = false;
    const pool = [];
    for (let i = 0; i < cfg.mafia - (cfg.don ? 1 : 0); i++) pool.push('maf');
    if (cfg.don) pool.push('don');
    ['sher', 'doc', 'lover', 'man'].forEach(x => cfg[x] && pool.push(x));
    while (pool.length < n) pool.push('civ');
    const sh = shuffle(pool), roles = {}, alive = {};
    keys.forEach((k, i) => { roles[k] = sh[i]; alive[k] = true; });
    r.m = { phase: 'roles', night: 0, roles, alive, ready: {}, notes: {}, pend: {}, done: {}, acts: {}, votes: {}, stages: [], si: 0, stage: null,
      lastHeal: null, lastBlock: null, selfHeal: false, intro: false, last: null, won: null, tally: null, revote: false, cand: null, endsAt: 0, comp: comp(cfg, v.civ) };
    r.phase = 'mafia';
    r.m.endsAt = Date.now() + 90000;
    push(r);
    later(r, 90000, () => beginNight(r));
    return true;
  }

  function beginNight(r) {
    const m = r.m; if (m.phase === 'final') return;
    if (m.night === 0 && !r.cfg.intro) m.night = 1;
    m.intro = m.night === 0;
    m.phase = 'night';
    m.acts = { block: null, mafia: null, heal: null, kill: null };
    m.stages = m.intro ? ['maf'] : ORDER.filter(st => st === 'maf' || Object.values(m.roles).some(x => ST[st].roles.includes(x)));
    m.si = 0;
    runStage(r);
  }
  function runStage(r) {
    const m = r.m;
    if (m.si >= m.stages.length) return morning(r);
    const st = m.stages[m.si];
    m.stage = st; m.pend = {}; m.done = {}; m.stageDone = false;
    m.actors = actorsOf(m, st);
    const ms = m.intro ? 12000 : m.actors.length ? r.cfg.nightT * 1000 : 4000 + Math.floor(Math.random() * 4000);
    m.endsAt = Date.now() + ms;
    push(r);
    later(r, ms, () => endStage(r));
  }
  function endStage(r) {
    const m = r.m, st = m.stage;
    if (!m.intro) commit(r, st);
    m.si++;
    runStage(r);
  }
  function commit(r, st) {
    const m = r.m, blocked = m.acts.block;
    const first = x => actorsOf(m, x)[0];
    if (st === 'lover') { const a = first('lover'); m.acts.block = a && m.pend[a] || null; }
    else if (st === 'maf') {
      const cnt = {};
      actorsOf(m, 'maf').forEach(k => { if (k === blocked || !m.pend[k]) return; cnt[m.pend[k]] = (cnt[m.pend[k]] || 0) + 1; });
      const top = Math.max(0, ...Object.values(cnt)), tied = Object.keys(cnt).filter(t => cnt[t] === top);
      if (tied.length === 1) m.acts.mafia = tied[0];
      else if (tied.length > 1) { const d = actorsOf(m, 'maf').find(k => m.roles[k] === 'don' && k !== blocked && tied.includes(m.pend[k])); m.acts.mafia = d ? m.pend[d] : null; }
    } else if (st === 'doc') {
      const a = first('doc'); if (a && a !== blocked && m.pend[a]) { m.acts.heal = m.pend[a]; if (m.pend[a] === a) m.selfHeal = true; }
    } else if (st === 'man') { const a = first('man'); if (a && a !== blocked && m.pend[a]) m.acts.kill = m.pend[a]; }
  }
  function winner(r) {
    const m = r.m; let M = 0, X = 0, C = 0;
    aliveKeys(m).forEach(k => { const t = ROLES[m.roles[k]].team; if (t === 'mafia') M++; else if (t === 'man') X++; else C++; });
    if (M === 0 && X === 0) return 'city';
    if (M === 0 && X > 0 && C <= 1) return 'man';
    if (X === 0 && M > 0 && M >= C) return 'mafia';
    if (M > 0 && X > 0 && C === 0) return M > X ? 'mafia' : X > M ? 'man' : 'draw';
    return null;
  }
  function finish(r, w) {
    const m = r.m; m.phase = 'final'; m.won = w; m.endsAt = 0; m.stage = null; clear(r);
    push(r);
  }
  function morning(r) {
    const m = r.m, deaths = [];
    if (!m.intro) [m.acts.mafia, m.acts.kill].forEach(t => { if (t && t !== m.acts.heal && m.alive[t] && !deaths.includes(t)) deaths.push(t); });
    m.lastHeal = m.acts.heal; m.lastBlock = m.acts.block;
    deaths.forEach(k => { m.alive[k] = false; });
    m.last = { type: 'night', night: m.night, intro: m.intro, dead: deaths.map(k => info(r, k)) };
    m.stage = null;
    const w = winner(r);
    if (w) return finish(r, w);
    m.phase = 'morning'; m.endsAt = Date.now() + 9000;
    push(r);
    later(r, 9000, () => startDay(r));
  }
  function startDay(r) {
    const m = r.m; m.phase = 'day'; m.revote = false; m.cand = null;
    const ms = r.cfg.dayT * 1000; m.endsAt = Date.now() + ms;
    push(r);
    later(r, ms, () => startVote(r, null));
  }
  function startVote(r, cand) {
    const m = r.m; m.phase = 'vote'; m.votes = {}; m.cand = cand;
    const ms = r.cfg.voteT * 1000; m.endsAt = Date.now() + ms;
    push(r);
    later(r, ms, () => tally(r));
  }
  function tally(r) {
    const m = r.m; if (m.phase !== 'vote') return;
    const cnt = {};
    Object.entries(m.votes).forEach(([k, t]) => { if (t !== '-' && m.alive[k]) cnt[t] = (cnt[t] || 0) + 1; });
    const list = Object.keys(cnt).sort((a, b) => cnt[b] - cnt[a]);
    m.tally = list.map(t => ({ name: r.players[t].name, n: cnt[t] }));
    const top = list.length ? cnt[list[0]] : 0, tied = list.filter(t => cnt[t] === top);
    if (tied.length > 1 && !m.revote) { m.revote = true; return startVote(r, tied); }
    let dead = [];
    if (tied.length === 1) { dead = [tied[0]]; m.alive[tied[0]] = false; }
    m.last = { type: 'vote', dead: dead.map(k => info(r, k)), none: !dead.length, tie: tied.length > 1 };
    m.revote = false; m.cand = null;
    const w = winner(r);
    if (w) { push(r); return finish(r, w); }
    m.phase = 'vresult'; m.endsAt = Date.now() + 9000;
    push(r);
    later(r, 9000, () => { m.night++; beginNight(r); });
  }
  function allDone(r) {
    const m = r.m;
    return m.actors.length && m.actors.every(k => !r.players[k].online || (m.stage === 'sher' || m.stage === 'don' ? m.done[k] : m.pend[k]));
  }

  function attach(s, rooms) {
    const mine = () => { const r = rooms[s.data.code]; return r && r.kind === 'mafia' ? r : null; };
    const hostR = () => { const r = mine(); return r && s.data.host ? r : null; };
    s.on('m:get', () => { const r = hostR(); if (r && r.phase === 'lobby') s.emit('m:cfg', report(r)); });
    s.on('m:set', patch => {
      const r = hostR(); if (!r || r.phase !== 'lobby' || !patch) return;
      const c = getCfg(r);
      ['don', 'sher', 'doc', 'lover', 'man'].forEach(x => { if (x in patch) { c[x] = !!patch[x]; c.auto = false; } });
      if ('mafia' in patch) { c.mafia = num(patch.mafia, 1, 6, c.mafia); c.auto = false; }
      ['intro', 'reveal', 'tts'].forEach(x => { if (x in patch) c[x] = !!patch[x]; });
      if ('dayT' in patch) c.dayT = num(patch.dayT, 20, 300, 90);
      if ('voteT' in patch) c.voteT = num(patch.voteT, 15, 120, 40);
      if ('nightT' in patch) c.nightT = num(patch.nightT, 10, 60, 25);
      if (patch.auto) c.auto = true;
      s.emit('m:cfg', report(r));
    });
    s.on('m:next', () => {
      const r = hostR(); if (!r || !r.m) return; const m = r.m;
      if (m.phase === 'roles') beginNight(r);
      else if (m.phase === 'night') endStage(r);
      else if (m.phase === 'morning') startDay(r);
      else if (m.phase === 'day') startVote(r, null);
      else if (m.phase === 'vote') tally(r);
      else if (m.phase === 'vresult') { m.night++; beginNight(r); }
    });
    s.on('m:end', () => { const r = hostR(); if (r && r.m && r.m.phase !== 'final') finish(r, 'ended'); });
    s.on('m:ready', () => {
      const r = mine(); if (!r || !r.m || r.m.phase !== 'roles') return;
      const k = s.data.pname; if (!r.players[k]) return;
      r.m.ready[k] = true; push(r);
      if (Object.entries(r.players).every(([x, p]) => !p.online || r.m.ready[x])) later(r, 1500, () => beginNight(r));
    });
    s.on('m:act', name => {
      const r = mine(); if (!r || !r.m || r.m.phase !== 'night' || r.m.intro) return;
      const m = r.m, k = s.data.pname, st = m.stage;
      if (!r.players[k] || !m.alive[k] || !ST[st].roles.includes(m.roles[k])) return;
      const t = key(name);
      if (!r.players[t] || !targetsFor(r, k, st).some(x => key(x) === t)) return;
      if (st === 'sher' || st === 'don') {
        if (m.done[k]) return;
        m.done[k] = true; m.pend[k] = t;
        let text;
        if (m.acts.block === k) text = 'Вас отвлекла Любовница — проверка этой ночью не удалась.';
        else if (st === 'sher') text = r.players[t].name + ' — ' + (m.roles[t] === 'maf' ? 'МАФИЯ 🔫' : 'не мафия ✅');
        else text = r.players[t].name + ' — ' + (m.roles[t] === 'sher' ? 'КОМИССАР 🕵️' : 'не Комиссар');
        (m.notes[k] = m.notes[k] || []).push({ night: m.night, text });
      } else m.pend[k] = t;
      push(r);
      if (!m.stageDone && allDone(r)) { m.stageDone = true; later(r, 2500, () => endStage(r)); }
    });
    s.on('m:vote', name => {
      const r = mine(); if (!r || !r.m || r.m.phase !== 'vote') return;
      const m = r.m, k = s.data.pname;
      if (!r.players[k] || !m.alive[k]) return;
      let v = '-';
      if (name) {
        const t = key(name);
        if (!r.players[t] || !m.alive[t] || t === k || (m.cand && !m.cand.includes(t))) return;
        v = t;
      }
      m.votes[k] = v; push(r);
      if (aliveKeys(m).every(x => !r.players[x].online || m.votes[x] != null)) later(r, 1500, () => tally(r));
    });
  }
  return { start, attach, sync };
};
