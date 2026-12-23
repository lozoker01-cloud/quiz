#!/usr/bin/env node
// fix_millionaire.js — исправляет «Кто хочет стать миллионером» (pg_mil1–3): выбор ответа, «Окончательный ответ» и подсказки 50:50, «Зал», «Друг».
// Запуск:  cd /opt/quiz && node fix_millionaire.js && pm2 restart all   (затем обновите страницу на телефоне)
const fs = require('fs'), path = require('path'), cp = require('child_process');
const file = path.join(process.cwd(), 'partygames2.js'), MARK = '/* milfix */';
const fail = m => { console.error('✖ ' + m + '\nНичего не изменено.'); process.exit(1); };
if (!fs.existsSync(file)) fail('Не найден partygames2.js. Запускайте из /opt/quiz');
let s = fs.readFileSync(file, 'utf8');
if (s.includes(MARK)) { console.log('Исправление уже установлено.'); process.exit(0); }
const R = [
  ["function mkMil(cfg) {\n", "function mkMil(cfg) {\n    " + MARK + " const touch = (d, p) => { d.rv = (d.rv || 0) + 1; p._fs = -1; };\n"],
  ["d.pick[k] = i; return { ok: true }; }", "d.pick[k] = i; touch(d, p); return { ok: true }; }"],
  ["d.lock[k] = true; return { ok: true }; }", "d.lock[k] = true; touch(d, p); return { ok: true }; }"],
  ["d.ll[k][m.a] = 1; useLL(r, d, k, m.a); return { ok: true }; }", "d.ll[k][m.a] = 1; useLL(r, d, k, m.a); touch(d, p); return { ok: true }; }"],
  ["if (r.players[k]) r.players[k].score = d.sum[k]; return { ok: true }; }\n        return none;", "if (r.players[k]) r.players[k].score = d.sum[k]; touch(d, p); return { ok: true }; }\n        return none;"],
  ["input: { type: 'mil', n: i + 1,", "rev: P.seq + ':' + (d.rv || 0), input: { type: 'mil', n: i + 1,"]
];
for (const [a] of R) { const n = s.split(a).length - 1; if (n !== 1) fail('Не найден или повторяется фрагмент кода (' + n + '): ' + a.slice(0, 60).replace(/\n/g, ' ') + '\nПришлите partygames2.js, я подстрою исправление.'); }
const bak = file + '.bak-milfix'; if (!fs.existsSync(bak)) fs.copyFileSync(file, bak);
for (const [a, b] of R) s = s.replace(a, () => b);
fs.writeFileSync(file, s);
try { cp.execFileSync(process.execPath, ['--check', file], { stdio: 'pipe' }); } catch (e) { fs.copyFileSync(bak, file); fail('Ошибка проверки, изменения откатены: ' + String(e.stderr || e.message).split('\n').slice(0, 3).join(' ')); }
console.log('✔ Миллионер исправлен: выбор ответа, «Окончательный ответ» и подсказки теперь сразу обновляются на телефоне.');
console.log('Теперь: pm2 restart all, затем обновите страницу игры на телефоне. Копия прежнего файла: partygames2.js.bak-milfix');
