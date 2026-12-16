#!/usr/bin/env node
// apply_android_scroll.js — исправляет прокрутку меню вниз на Android (карточки квизов перестают «залипать»).
// Что делает: 1) CSS: разрешает вертикальный жест на меню и карточках, добавляет запас снизу;
//             2) запасной вариант в JS: если браузер не прокручивает меню пальцем, меню прокручивается вручную.
// Запуск:  cd /opt/quiz && node apply_android_scroll.js   (перезапуск сервера не нужен, затем Ctrl+F5)
const fs = require('fs'), path = require('path');
const F = path.join(process.cwd(), 'public/host.js');
if (!fs.existsSync(F)) { console.error('✖ Не найден ' + F + '\nЗапускайте из /opt/quiz'); process.exit(1); }
let host = fs.readFileSync(F, 'utf8');
const M = '/* androidscroll_63 */';
if (host.includes(M)) { console.log('Уже установлено.'); process.exit(0); }
const BLOCK = String.raw`
/* androidscroll_63 */
(function () {
  var st = document.createElement('style');
  st.textContent =
    '.hub .main,.hub .side{min-height:0;overflow-x:hidden!important;overflow-y:auto!important;-webkit-overflow-scrolling:touch;overscroll-behavior-y:contain;touch-action:pan-y!important}' +
    '.hub .main *,.hub .side *{touch-action:pan-y!important}' +
    '.hub .main{padding-bottom:calc(120px + env(safe-area-inset-bottom,0px))!important}' +
    '.hub .side{padding-bottom:calc(80px + env(safe-area-inset-bottom,0px))!important}' +
    '.hub .main .card{-webkit-tap-highlight-color:transparent}';
  document.head.appendChild(st);
  var el = null, y0 = 0, s0 = 0, manual = false;
  function scroller(t) { return t && t.closest ? t.closest('.hub .main, .hub .side') : null; }
  document.addEventListener('touchstart', function (e) {
    el = e.touches.length === 1 ? scroller(e.target) : null;
    if (!el) return;
    y0 = e.touches[0].clientY; s0 = el.scrollTop; manual = false;
  }, { passive: true });
  document.addEventListener('touchmove', function (e) {
    if (!el) return;
    var dy = y0 - e.touches[0].clientY;
    if (!manual && Math.abs(dy) > 40 && el.scrollHeight > el.clientHeight + 2 && el.scrollTop === s0) manual = true;
    if (manual) el.scrollTop = s0 + dy;
  }, { passive: true });
  document.addEventListener('touchend', function () { el = null; manual = false; }, { passive: true });
  document.addEventListener('touchcancel', function () { el = null; manual = false; }, { passive: true });
})();
`;
const n = host.replace(/\n(menu\(\);\s*)$/, (m, g) => '\n' + BLOCK + '\n' + g);
host = n === host ? host + '\n' + BLOCK : n;
const bak = F + '.bak-androidscroll'; if (!fs.existsSync(bak)) fs.copyFileSync(F, bak);
fs.writeFileSync(F, host);
console.log('✔ Прокрутка меню на Android исправлена. Копия: host.js.bak-androidscroll');
console.log('Перезапуск сервера не нужен, достаточно Ctrl+F5 (на планшете или телефоне — обновить страницу).');
