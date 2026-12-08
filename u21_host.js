
/* games21 */
(function () {
  const st = document.createElement('style');
  st.textContent = `
  .gx-cfg{margin:12px 0;padding:14px 16px;border-radius:18px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.16);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);text-align:left}
  .gx-cfg h3{margin:0 0 10px;font-size:clamp(16px,1.6vw,22px)}
  .gx-row{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:8px 0}
  .gx-row>span{opacity:.8;min-width:120px}
  .gx-tg,.gx-btn{font:inherit;color:#fff;padding:7px 13px;border-radius:12px;cursor:pointer;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.08);transition:all .2s}
  .gx-tg:hover,.gx-btn:hover{background:rgba(255,255,255,.18)}
  .gx-tg.on{background:linear-gradient(135deg,rgba(255,196,60,.45),rgba(184,102,255,.45));border-color:rgba(255,255,255,.5)}
  .gx-cfg select{font:inherit;color:#fff;background:rgba(20,10,50,.8);border:1px solid rgba(255,255,255,.25);border-radius:10px;padding:6px 10px}
  .gx-chip{display:inline-block;padding:5px 11px;margin:3px;border-radius:12px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.18)}
  .gx-stage{min-height:100vh;box-sizing:border-box;padding:3vh 4vw 12vh;display:flex;flex-direction:column;align-items:center;gap:14px;text-align:center}
  .gx-stage h1{margin:0;font-size:clamp(30px,4.4vw,64px)}
  .gx-night{background:radial-gradient(ellipse at 50% 20%,rgba(10,16,48,.88),rgba(0,0,8,.97));position:fixed;inset:0;z-index:1;pointer-events:none}
  .gx-grid{display:flex;flex-wrap:wrap;gap:12px;justify-content:center;max-width:1200px}
  .gx-pc{display:flex;align-items:center;gap:10px;padding:10px 16px;border-radius:16px;background:rgba(255,255,255,.09);border:1px solid rgba(255,255,255,.16);font-size:clamp(16px,1.7vw,24px)}
  .gx-pc.dead{opacity:.45;filter:grayscale(1);text-decoration:line-through}
  .gx-pc small{opacity:.8;font-size:.7em}
  .gx-pc .ok{color:#06d6a0}
  .gx-big{font-size:clamp(20px,2.6vw,38px);line-height:1.35;max-width:1000px}
  .gx-sit{font-size:clamp(22px,2.9vw,42px);line-height:1.35;max-width:1100px;padding:20px 28px;border-radius:22px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.18)}
  .gx-log{width:min(900px,94vw);display:flex;flex-direction:column;gap:6px;text-align:left}
  .gx-lg{display:flex;gap:10px;align-items:center;padding:8px 14px;border-radius:12px;background:rgba(255,255,255,.07);font-size:clamp(14px,1.6vw,22px)}
  .gx-lg b{margin-left:auto;padding:3px 12px;border-radius:10px;white-space:nowrap}
  .gx-lg b.yes,.gx-lg b.right{background:rgba(6,214,160,.35)}.gx-lg b.no,.gx-lg b.wrong{background:rgba(255,77,109,.35)}.gx-lg b.any,.gx-lg b.bad,.gx-lg b.close{background:rgba(255,183,3,.35)}
  .gx-word{display:flex;gap:6px;flex-wrap:wrap;justify-content:center}
  .gx-word i{display:inline-block;width:clamp(20px,3vw,44px);height:clamp(28px,4vw,56px);border-bottom:4px solid rgba(255,255,255,.7);margin:0 3px}
  .gx-word s{display:inline-block;width:26px}
  .gx-tl{font-size:clamp(40px,7vw,110px);font-weight:800;font-variant-numeric:tabular-nums}
  `;
  document.head.appendChild(st);
})();

