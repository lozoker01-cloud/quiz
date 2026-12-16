#!/usr/bin/env node
// apply_wq_logo.js — вместо эмодзи ⚪ на карточках WHITEQUIZ и в меню показывается ваша иконка сайта (та же, что во вкладке браузера).
// Иконка берётся из <link rel="icon"> страницы ведущего, а если её там нет, то из /favicon.ico.
// Запуск:  cd /opt/quiz && node apply_wq_logo.js && pm2 restart all   (затем Ctrl+F5 на экране ведущего)
const fs = require('fs'), path = require('path');
const F = path.join(process.cwd(), 'public/host.js');
if (!fs.existsSync(F)) { console.error('✖ Не найден ' + F + '\nЗапускайте из /opt/quiz'); process.exit(1); }
let host = fs.readFileSync(F, 'utf8');
const fail = m => { console.error('✖ ' + m + '\nНичего не изменено.'); process.exit(1); };
const M = '/* wqlogo_60 */';
if (host.includes(M)) { console.log('Уже установлено.'); process.exit(0); }
if (!/function mainHtml\s*\(/.test(host) || !/(const|let|var)\s+CATS\s*=/.test(host)) fail('В host.js не найдены mainHtml/CATS.');
const BLOCK = String.raw`
/* wqlogo_60 */
(function () {
  var st = document.createElement('style');
  st.textContent = '.wqlogo{display:block;width:84px;height:84px;object-fit:contain;border-radius:20px;filter:drop-shadow(0 8px 14px rgba(0,0,0,.4))}' +
    '.wqico{width:1.2em;height:1.2em;object-fit:contain;border-radius:.28em;vertical-align:-.22em}';
  document.head.appendChild(st);
  var l = document.querySelector('link[rel~="icon"]');
  var src = (l && l.getAttribute('href')) || '/favicon.ico';
  CATS.forEach(function (c) { if (c.id === 'whitequiz') c.emoji = '<img class="wqico" src="' + src + '" alt="">'; });
  var _m = mainHtml;
  mainHtml = function (list, cur) {
    return _m(list, cur).replace(/(<button class="card[^"]*" data-id="wq_[^"]*"[^>]*><div class="emoji">)[\s\S]*?(<\/div>)/g,
      function (m, a, b) { return a + '<img class="wqlogo" src="' + src + '" alt="WHITEQUIZ">' + b; });
  };
})();
`;
const n = host.replace(/\n(menu\(\);\s*)$/, (m, g) => '\n' + BLOCK + '\n' + g);
host = n === host ? host + '\n' + BLOCK : n;
const bak = F + '.bak-wqlogo'; if (!fs.existsSync(bak)) fs.copyFileSync(F, bak);
fs.writeFileSync(F, host);
console.log('✔ Иконка WHITEQUIZ подключена к карточкам и меню. Копия: host.js.bak-wqlogo');
console.log('Перезапуск сервера не нужен, достаточно Ctrl+F5 на экране ведущего.');
