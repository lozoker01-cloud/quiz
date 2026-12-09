#!/usr/bin/env node
// apply_fix2.js — 1) убирает разноцветную вспышку при загрузке страницы (после «Назад»), 2) замедляет заставку.
// Запуск:  cd /opt/quiz && node apply_fix2.js   (затем Ctrl+F5)
const fs = require('fs'), path = require('path');
const pub = path.join(process.cwd(), 'public');
if (!fs.existsSync(pub)) { console.error('Нет папки public. Запускайте из /opt/quiz'); process.exit(1); }

/* 1. тёмный фон прямо в <head> страниц, чтобы цветной фон из CSS не мелькал, пока грузится host.js */
const PRE = '<style id="wq-pre">html{background:#050206}body:not(.ny){background:#050206!important}body:not(.ny) #bgfx{display:none!important}</style>';
let touched = 0;
for (const name of fs.readdirSync(pub)) {
  if (!/\.html?$/i.test(name)) continue;
  const f = path.join(pub, name);
  let h = fs.readFileSync(f, 'utf8');
  if (!/(host|play)\.js/.test(h)) continue;
  if (h.includes('id="wq-pre"')) { console.log(name + ': уже есть'); continue; }
  if (!/<head[^>]*>/i.test(h)) { console.log(name + ': нет <head>, пропускаю'); continue; }
  fs.writeFileSync(f + '.bak-fix2', h);
  h = h.replace(/<head[^>]*>/i, m => m + '\n' + PRE);
  fs.writeFileSync(f, h);
  console.log(name + ': тёмный фон добавлен');
  touched++;
}
if (!touched) console.log('HTML-страницы не изменены (уже сделано или не найдены)');

/* 2. заставка медленнее */
const hf = path.join(pub, 'host.js');
let js = fs.readFileSync(hf, 'utf8');
const i0 = js.indexOf('/* nav28 */');
if (i0 < 0) console.log('Блок заставки (nav28) не найден — сначала запустите apply_nav.js');
else {
  let head = js.slice(0, i0), blk = js.slice(i0), n = 0;
  const rep = (a, b) => { if (blk.includes(a)) { blk = blk.replace(a, b); n++; } };
  rep('}, 800);', '}, 1500);');
  rep('setTimeout(close, 4600);', 'setTimeout(close, 9000);');
  rep('spfill 4.2s', 'spfill 8.4s');
  if (n) { fs.writeFileSync(hf + '.bak-fix2', js); fs.writeFileSync(hf, head + blk); console.log('Заставка замедлена (сообщения по 1,5 с, всего около 9 с)'); }
  else console.log('Заставка уже замедлена');
}
console.log('Готово. Обновите страницу (Ctrl+F5).');
