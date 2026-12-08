/* Запуск: cd /opt/quiz && node apply_update16.js */
const fs = require('fs');
for (const f of ['public/host.js', 'server.js']) if (!fs.existsSync(f)) { console.log('Нет файла', f, '— запустите из /opt/quiz'); process.exit(1); }
let h = fs.readFileSync('public/host.js', 'utf8');
let s = fs.readFileSync('server.js', 'utf8');
if (!h.includes('/* hub-menu */')) { console.log('Сначала примените apply_update15.js'); process.exit(1); }
if (h.includes('initMenuMusic') || s.includes("'/api/bg'")) { console.log('Уже применено'); process.exit(0); }

const a = h.indexOf('function showCatalog(cat) {');
const b = h.indexOf('function create(game, secretCode) {');
const m1 = '  if (!gamesCache) gamesCache = await (await fetch(\'/api/games\')).json();\n  showHome();';
if (a < 0 || b < a || !h.includes(m1)) { console.log('Не нашёл нужные места в host.js. Пришлите этот текст.'); process.exit(1); }
const anchor = "app.get('/play', (_, res) => res.sendFile(__dirname + '/public/play.html'));";
if (!s.includes(anchor)) { console.log('Не нашёл нужное место в server.js. Пришлите этот текст.'); process.exit(1); }

const NEW = String.raw`/* hub-menu2 */
(function () {
  const st = document.createElement('style');
  st.textContent = '.hub .main .cards .card{animation:hubin .35s ease both}@keyframes hubin{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}';
  document.head.appendChild(st);
})();
let menuMusicOn = false, menuBgList = null;
async function initMenuMusic() {
  if (menuBgList) return;
  try { menuBgList = await (await fetch('/api/bg')).json(); } catch (e) { menuBgList = []; }
}
function startMenuMusic() {
  if (mode !== 'menu' || menuMusicOn || !menuBgList || !menuBgList.length) return;
  menuMusicOn = true;
  bgList = menuBgList.slice().sort(() => Math.random() - .5); bgIdx = 0;
  nyBgPlay(0.2);
}
document.addEventListener('pointerdown', startMenuMusic);
document.addEventListener('keydown', startMenuMusic);

function mainHtml(list, cur) {
  return '<h2 class="ct">' + cur.emoji + ' ' + esc(cur.name) + '</h2><div class="cards">' +
    list.map((g, i) => '<button class="card g' + (i % 4) + '" data-id="' + esc(g.id) + '"><div class="emoji">' + g.emoji + '</div><h2>' + esc(g.title) + '</h2><p>' + esc(g.desc) + '</p><small>' +
      (g.meta ? esc(g.meta) : g.rounds + ' раундов · ' + g.questions + ' вопросов') + '</small></button>').join('') + '</div>';
}
function bindCards() {
  document.querySelectorAll('.hub .main .card').forEach(b => b.onclick = () => create(b.dataset.id));
}
function showCatalog(cat) {
  menuCat = cat;
  const all = gamesCache || [];
  const cnt = id => id === 'all' ? all.length : all.filter(g => catOf(g) === id).length;
  const cats = CATS.filter(c => c.id === 'all' || cnt(c.id) > 0);
  if (!cats.some(c => c.id === cat)) menuCat = cat = 'all';
  const list = cat === 'all' ? all : all.filter(g => catOf(g) === cat);
  const cur = cats.find(c => c.id === cat);
  const side = document.querySelector('.hub:not(.home) .side');
  if (side) {
    document.querySelectorAll('.cat').forEach(b => b.classList.toggle('on', b.dataset.c === cat));
    const m = document.querySelector('.hub .main');
    m.innerHTML = mainHtml(list, cur); m.scrollTop = 0; bindCards();
    return;
  }
  render('<div class="hub"><div class="side"><h1 class="logo" id="goHome">WHITEQUIZ</h1>' +
    cats.map(c => '<button class="cat ' + (c.id === cat ? 'on' : '') + '" data-c="' + c.id + '"><span class="ce">' + c.emoji + '</span>' + esc(c.name) + '<small>' + cnt(c.id) + '</small></button>').join('') +
    '<div style="flex:1"></div><button class="secretlink" id="secretBtn" style="position:static;align-self:flex-start">🔒</button></div>' +
    '<div class="main">' + mainHtml(list, cur) + '</div></div>');
  document.querySelectorAll('.cat').forEach(b => b.onclick = () => showCatalog(b.dataset.c));
  bindCards();
  document.getElementById('goHome').onclick = showHome;
  document.getElementById('secretBtn').onclick = askSecret;
}

`;
h = h.slice(0, a) + NEW + h.slice(b);
h = h.replace(m1, () => "  if (!gamesCache) gamesCache = await (await fetch('/api/games')).json();\n  initMenuMusic();\n  showHome();");
s = s.replace(anchor, () => anchor + "\napp.get('/api/bg', (_, res) => { try { res.json(require('fs').readdirSync(__dirname + '/public/bg').filter(f => /\\.(mp3|m4a|ogg|wav)$/i.test(f)).map(f => '/bg/' + encodeURIComponent(f))); } catch (e) { res.json([]); } });");
fs.copyFileSync('public/host.js', 'public/host.js.bak16'); fs.copyFileSync('server.js', 'server.js.bak16');
fs.writeFileSync('public/host.js', h); fs.writeFileSync('server.js', s);
console.log('Готово. Теперь перезапустите сервер (bash /opt/quiz/deploy.sh или ваш способ), затем Ctrl+F5 в браузере.');
