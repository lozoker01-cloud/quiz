#!/usr/bin/env node
// apply_script_ar.js — включает у вопросов квиза «Все песни Скриптонита» фильтр по исполнителю (поле ar).
// Меняется только questions_scriptestrada.js, только квиз sq_skriptonit. server.js и остальные квизы не трогаются.
const fs = require('fs'), path = require('path'), cp = require('child_process');
const file = path.join(process.cwd(), 'questions_scriptestrada.js');
const AR = ['скриптонит', 'skryptonite', 'scriptonite', 'scriptonit', 'skriptonit', 'samrattama'];
const fail = m => { console.error('✖ ' + m + '\nНичего не изменено.'); process.exit(1); };
if (!fs.existsSync(file)) fail('Не найден questions_scriptestrada.js. Запускайте из /opt/quiz');
const Q = require(file), S = Q.sq_skriptonit;
if (!S || !Array.isArray(S.rounds)) fail('В файле нет квиза sq_skriptonit');
let n = 0, total = 0;
for (const r of S.rounds) for (const q of r.questions) if (q.s) { total++; q.ar = AR.slice(); n++; }
if (!n) fail('В квизе нет вопросов с музыкой');
const text = "'use strict';\n// Скриптонит и звёзды эстрады\nmodule.exports = " + JSON.stringify(Q, null, 1) + ";\n";
const bak = file + '.bak-ar', tmp = file + '.tmp.js';
fs.writeFileSync(tmp, text);
try { cp.execFileSync(process.execPath, ['--check', tmp], { stdio: 'pipe' }); } catch (e) { fs.unlinkSync(tmp); fail('Синтаксическая ошибка, файл не изменён'); }
if (!fs.existsSync(bak)) fs.copyFileSync(file, bak);
fs.renameSync(tmp, file);
console.log('✔ Фильтр по исполнителю включён у ' + n + ' вопросов из ' + total + ' (только Скриптонит).');
console.log('Теперь: pm2 restart all. Копия прежнего файла: questions_scriptestrada.js.bak-ar');
