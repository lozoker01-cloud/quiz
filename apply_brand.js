#!/usr/bin/env node
// apply_brand.js — название WHITEQUIZ во вкладке браузера и эмблема (иконка сайта) на главной и телефонах.
// Запуск:  cd /opt/quiz && node apply_brand.js   (затем Ctrl+F5)
const fs = require('fs'), path = require('path');
const files = ['public/host.js', 'public/play.js'].map(p => path.join(process.cwd(), p));
for (const f of files) if (!fs.existsSync(f)) { console.error('Не найден ' + f + '\nЗапускайте из /opt/quiz'); process.exit(1); }

const SVG = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff2d55"/><stop offset="1" stop-color="#ff8a30"/></linearGradient></defs><rect width="64" height="64" rx="15" fill="#0b0508"/><rect x="2" y="2" width="60" height="60" rx="13" fill="none" stroke="url(#g)" stroke-width="3.5"/><path d="M13 19 L21.5 46 L32 25 L42.5 46 L51 19" fill="none" stroke="#fff" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="50" cy="13" r="4.2" fill="url(#g)"/></svg>';
const BLOCK = `
/* brand29 */
(function () {
  var svg = ${JSON.stringify(SVG)};
  var href = 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
  document.title = 'WHITEQUIZ';
  Array.prototype.slice.call(document.querySelectorAll('link[rel~="icon"],link[rel="shortcut icon"],link[rel="apple-touch-icon"]')).forEach(function (l) { l.parentNode.removeChild(l); });
  var l = document.createElement('link'); l.rel = 'icon'; l.type = 'image/svg+xml'; l.href = href; document.head.appendChild(l);
  var m = document.querySelector('meta[name="theme-color"]');
  if (!m) { m = document.createElement('meta'); m.name = 'theme-color'; document.head.appendChild(m); }
  m.content = '#050206';
  new MutationObserver(function () { if (document.title !== 'WHITEQUIZ') document.title = 'WHITEQUIZ'; }).observe(document.querySelector('title') || document.head, { childList: true, subtree: true, characterData: true });
})();
`;
for (const f of files) {
  const src = fs.readFileSync(f, 'utf8');
  if (src.includes('/* brand29 */')) { console.log(path.basename(f) + ': уже установлено'); continue; }
  fs.writeFileSync(f + '.bak-brand', src);
  fs.writeFileSync(f, src + '\n' + BLOCK);
  console.log(path.basename(f) + ': готово');
}
console.log('Обновите страницу (Ctrl+F5).');