const gx = { kind: null, cfg: null, spoken: '' };
function gxSpeak(key, text) {
  if (gx.spoken === key) return; gx.spoken = key;
  try { if (!window.speechSynthesis || !text) return; const u = new SpeechSynthesisUtterance(text); u.lang = 'ru-RU'; u.rate = 0.95; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (e) {}
}
const gxTg = (k, label, on) => '<button class="gx-tg ' + (on ? 'on' : '') + '" data-k="' + k + '">' + label + '</button>';
const gxSel = (k, opts, val) => '<select data-s="' + k + '">' + opts.map(o => '<option value="' + o[0] + '"' + (String(o[0]) === String(val) ? ' selected' : '') + '>' + o[1] + '</option>').join('') + '</select>';
const gxBar = html => '<div class="hostbar"><span class="hb-label">🎤 Ведущий</span>' + html + '</div>';
const gxBtn = (id, label, main) => '<button class="hb ' + (main ? 'main' : '') + '" id="' + id + '">' + label + '</button>';
const gxOn = (id, ev, arg) => { const e = document.getElementById(id); if (e) e.onclick = () => (arg === undefined ? socket.emit(ev) : socket.emit(ev, arg)); };
const GX_EV = { mafia: 'm:set', croc: 'c:set', danetki: 'd:set' };

function lobbyExtras(kind) {
  if (!GX_EV[kind]) return;
  gx.kind = kind; gx.cfg = null;
  const box = document.getElementById('gcfg'); if (!box) return;
  box.onclick = e => {
    const b = e.target.closest('[data-k],[data-a]'); if (!b || !gx.cfg) return;
    const c = gx.cfg.cfg || gx.cfg;
    if (b.dataset.a === 'auto') return socket.emit('m:set', { auto: true });
    if (b.dataset.a === 'mm') return socket.emit('m:set', { mafia: c.mafia - 1 });
    if (b.dataset.a === 'mp') return socket.emit('m:set', { mafia: c.mafia + 1 });
    if (b.dataset.v !== undefined) return socket.emit(GX_EV[kind], { [b.dataset.k]: b.dataset.v });
    socket.emit(GX_EV[kind], { [b.dataset.k]: !c[b.dataset.k] });
  };
  box.onchange = e => {
    const s = e.target.closest('[data-s]'); if (!s) return;
    const v = isNaN(+s.value) ? s.value : +s.value;
    socket.emit(GX_EV[kind], { [s.dataset.s]: v });
  };
  socket.emit({ mafia: 'm:get', croc: 'c:get', danetki: 'd:get' }[kind]);
}
socket.on('lobby', () => { if (gx.kind === 'mafia' && document.getElementById('gcfg')) socket.emit('m:get'); });
['m:error', 'c:error', 'd:error'].forEach(ev => socket.on(ev, m => { const e = document.getElementById('lerr'); if (e) e.textContent = m; }));

socket.on('m:cfg', rep => {
  gx.cfg = rep; const box = document.getElementById('gcfg'); if (!box) return; const c = rep.cfg;
  box.innerHTML = '<div class="gx-cfg"><h3>🕵️ Настройка Мафии · игроков: ' + rep.n + '</h3>' +
    '<div>' + rep.comp.map(x => '<span class="gx-chip">' + x.e + ' ' + esc(x.n) + ' × ' + x.c + '</span>').join('') + '</div>' +
    (rep.ok ? '' : '<div class="err">' + esc(rep.msg) + '</div>') +
    '<div class="gx-row"><span>Мафия (с доном)</span><button class="gx-btn" data-a="mm">−</button><b>' + c.mafia + '</b><button class="gx-btn" data-a="mp">+</button><button class="gx-btn" data-a="auto">⚖️ Авто-расклад</button></div>' +
    '<div class="gx-row"><span>Роли</span>' + gxTg('don', '🎩 Дон', c.don) + gxTg('sher', '🕵️ Комиссар', c.sher) + gxTg('doc', '💉 Доктор', c.doc) + gxTg('lover', '💋 Любовница', c.lover) + gxTg('man', '🔪 Маньяк', c.man) + '</div>' +
    '<div class="gx-row"><span>Правила</span>' + gxTg('intro', '🌑 Ночь знакомства', c.intro) + gxTg('reveal', '👁 Показывать роль выбывшего', c.reveal) + gxTg('tts', '🔊 Озвучка ведущего', c.tts) + '</div>' +
    '<div class="gx-row"><span>Время</span>обсуждение ' + gxSel('dayT', [[45, '45 с'], [60, '1 мин'], [90, '1,5 мин'], [120, '2 мин'], [180, '3 мин']], c.dayT) +
    ' голосование ' + gxSel('voteT', [[20, '20 с'], [30, '30 с'], [40, '40 с'], [60, '1 мин']], c.voteT) +
    ' ночь ' + gxSel('nightT', [[15, '15 с'], [25, '25 с'], [35, '35 с']], c.nightT) + '</div></div>';
});
socket.on('c:cfg', c => {
  gx.cfg = c; const box = document.getElementById('gcfg'); if (!box) return;
  box.innerHTML = '<div class="gx-cfg"><h3>🐊 Настройка Крокодила</h3>' +
    '<div class="gx-row"><span>Время на показ</span>' + gxSel('time', [[30, '30 с'], [45, '45 с'], [60, '60 с'], [90, '90 с'], [120, '2 мин']], c.time) + '</div>' +
    '<div class="gx-row"><span>Сложность слов</span>' + gxSel('diff', [['mix', 'Микс'], ['easy', 'Лёгкие'], ['medium', 'Средние'], ['hard', 'Сложные']], c.diff) + '</div>' +
    '<div class="gx-row"><span>Игра до</span><button class="gx-tg ' + (c.endBy === 'score' ? 'on' : '') + '" data-k="endBy" data-v="score">очков</button><button class="gx-tg ' + (c.endBy === 'turns' ? 'on' : '') + '" data-k="endBy" data-v="turns">кругов</button>' +
    (c.endBy === 'score' ? gxSel('endVal', [[5, '5'], [10, '10'], [15, '15'], [20, '20']], c.endVal) : gxSel('endVal', [[1, '1 круг'], [2, '2 круга'], [3, '3 круга'], [5, '5 кругов']], c.endVal)) + '</div>' +
    '<div class="gx-row"><span>Пропусков слова</span>' + gxSel('skips', [[0, 'нет'], [1, '1'], [2, '2'], [3, '3']], c.skips) + gxTg('len', '🔤 Показывать число букв', c.len) + gxTg('chain', '➡️ Угадавший показывает следующим', c.chain) + '</div></div>';
});
socket.on('d:cfg', c => {
  gx.cfg = c; const box = document.getElementById('gcfg'); if (!box) return;
  box.innerHTML = '<div class="gx-cfg"><h3>🔍 Настройка Данеток · в базе ' + c.total + ' ситуаций</h3>' +
    '<div class="gx-row"><span>Сложность</span>' + gxSel('diff', [[0, 'Любая'], [1, 'Лёгкие'], [2, 'Средние'], [3, 'Сложные']], c.diff) + '</div>' +
    '<div class="gx-row"><span>Ситуаций за игру</span>' + gxSel('rounds', [[3, '3'], [5, '5'], [8, '8'], [10, '10'], [0, 'пока не закончим']], c.rounds) + '</div>' +
    '<div class="gx-row"><span>Лимит на ситуацию</span>' + gxSel('limit', [[0, 'без лимита'], [5, '5 мин'], [10, '10 мин'], [15, '15 мин']], c.limit) + '</div>' +
    '<p class="sub">Ведущий (знает ответ) назначается по очереди из игроков. Он видит решение на своём телефоне и отвечает на вопросы.</p></div>';
});

/* ---------- МАФИЯ ---------- */
let mfS = null;
const MF_PH = { roles: 'Раздача ролей', night: 'Ночь', morning: 'Утро', day: 'Обсуждение', vote: 'Голосование', vresult: 'Итог голосования', final: 'Финал' };
function mfPlayers(st, showRole) {
  return '<div class="gx-grid">' + st.players.map(p => '<div class="gx-pc ' + (p.alive ? '' : 'dead') + '">' + av(p) + '<span>' + esc(p.name) + (p.role && showRole !== false ? '<br><small>' + st.rolesInfo[p.role].e + ' ' + esc(st.rolesInfo[p.role].n) + '</small>' : '') + '</span>' +
    (st.phase === 'roles' && p.ready ? '<span class="ok">✓</span>' : '') + (st.phase === 'vote' && p.voted ? '<span class="ok">🗳</span>' : '') + '</div>').join('') + '</div>';
}
function mfDead(st) {
  const l = st.last; if (!l) return '';
  if (!l.dead.length) return l.type === 'night' ? (l.intro ? 'Ночь знакомства прошла спокойно' : 'Этой ночью никто не погиб') : (l.tie ? 'Голоса разделились — никого не казнили' : 'Город никого не казнил');
  return l.dead.map(d => d.avatar + ' ' + esc(d.name) + (d.role ? ' — ' + st.rolesInfo[d.role].e + ' ' + esc(st.rolesInfo[d.role].n) : '')).join('<br>');
}
function mfRender() {
  const st = mfS; if (!st) return;
  mode = 'mafia'; stopAudio(); document.body.classList.remove('ny');
  const alive = st.players.filter(p => p.alive).length;
  let body = '', bar = '', say = '', sk = st.phase + ':' + st.night + ':' + (st.stage || '') + ':' + (st.last ? st.last.dead.length : '') + (st.revote ? 'r' : '');
  const timer = st.endsAt ? '<span class="cd" id="btimer">0:00</span>' : '';
  const head = '<div class="bk-bar"><span class="pill">' + MF_PH[st.phase] + (st.night && st.phase !== 'final' ? ' · ночь ' + st.night : '') + '</span><span class="pill gold">В игре: ' + alive + '</span>' + timer + '</div>';
  if (st.phase === 'roles') {
    body = '<h1>🕵️ Мафия</h1><p class="gx-big">Роли розданы. Откройте телефон и тихо посмотрите свою роль — потом нажмите «Я запомнил».</p><div>' + st.comp.map(x => '<span class="gx-chip">' + x.e + ' ' + esc(x.n) + ' × ' + x.c + '</span>').join('') + '</div>' + mfPlayers(st, false);
    bar = gxBar(gxBtn('mnext', '▶ Начать ночь', true)); say = 'Роли розданы. Посмотрите свои роли и никому не показывайте.';
  } else if (st.phase === 'night') {
    body = '<h1>🌙 ' + (st.intro ? 'Ночь знакомства' : 'Город засыпает') + '</h1><p class="gx-big">' + esc(st.intro ? 'Просыпается мафия: знакомьтесь молча, взглядом' : st.stageName) + '</p><p class="sub">Остальные — глаза закрыты, телефоны не светим.</p>' + mfPlayers(st, false);
    bar = gxBar(gxBtn('mnext', '⏭ Дальше', false));
    say = (gx.nightSaid !== st.night ? 'Наступает ночь. Город засыпает. ' : '') + (st.intro ? 'Просыпается мафия. Знакомьтесь.' : st.stageName ? st.stageName + '.' : ''); gx.nightSaid = st.night;
    sk = st.phase + st.night + st.stage;
  } else if (st.phase === 'morning') {
    body = '<h1>☀️ Город просыпается</h1><div class="xbox big">' + mfDead(st) + '</div>' + (st.last && st.last.dead.length && st.last.type === 'night' ? '<p class="sub">Убитому даётся последнее слово — до одной минуты.</p>' : '') + mfPlayers(st);
    bar = gxBar(gxBtn('mnext', '▶ К обсуждению', true));
    say = 'Город просыпается. ' + (st.last && st.last.dead.length ? 'Этой ночью погиб ' + st.last.dead.map(d => d.name).join(' и ') : (st.last && st.last.intro ? 'Ночь знакомства прошла спокойно.' : 'Этой ночью никто не погиб.'));
  } else if (st.phase === 'day') {
    body = '<h1>🗣 Обсуждение</h1><p class="gx-big">Говорите по очереди. Кто из вас мафия?</p>' + mfPlayers(st);
    bar = gxBar(gxBtn('mnext', '▶ К голосованию', true)); say = 'Начинается обсуждение.';
  } else if (st.phase === 'vote') {
    body = '<h1>🗳 Голосование</h1><p class="gx-big">' + (st.revote && st.cand ? 'Переголосование между: ' + st.cand.map(esc).join(', ') : 'Выберите на телефоне, кого казнить') + '</p>' + mfPlayers(st);
    bar = gxBar(gxBtn('mnext', '▶ Подвести итог', true)); say = st.revote ? 'Ничья. Переголосование.' : 'Время голосовать.';
  } else if (st.phase === 'vresult') {
    body = '<h1>⚖️ Итог голосования</h1><div class="gx-grid">' + (st.tally || []).map(t => '<div class="gx-pc">' + esc(t.name) + ' — ' + t.n + '</div>').join('') + '</div><div class="xbox big">' + mfDead(st) + '</div>' + mfPlayers(st);
    bar = gxBar(gxBtn('mnext', '▶ Наступает ночь', true)); say = st.last && st.last.dead.length ? 'Город казнил игрока ' + st.last.dead[0].name + '.' : 'Город никого не казнил.';
  } else if (st.phase === 'final') {
    const W = { city: '🏙 Победили мирные жители!', mafia: '🔫 Победила мафия!', man: '🔪 Победил маньяк!', draw: '🤝 Ничья', ended: 'Игра завершена ведущим' };
    body = '<h1>' + W[st.won] + '</h1>' + mfPlayers(st) + '<button class="btn" onclick="location.reload()">Сыграть ещё</button>';
    say = W[st.won].replace(/[^\wа-яА-Я! ]/g, '');
  }
  render('<div class="gx-stage ' + (st.phase === 'night' ? '' : '') + '">' + head + body + '</div>' + bar);
  if (st.phase === 'night') { if (!document.getElementById('gxnight')) document.body.insertAdjacentHTML('afterbegin', '<div class="gx-night" id="gxnight"></div>'); }
  else { const n = document.getElementById('gxnight'); if (n) n.remove(); }
  gxOn('mnext', 'm:next');
  timerLoop(st);
  if (st.phase === 'final') confetti();
  if (st.tts && say) gxSpeak(sk, say);
}
socket.on('m:state', st => { mfS = st; mfRender(); });

/* ---------- КРОКОДИЛ ---------- */
function crRender(st) {
  mode = 'croc'; stopAudio();
  if (st.phase === 'final') { finalScreen(st.board, '🐊 Итоги Крокодила'); return; }
  const lens = st.lens ? '<div class="gx-word">' + st.lens.map(n => '<span>' + '<i></i>'.repeat(n) + '</span><s></s>').join('') + '</div>' : '';
  const board = '<div class="mini glass">' + boardHtml(st.board, false) + '</div>';
  let body = '', bar = '';
  const goal = st.endBy === 'score' ? 'Игра до ' + st.endVal + ' очков' : 'Кругов: ' + st.endVal;
  const head = '<div class="bk-bar"><span class="pill">🐊 Крокодил</span><span class="pill gold">' + goal + '</span><span class="pill">' + esc(st.cat || '') + ' · ' + esc(st.diff || '') + '</span></div>';
  if (st.phase === 'ready') {
    body = '<h1>' + av(st.exp) + ' ' + esc(st.exp.name) + '</h1><p class="gx-big">Готовится показывать слово. Остальные — смотрите и угадывайте!</p><p class="sub">Показывать нельзя: говорить, издавать звуки, писать буквы и тыкать в предметы.</p>' + lens + board;
    bar = gxBar(gxBtn('cnext', '⏭ Пропустить игрока', false));
  } else if (st.phase === 'play') {
    body = '<h1>' + av(st.exp) + ' ' + esc(st.exp.name) + ' показывает</h1><div class="gx-tl" id="btimer">0:00</div>' + lens + board;
    bar = gxBar(gxBtn('cfoul', '🚫 Фол', false) + gxBtn('cnext', '⏭ Закончить ход', false));
  } else if (st.phase === 'result') {
    const l = st.last || {};
    body = '<h1>Слово: «' + esc(l.word || '') + '»</h1><div class="xbox big">' + (l.guesser ? '🎉 Угадал(а): ' + esc(l.guesser.name) + ' · +1 очко себе и +1 показывавшему' : l.foul ? '🚫 Фол — ход не засчитан' : l.idle ? '😴 Игрок не успел начать' : '⏰ Время вышло — никто не угадал') + '</div>' + board;
    bar = gxBar(gxBtn('cnext', '▶ Дальше', true));
  }
  render('<div class="gx-stage">' + head + body + '</div>' + bar);
  gxOn('cnext', 'c:next'); gxOn('cfoul', 'c:foul');
  if (st.phase === 'play' || st.phase === 'ready') timerLoop(st);
}
socket.on('c:state', st => crRender(st));

/* ---------- ДАНЕТКИ ---------- */
function dnRender(st) {
  mode = 'danetki'; stopAudio();
  if (st.phase === 'final') { finalScreen(st.board, '🔍 Итоги Данеток'); return; }
  const log = '<div class="gx-log">' + st.log.map(l => '<div class="gx-lg"><span>' + (l.k === 'g' ? '💡' : l.k === 's' ? '🏆' : '❓') + ' <b style="margin:0;background:none;color:' + '#ffd23f' + '">' + esc(l.by) + '</b>: ' + esc(l.text) + '</span>' + (l.ans ? '<b class="' + l.a + '">' + esc(l.ans) + '</b>' : '') + '</div>').join('') + '</div>';
  const head = '<div class="bk-bar"><span class="pill">🔍 Данетки · ситуация ' + st.no + (st.rounds ? ' из ' + st.rounds : '') + '</span><span class="pill gold">' + ['', 'лёгкая', 'средняя', 'сложная'][st.diff] + '</span><span class="pill">Ведущий: ' + esc(st.narr.name) + '</span><span class="pill">Вопросов: ' + st.qcount + '</span>' + (st.endsAt && st.phase === 'play' ? '<span class="cd" id="btimer">0:00</span>' : '') + '</div>';
  let body = '', bar = '';
  if (st.phase === 'play') {
    body = '<h1>' + esc(st.title) + '</h1><div class="gx-sit">' + esc(st.text) + '</div>' +
      (st.hint ? '<div class="fact">💡 Подсказка: ' + esc(st.hint) + '</div>' : '') +
      '<p class="sub">Задавайте вопросы вслух или с телефона — ведущий отвечает только «да», «нет» или «не важно». ' + (st.pending ? 'Ждут ответа: ' + st.pending : '') + '</p>' + log;
    bar = gxBar(gxBtn('dreveal', '🏳 Показать решение', false));
  } else {
    body = '<h1>' + esc(st.title) + '</h1><div class="gx-sit">' + esc(st.text) + '</div><div class="xbox big">📖 ' + esc(st.answer) + '</div>' +
      (st.how && st.how.by ? '<div class="fact">🏆 Разгадал(а): ' + esc(st.how.by.name) + ' (+3), ведущему +1</div>' : '<div class="fact">Ситуация не разгадана</div>') + '<div class="mini glass">' + boardHtml(st.board, false) + '</div>';
    bar = gxBar(gxBtn('dnext', st.rounds && st.no >= st.rounds ? '🏁 К итогам' : '▶ Следующая ситуация', true));
  }
  render('<div class="gx-stage">' + head + body + '</div>' + bar);
  gxOn('dreveal', 'd:reveal'); gxOn('dnext', 'd:next');
  if (st.endsAt && st.phase === 'play') timerLoop(st);
}
socket.on('d:state', st => dnRender(st));
