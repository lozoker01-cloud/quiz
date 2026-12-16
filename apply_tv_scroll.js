#!/usr/bin/env node
// apply_tv_scroll.js — прокрутка меню на ТВ (Яндекс Браузер на Умном ТВ от Сбера и похожие): пульт и «мышка» на экране.
// Что делает: 1) стрелки ▲▼ и PageUp/PageDown на пульте прокручивают меню, если браузер сам этого не сделал;
//             2) карточки получают фокус и рамку, чтобы по ним можно было ходить стрелками;
//             3) на экране справа внизу появляются кнопки ▲ ▼ (если меню длиннее экрана) — на них можно нажать пультом;
//             4) высота меню подгоняется под реальный размер окна ТВ.
// Запуск:  cd /opt/quiz && node apply_tv_scroll.js   (перезапуск сервера не нужен, затем обновить страницу на ТВ)
const fs = require('fs'), path = require('path');
const F = path.join(process.cwd(), 'public/host.js');
if (!fs.existsSync(F)) { console.error('✖ Не найден ' + F + '\nЗапускайте из /opt/quiz'); process.exit(1); }
let host = fs.readFileSync(F, 'utf8');
const M = '/* tvscroll_65 */';
if (host.includes(M)) { console.log('Уже установлено.'); process.exit(0); }
const BLOCK = String.raw`
/* tvscroll_65 */
(function () {
  var st = document.createElement('style');
  st.textContent =
    '.hub .card:focus,.hub .card:focus-visible{outline:4px solid #fff!important;outline-offset:3px;box-shadow:0 0 28px rgba(255,255,255,.5)}' +
    '#tvscr{position:fixed;right:18px;bottom:18px;z-index:99999;display:none;flex-direction:column;gap:10px}' +
    '#tvscr button{width:64px;height:64px;border-radius:50%;border:2px solid rgba(255,255,255,.6);background:rgba(20,20,50,.75);color:#fff;font-size:28px;line-height:1;cursor:pointer}' +
    '#tvscr button:focus{outline:4px solid #fff;background:rgba(80,60,200,.9)}';
  document.head.appendChild(st);
  function mainEl() { return document.querySelector('.hub .main'); }
  function sideEl() { return document.querySelector('.hub .side'); }
  function fit() {
    var h = document.querySelector('.hub');
    if (h && window.innerHeight) { h.style.bottom = 'auto'; h.style.height = window.innerHeight + 'px'; }
  }
  function by(dir, frac) {
    var m = mainEl(); if (!m) return;
    var step = frac ? Math.round(m.clientHeight * frac) : 180;
    m.scrollTop = m.scrollTop + dir * step;
  }
  document.addEventListener('keydown', function (e) {
    var m = mainEl(); if (!m) return;
    var dir = 0, frac = 0;
    if (e.keyCode === 40 || e.key === 'ArrowDown') dir = 1;
    else if (e.keyCode === 38 || e.key === 'ArrowUp') dir = -1;
    else if (e.keyCode === 34 || e.key === 'PageDown') { dir = 1; frac = 0.8; }
    else if (e.keyCode === 33 || e.key === 'PageUp') { dir = -1; frac = 0.8; }
    else return;
    var ae = document.activeElement, top = m.scrollTop;
    setTimeout(function () {
      if (document.activeElement === ae && m.scrollTop === top) by(dir, frac);
    }, 70);
  }, true);
  var box = document.createElement('div'); box.id = 'tvscr';
  function mk(txt, dir) {
    var b = document.createElement('button'); b.textContent = txt; b.setAttribute('aria-label', dir > 0 ? 'Вниз' : 'Вверх');
    b.addEventListener('click', function () { by(dir, 0.7); });
    box.appendChild(b);
  }
  mk('▲', -1); mk('▼', 1);
  document.body.appendChild(box);
  function tick() {
    fit();
    var cards = document.querySelectorAll('.hub .card');
    for (var i = 0; i < cards.length; i++) if (!cards[i].hasAttribute('tabindex')) cards[i].setAttribute('tabindex', '0');
    var m = mainEl();
    box.style.display = (m && m.scrollHeight > m.clientHeight + 20) ? 'flex' : 'none';
  }
  setInterval(tick, 600); window.addEventListener('resize', tick); tick();
})();
`;
const n = host.replace(/\n(menu\(\);\s*)$/, (m, g) => '\n' + BLOCK + '\n' + g);
host = n === host ? host + '\n' + BLOCK : n;
const bak = F + '.bak-tvscroll'; if (!fs.existsSync(bak)) fs.copyFileSync(F, bak);
fs.writeFileSync(F, host);
console.log('✔ Прокрутка меню для ТВ добавлена. Копия: host.js.bak-tvscroll');
console.log('Перезапуск сервера не нужен: обновите страницу на ТВ.');
