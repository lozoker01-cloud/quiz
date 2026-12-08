/* Запуск: cd /opt/quiz && node apply_update21.js
   Добавляет игры: Мафия, Крокодил, Данетки. Меняет server.js, public/host.js, public/play.js (копии *.bak21). */
const fs = require('fs');
const need = ['server.js', 'public/host.js', 'public/play.js', 'mafia.js', 'croc.js', 'croc_words.js', 'danetki.js', 'danetki_data.js', 'u21_host.js', 'u21_play.js'];
for (const f of need) if (!fs.existsSync(f)) { console.log('Нет файла ' + f + ' — распакуйте архив в /opt/quiz и запустите из этой папки'); process.exit(1); }
let sv = fs.readFileSync('server.js', 'utf8'), hs = fs.readFileSync('public/host.js', 'utf8'), pl = fs.readFileSync('public/play.js', 'utf8');
if (sv.includes('/* games21 */') || hs.includes('/* games21 */') || pl.includes('/* games21 */')) { console.log('Уже применено'); process.exit(0); }
const hostCode = fs.readFileSync('u21_host.js', 'utf8'), playCode = fs.readFileSync('u21_play.js', 'utf8');

const SV = [
  ["const SECRET_CODE = process.env.SECRET_CODE",
   "/* games21 */\nif (tryReq('./mafia')) SPECIAL.mafia = { id: 'mafia', title: 'Мафия', emoji: '🕵️', desc: 'Классическая Мафия: роли на телефонах, ночь, день и голосование. Расклад настраивается под число игроков', meta: 'от 4 игроков · лучше 7–15' };\nif (tryReq('./croc')) SPECIAL.croc = { id: 'croc', title: 'Крокодил', emoji: '🐊', desc: 'Покажи слово жестами без звука — остальные угадывают. Угадавший показывает следующим', meta: 'от 2 игроков · 340+ слов' };\nif (tryReq('./danetki')) SPECIAL.danetki = { id: 'danetki', title: 'Данетки', emoji: '🔍', desc: 'Ведущий знает загадочную ситуацию, остальные разгадывают её вопросами «да» и «нет»', meta: 'от 3 игроков · 40+ ситуаций' };\nconst SECRET_CODE = process.env.SECRET_CODE"],
  ["const whoami = wMod ? wMod(io, { clear, later }) : null;",
   "const whoami = wMod ? wMod(io, { clear, later }) : null;\nconst mafiaMod = tryReq('./mafia'), crocMod = tryReq('./croc'), danMod = tryReq('./danetki');\nconst mafia = mafiaMod ? mafiaMod(io, { clear, later }) : null;\nconst croc = crocMod ? crocMod(io, { clear, later }) : null;\nconst danetki = danMod ? danMod(io, { clear, later }) : null;"],
  ["  if (whoami) whoami.attach(s, rooms);",
   "  if (whoami) whoami.attach(s, rooms);\n  if (mafia) mafia.attach(s, rooms);\n  if (croc) croc.attach(s, rooms);\n  if (danetki) danetki.attach(s, rooms);"],
  ["    if (r.kind === 'whoami') return void whoami.start(r);",
   "    if (r.kind === 'whoami') return void whoami.start(r);\n    if (r.kind === 'mafia' && mafia) return void mafia.start(r);\n    if (r.kind === 'croc' && croc) return void croc.start(r);\n    if (r.kind === 'danetki' && danetki) return void danetki.start(r);"],
  ["    else if (r.kind === 'whoami' && r.w && r.phase !== 'lobby') whoami.sync(r, p, s);",
   "    else if (r.kind === 'whoami' && r.w && r.phase !== 'lobby') whoami.sync(r, p, s);\n    else if (r.kind === 'mafia' && r.m && r.phase !== 'lobby') mafia.sync(r, p, s);\n    else if (r.kind === 'croc' && r.c && r.phase !== 'lobby') croc.sync(r, p, s);\n    else if (r.kind === 'danetki' && r.d && r.phase !== 'lobby') danetki.sync(r, p, s);"]
];
const HS = [
  ["if (g.id === 'bunker' || g.id === 'whoami') return 'party';", "if (['bunker', 'whoami', 'mafia', 'croc', 'danetki'].includes(g.id)) return 'party';"],
  ['<div class="err" id="lerr"></div>', '<div id="gcfg"></div><div class="err" id="lerr"></div>'],
  ["document.getElementById('back').onclick = () => location.reload();", "document.getElementById('back').onclick = () => location.reload();\n    if (typeof lobbyExtras === 'function') lobbyExtras(res.kind);"],
  ["socket.on('closed', () => location.reload());", hostCode + "\n\nsocket.on('closed', () => location.reload());"]
];
const PS = [
  ["socket.on('closed', () => { me = null; GM = null; joinForm('Игра закрыта хостом'); });", playCode + "\n\nsocket.on('closed', () => { me = null; GM = null; joinForm('Игра закрыта хостом'); });"]
];
let bad = false;
function run(t, list, name) {
  for (const [a, b] of list) {
    const n = t.split(a).length - 1;
    if (n !== 1) { console.log(name + ': не найден фрагмент (' + n + '): ' + a.slice(0, 60)); bad = true; } else t = t.replace(a, () => b);
  }
  return t;
}
sv = run(sv, SV, 'server.js'); hs = run(hs, HS, 'host.js'); pl = run(pl, PS, 'play.js');
if (bad) { console.log('Ничего не записано. Пришлите этот вывод.'); process.exit(1); }
for (const f of ['server.js', 'public/host.js', 'public/play.js']) fs.copyFileSync(f, f + '.bak21');
fs.writeFileSync('server.js', sv); fs.writeFileSync('public/host.js', hs); fs.writeFileSync('public/play.js', pl);
console.log('Готово. Перезапустите сервер, затем Ctrl+F5 на главном экране и на телефонах.');
