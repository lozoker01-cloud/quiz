#!/usr/bin/env node
// apply_wq_bg_playlist.js — фоновые песни WHITEQUIZ из public/bg играют НЕПРЕРЫВНО, одна за другой, без переключения на каждом вопросе.
// Песня дослушивается до конца, потом начинается следующая. Между раундами музыка тише, на финале останавливается.
// Запуск:  cd /opt/quiz && node apply_wq_bg_playlist.js && pm2 restart all   (затем Ctrl+F5 на экране ведущего)
const fs = require('fs'), path = require('path');
const root = process.cwd();
const FS = path.join(root, 'server.js'), FH = path.join(root, 'public/host.js');
for (const f of [FS, FH]) if (!fs.existsSync(f)) { console.error('✖ Не найден ' + f + '\nЗапускайте из /opt/quiz'); process.exit(1); }
let s = fs.readFileSync(FS, 'utf8'), h = fs.readFileSync(FH, 'utf8');
const fail = m => { console.error('✖ ' + m + '\nНичего не изменено.'); process.exit(1); };
const FN = `function wqLocalBg(r) {
  // отдаём клиенту метку «играй плейлист», сами песни выбирает экран ведущего (непрерывно, по кругу)
  try {
    const files = require('fs').readdirSync(__dirname + '/public/bg').filter(f => /\\.(mp3|m4a|ogg|wav)$/i.test(f));
    return files.length ? '@playlist' : null;
  } catch (e) { return null; }
}
`;
// ---- server.js ----
if (!s.includes('@playlist')) {
  s = s.replace(/\n\/\* wqbg_61 \*\/\n\(function \(\) \{[\s\S]*?\n\}\)\(\);\n/, '\n');
  if (s.includes('function wqLocalBg(r) {')) {
    s = s.replace(/function wqLocalBg\(r\) \{[\s\S]*?\n\}\n/, () => FN);
  } else {
    const A1 = 'const m = await resolvePreview(bgq);', A2 = 'function startGame(r) {';
    const reGames = /^(const GAMES = Object\.assign\([^\n]*\);)[ \t]*$/m;
    if (s.split(A1).length - 1 !== 1) fail('В server.js не найден ожидаемый фрагмент: ' + A1);
    if (s.split(A2).length - 1 !== 1) fail('В server.js не найден ожидаемый фрагмент: ' + A2);
    if (!reGames.test(s)) fail('В server.js не найдена строка «const GAMES = Object.assign(…)».');
    s = s.replace(A1, () => "const m = bgq === '@bg' ? { url: wqLocalBg(r) } : await resolvePreview(bgq);");
    s = s.replace(A2, () => '/* wqbg_62 */\n' + FN + A2);
    s = s.replace(reGames, (m, g) => g + "\n/* wqbg_62 */\nObject.keys(GAMES).forEach(id => { if (/^wq_/.test(id)) GAMES[id].bg = ['@bg']; });");
  }
}
// ---- public/host.js ----
const M = '/* wqplaylist_64 */';
if (!h.includes(M)) {
  if (!/function showQuestion\s*\(/.test(h) || !/function nyBgNext\s*\(/.test(h) || !/function initMenuMusic\s*\(/.test(h)) fail('В host.js не найдены showQuestion/nyBgNext/initMenuMusic.');
  const BLOCK = String.raw`
/* wqplaylist_64 */
(function () {
  var on = false;
  function shuffle(a) { return a.slice().sort(function () { return Math.random() - .5; }); }
  async function start() {
    try { await initMenuMusic(); } catch (e) {}
    if (!menuBgList || !menuBgList.length) return;
    on = true; bgWanted = true; curBgVol = 0.2; bgA.volume = 0.2;
    if (bgA.src && !bgA.src.startsWith('data:')) { if (bgA.paused) bgA.play().catch(function () {}); return; }
    bgList = shuffle(menuBgList); bgIdx = 0; nyBgNext();
  }
  var _sq = showQuestion;
  showQuestion = function (q, o) {
    if (q && q.bg === '@playlist') { _sq(Object.assign({}, q, { bg: null }), o); start(); return; }
    if (on && q && (q.audio || q.video)) nyBgPause();
    _sq(q, o);
  };
  socket.on('intro', function () { if (on) bgA.volume = 0.2; });
  socket.on('question', function () { if (on) bgA.volume = 0.2; });
  socket.on('scores', function () { if (on) bgA.volume = 0.07; });
  socket.on('final', function () { if (on) { on = false; nyBgPause(); } });
})();
`;
  const n = h.replace(/\n(menu\(\);\s*)$/, (m, g) => '\n' + BLOCK + '\n' + g);
  h = n === h ? h + '\n' + BLOCK : n;
}
for (const f of [FS, FH]) { const b = f + '.bak-wqplaylist'; if (!fs.existsSync(b)) fs.copyFileSync(f, b); }
fs.writeFileSync(FS, s); fs.writeFileSync(FH, h);
let n = 0; try { n = fs.readdirSync(path.join(root, 'public/bg')).filter(f => /\.(mp3|m4a|ogg|wav)$/i.test(f)).length; } catch (e) {}
console.log('✔ WHITEQUIZ: песни из public/bg играют непрерывно, одна за другой (файлов: ' + n + ')');
if (!n) console.log('! Папка public/bg пуста или не найдена: музыки не будет.');
console.log('Копии: *.bak-wqplaylist. Перезапустите сервер: pm2 restart all, затем Ctrl+F5 на экране ведущего.');
