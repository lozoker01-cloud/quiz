/* Запуск: cd /opt/quiz && node apply_update23.js  (потом Ctrl+F5 на большом экране) */
const fs = require('fs');
const f = 'public/host.js';
if (!fs.existsSync(f)) { console.log('Нет файла ' + f + ' — запустите из /opt/quiz'); process.exit(1); }
let t = fs.readFileSync(f, 'utf8');
if (t.includes('/* bunker-font */')) { console.log('Уже применено'); process.exit(0); }
const a = "const app = document.getElementById('app');";
if (t.split(a).length !== 2) { console.log('Не найден фрагмент в host.js. Пришлите этот текст.'); process.exit(1); }
const b = a + String.raw`
/* bunker-font */
(function () {
  const st = document.createElement('style');
  st.textContent = '.bk .bk-text{font-size:clamp(20px,2.3vw,36px)!important;line-height:1.35!important}' +
    '.bk .bk-dis,.bk .bk-bun{font-size:clamp(18px,2vw,30px)!important;line-height:1.4!important}' +
    '.bk .bk-top .tag{font-size:clamp(18px,2vw,30px)!important}' +
    '.bk .bk-bar .pill,.bk .bk-bar .cd{font-size:clamp(18px,2vw,30px)!important}' +
    '.bk .bk-head b{font-size:clamp(18px,1.9vw,30px)!important}' +
    '.bk .bk-card{font-size:clamp(16px,1.7vw,26px)!important}' +
    '.bk .chip2{font-size:clamp(16px,1.6vw,24px)!important;line-height:1.3!important;padding:8px 12px!important}' +
    '.bk .chip2 small{font-size:.78em!important}' +
    '.bk .fact,.bk .xbox{font-size:clamp(18px,2vw,30px)!important}';
  document.head.appendChild(st);
})();`;
fs.copyFileSync(f, f + '.bak23');
fs.writeFileSync(f, t.replace(a, () => b));
console.log('Готово. Обновите большой экран (Ctrl+F5).');
