#!/usr/bin/env node
// apply_wq_bg_local.js — в квизах WHITEQUIZ на вопросах без музыки играют песни из вашей папки public/bg (те же, что в главном меню).
// Запуск:  cd /opt/quiz && node apply_wq_bg_local.js && pm2 restart all   (затем Ctrl+F5 на экране ведущего)
const fs = require('fs'), path = require('path');
const F = path.join(process.cwd(), 'server.js');
if (!fs.existsSync(F)) { console.error('✖ Не найден ' + F + '\nЗапускайте из /opt/quiz'); process.exit(1); }
let s = fs.readFileSync(F, 'utf8');
const fail = m => { console.error('✖ ' + m + '\nНичего не изменено.'); process.exit(1); };
const M = '/* wqbg_62 */';
if (s.includes(M)) { console.log('Уже установлено.'); process.exit(0); }
const A1 = 'const m = await resolvePreview(bgq);', A2 = 'function startGame(r) {';
const reGames = /^(const GAMES = Object\.assign\([^\n]*\);)[ \t]*$/m;
if (s.split(A1).length - 1 !== 1) fail('В server.js не найден ожидаемый фрагмент: ' + A1);
if (s.split(A2).length - 1 !== 1) fail('В server.js не найден ожидаемый фрагмент: ' + A2);
if (!reGames.test(s)) fail('В server.js не найдена строка «const GAMES = Object.assign(…)».');
// убираем прежнюю версию (фоновые песни из iTunes), если она была установлена
s = s.replace(/\n\/\* wqbg_61 \*\/\n\(function \(\) \{[\s\S]*?\n\}\)\(\);\n/, '\n');
s = s.replace(A1, () => "const m = bgq === '@bg' ? { url: wqLocalBg(r) } : await resolvePreview(bgq);");
s = s.replace(A2, () => `/* wqbg_62 */
function wqLocalBg(r) {
  try {
    const files = require('fs').readdirSync(__dirname + '/public/bg').filter(f => /\\.(mp3|m4a|ogg|wav)$/i.test(f));
    if (!files.length) return null;
    if (!r.bgOrder || r.bgOrder.n !== files.length) r.bgOrder = { n: files.length, i: 0, list: files.slice().sort(() => Math.random() - .5) };
    return '/bg/' + encodeURIComponent(r.bgOrder.list[r.bgOrder.i++ % files.length]);
  } catch (e) { return null; }
}
` + A2);
s = s.replace(reGames, (m, g) => g + `
/* wqbg_62 */
Object.keys(GAMES).forEach(id => { if (/^wq_/.test(id)) GAMES[id].bg = ['@bg']; });`);
const bak = F + '.bak-wqbg'; if (!fs.existsSync(bak)) fs.copyFileSync(F, bak);
fs.writeFileSync(F, s);
let n = 0; try { n = fs.readdirSync(path.join(process.cwd(), 'public/bg')).filter(f => /\.(mp3|m4a|ogg|wav)$/i.test(f)).length; } catch (e) {}
console.log('✔ WHITEQUIZ теперь играет песни из public/bg (найдено файлов: ' + n + ')');
if (!n) console.log('! Папка public/bg пуста или не найдена — фоновой музыки не будет.');
console.log('Копия: server.js.bak-wqbg. Перезапустите сервер: pm2 restart all');
