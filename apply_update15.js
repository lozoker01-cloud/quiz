/* Запуск: cd /opt/quiz && node apply_update15.js */
const fs = require('fs');
const file = 'public/host.js';
if (!fs.existsSync(file)) { console.log('Нет файла', file, '— запустите из /opt/quiz'); process.exit(1); }
let t = fs.readFileSync(file, 'utf8');
if (t.includes('/* hub-menu */')) { console.log('Уже применено'); process.exit(0); }
const a = t.indexOf('async function menu() {');
const b = t.indexOf('function create(game, secretCode) {');
if (a < 0 || b < 0 || b < a) { console.log('Не нашёл меню в host.js. Пришлите этот текст.'); process.exit(1); }
const NEW = String.raw`/* hub-menu */
(function () {
  const st = document.createElement('style');
  st.textContent = ` + "`" + String.raw`
  .hub{position:fixed;inset:0;display:flex;z-index:5}
  .hub.home{flex-direction:column;align-items:center;justify-content:center;cursor:pointer;text-align:center}
  .hub.home .logo{font-size:clamp(56px,13vw,220px)!important;margin:0!important;line-height:1.05;letter-spacing:.02em;animation:hubfloat 5s ease-in-out infinite}
  .homehint{margin-top:34px;font-size:clamp(16px,1.8vw,26px);color:rgba(255,255,255,.75);letter-spacing:.08em;animation:hubpulse 2.4s ease-in-out infinite}
  @keyframes hubpulse{0%,100%{opacity:.35}50%{opacity:1}}
  @keyframes hubfloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
  .hub .secretlink{z-index:12}
  .side{width:min(310px,30vw);flex:none;height:100%;box-sizing:border-box;padding:26px 16px;display:flex;flex-direction:column;gap:6px;overflow:auto;
    background:rgba(255,255,255,.06);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);border-right:1px solid rgba(255,255,255,.14);box-shadow:8px 0 40px rgba(0,0,0,.25)}
  .side .logo{font-size:clamp(26px,2.6vw,38px)!important;margin:0 0 18px 8px!important;cursor:pointer;text-align:left}
  .cat{display:flex;align-items:center;gap:12px;padding:14px 16px;border-radius:16px;color:#fff;font:inherit;font-size:clamp(16px,1.5vw,21px);font-weight:700;
    background:transparent;border:1px solid transparent;cursor:pointer;text-align:left;transition:background .2s,transform .2s,border-color .2s}
  .cat:hover{background:rgba(255,255,255,.1);transform:translateX(3px)}
  .cat.on{background:linear-gradient(135deg,rgba(255,196,60,.32),rgba(184,102,255,.36));border-color:rgba(255,255,255,.35);box-shadow:0 6px 24px rgba(0,0,0,.3)}
  .cat .ce{font-size:1.3em;width:1.5em;text-align:center}
  .cat small{margin-left:auto;opacity:.65;font-size:.75em;font-weight:600}
  .hub .main{flex:1;height:100%;box-sizing:border-box;overflow:auto;padding:30px 38px 60px}
  .hub .main h2.ct{font-size:clamp(26px,2.6vw,40px);margin:0 0 22px}
  .hub .main .cards{display:grid!important;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:22px;justify-items:stretch;margin:0;padding:0}
  .hub .main .card{width:auto!important;max-width:none!important;margin:0!important}
  @media(max-width:900px){.side{width:200px}.hub .main{padding:20px}}
  ` + "`" + String.raw`;
  document.head.appendChild(st);
})();

const CATS = [
  { id: 'all', name: 'Все игры', emoji: '🎮' },
  { id: 'study', name: 'РГСУ', emoji: '🎓' },
  { id: 'melody', name: 'Угадай мелодию', emoji: '🎵' },
  { id: 'hits', name: 'Хиты', emoji: '🔥' },
  { id: 'cinema', name: 'Кино и мультики', emoji: '🎬' },
  { id: 'party', name: 'Игры с телефонов', emoji: '🎭' },
  { id: 'big', name: 'Большие квизы', emoji: '🏆' },
  { id: 'other', name: 'Другое', emoji: '✨' }
];
function catOf(g) {
  const t = String(g.title || '');
  if (g.id === 'bunker' || g.id === 'whoami') return 'party';
  if (/ргсу/i.test(t)) return 'study';
  if (/супер/i.test(t)) return 'big';
  if (/мелоди/i.test(t)) return 'melody';
  if (/хит/i.test(t)) return 'hits';
  if (/кино|мульт|фильм/i.test(t)) return 'cinema';
  return 'other';
}
let menuCat = 'all', gamesCache = null;
function askSecret() {
  const code = prompt('Код доступа к секретному уровню');
  if (code) create('secret', code);
}
async function menu() {
  mode = 'menu'; document.body.classList.remove('ny');
  if (!gamesCache) gamesCache = await (await fetch('/api/games')).json();
  showHome();
}
function showHome() {
  render('<div class="hub home" id="home"><h1 class="logo">WHITEQUIZ</h1><div class="homehint">Нажмите, чтобы открыть игры</div><button class="secretlink" id="secretBtn">🔒</button></div>');
  document.getElementById('home').onclick = () => showCatalog(menuCat);
  document.getElementById('secretBtn').onclick = e => { e.stopPropagation(); askSecret(); };
}
function showCatalog(cat) {
  menuCat = cat;
  const all = gamesCache || [];
  const cnt = id => id === 'all' ? all.length : all.filter(g => catOf(g) === id).length;
  const cats = CATS.filter(c => c.id === 'all' || cnt(c.id) > 0);
  if (!cats.some(c => c.id === cat)) menuCat = cat = 'all';
  const list = cat === 'all' ? all : all.filter(g => catOf(g) === cat);
  const cur = cats.find(c => c.id === cat);
  render('<div class="hub"><div class="side"><h1 class="logo" id="goHome">WHITEQUIZ</h1>' +
    cats.map(c => '<button class="cat ' + (c.id === cat ? 'on' : '') + '" data-c="' + c.id + '"><span class="ce">' + c.emoji + '</span>' + esc(c.name) + '<small>' + cnt(c.id) + '</small></button>').join('') +
    '<div style="flex:1"></div><button class="secretlink" id="secretBtn" style="position:static;align-self:flex-start">🔒</button></div>' +
    '<div class="main"><h2 class="ct">' + cur.emoji + ' ' + esc(cur.name) + '</h2><div class="cards">' +
    list.map((g, i) => '<button class="card g' + (i % 4) + '" data-id="' + esc(g.id) + '"><div class="emoji">' + g.emoji + '</div><h2>' + esc(g.title) + '</h2><p>' + esc(g.desc) + '</p><small>' +
      (g.meta ? esc(g.meta) : g.rounds + ' раундов · ' + g.questions + ' вопросов') + '</small></button>').join('') +
    '</div></div></div>');
  document.querySelectorAll('.cat').forEach(b => b.onclick = () => showCatalog(b.dataset.c));
  document.querySelectorAll('.main .card').forEach(b => b.onclick = () => create(b.dataset.id));
  document.getElementById('goHome').onclick = showHome;
  document.getElementById('secretBtn').onclick = askSecret;
}

`;
fs.copyFileSync(file, file + '.bak15');
fs.writeFileSync(file, t.slice(0, a) + NEW + t.slice(b));
console.log('Готово. Теперь: bash /opt/quiz/deploy.sh (затем Ctrl+F5 в браузере)');
