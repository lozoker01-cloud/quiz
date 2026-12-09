/* Запуск: cd /opt/quiz && node apply_update25.js && pm2 restart quiz
   Добавляет 3 музыкальных квиза (файл questions_new.js) и воспроизведение песни после ответа. Меняет server.js и public/host.js (копии *.bak25). */
const fs = require('fs');
for (const f of ['server.js', 'public/host.js', 'questions_new.js']) if (!fs.existsSync(f)) { console.log('Нет файла ' + f + ' — распакуйте архив в /opt/quiz и запустите из этой папки'); process.exit(1); }
let sv = fs.readFileSync('server.js', 'utf8'), hs = fs.readFileSync('public/host.js', 'utf8');
if (sv.includes("'./questions_new'")) { console.log('Уже применено'); process.exit(0); }
const SV = [
  ["'./questions_party']", "'./questions_party', './questions_new']"],
  ["audio: r.cur.audio ? r.cur.audio.url : (q.f ? '/music/' + q.f : null), rate: q.rate || 1,", "audio: (r.cur.audio && !q.hp) ? r.cur.audio.url : (q.f ? '/music/' + q.f : null), rate: q.rate || 1,"],
  ["kind: q.s || q.f ? 'music' : 'text'", "kind: (q.s && !q.hp) || q.f ? 'music' : 'text'"],
  ["ch: q.ch === undefined ? 12 : q.ch, info: info || null", "ch: q.ch === undefined ? 12 : q.ch, info: info || null, audio: (q.hp && r.cur && r.cur.audio) ? r.cur.audio.url : null"]
];
const HS = [
  ["socket.on('reveal', d => showReveal(d, {}));", "socket.on('reveal', d => {\n  if (d.audio) { try { audio.pause(); audio.removeAttribute('src'); } catch (e) {} }\n  showReveal(d, {});\n  if (d.audio) playUrl(d.audio, 0, 1, false, 1);\n});"]
];
let bad = false;
function run(t, list, name) { for (const [a, b] of list) { const n = t.split(a).length - 1; if (n !== 1) { console.log(name + ': не найден фрагмент (' + n + '): ' + a.slice(0, 70)); bad = true; } else t = t.replace(a, () => b); } return t; }
sv = run(sv, SV, 'server.js'); hs = run(hs, HS, 'host.js');
if (bad) { console.log('Ничего не записано. Пришлите этот вывод.'); process.exit(1); }
for (const f of ['server.js', 'public/host.js']) fs.copyFileSync(f, f + '.bak25');
fs.writeFileSync('server.js', sv); fs.writeFileSync('public/host.js', hs);
try { const g = require('./questions_new'); console.log('Квизы загружены:', Object.values(g).map(x => x.title + ' (' + x.rounds.map(r => r.questions.length).join('+') + ')').join('; ')); } catch (e) { console.log('Ошибка в questions_new.js:', e.message); }
console.log('Готово. Перезапустите сервер: pm2 restart quiz, затем Ctrl+F5.');
