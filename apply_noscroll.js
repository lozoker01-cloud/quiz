#!/usr/bin/env node
// apply_noscroll.js — убирает видимые полосы прокрутки (прокрутка колесом, свайпом и тачпадом работает как раньше).
// Запуск:  cd /opt/quiz && node apply_noscroll.js   (затем Ctrl+F5)
const fs = require('fs'), path = require('path');
const root = process.cwd(), pub = path.join(root, 'public');
const CSS = 'html,body,*{scrollbar-width:none!important;-ms-overflow-style:none!important}*::-webkit-scrollbar,html::-webkit-scrollbar,body::-webkit-scrollbar{width:0!important;height:0!important;display:none!important;background:transparent!important}';
const BLOCK = "\n/* noscroll35 */\n(function () { var s = document.createElement('style'); s.id = 'noscroll35'; s.textContent = " + JSON.stringify(CSS) + "; document.head.appendChild(s); })();\n";
let done = 0;
for (const name of ['host.js', 'play.js']) {
  const f = path.join(pub, name);
  if (!fs.existsSync(f)) { console.log(name + ': не найден'); continue; }
  const src = fs.readFileSync(f, 'utf8');
  if (src.includes('/* noscroll35 */')) { console.log(name + ': уже установлено'); continue; }
  fs.writeFileSync(f + '.bak-noscroll', src); fs.writeFileSync(f, src + BLOCK); console.log(name + ': полосы прокрутки скрыты'); done++;
}
/* чтобы полоса не мелькала при загрузке — добавляем правило в head страниц */
if (fs.existsSync(pub)) for (const name of fs.readdirSync(pub)) {
  if (!/\.html?$/i.test(name)) continue;
  const f = path.join(pub, name), h = fs.readFileSync(f, 'utf8');
  if (!/(host|play)\.js/.test(h) || h.includes('id="wq-noscroll"') || !/<head[^>]*>/i.test(h)) continue;
  fs.writeFileSync(f + '.bak-noscroll', h);
  fs.writeFileSync(f, h.replace(/<head[^>]*>/i, m => m + '\n<style id="wq-noscroll">' + CSS + '</style>'));
  console.log(name + ': правило добавлено в head');
}
console.log('\nГотово. Обновите страницу (Ctrl+F5).');
