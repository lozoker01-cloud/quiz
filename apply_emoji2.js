#!/usr/bin/env node
// apply_emoji2.js — заменяет россыпь эмодзи на 4 больших значка по углам главного экрана, без рамок.
// Запуск:  cd /opt/quiz && node apply_emoji2.js   (затем Ctrl+F5)
const fs = require('fs'), path = require('path');
const f = path.join(process.cwd(), 'public/host.js');
if (!fs.existsSync(f)) { console.error('Не найден ' + f + '\nЗапускайте из /opt/quiz'); process.exit(1); }
let src = fs.readFileSync(f, 'utf8');
if (src.includes('/* emoji27 */')) { console.log('host.js: уже установлено'); process.exit(0); }
fs.writeFileSync(f + '.bak-emoji2', src);

const i0 = src.indexOf('/* emoji26 */');
if (i0 >= 0) {
  const end = '})();\n';
  const i1 = src.indexOf(end, i0);
  if (i1 < 0) { console.error('Не удалось найти конец старого блока эмодзи'); process.exit(1); }
  src = src.slice(0, i0) + src.slice(i1 + end.length);
  console.log('Старый блок эмодзи удалён');
}

const BLOCK = String.raw`
/* emoji27 */
(function () {
  var ICONS = [
    ['🎵', 'tl'],
    ['🕵️', 'tr'],
    ['🎭', 'bl'],
    ['🏆', 'br']
  ];
  var css = [
    '.hm-c{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:0}',
    '.hm-c i{position:absolute;font-style:normal;line-height:1;font-size:clamp(64px,9vw,150px);filter:drop-shadow(0 18px 30px rgba(0,0,0,.6));animation:hmc 7s ease-in-out infinite alternate;will-change:transform}',
    '.hm-c .tl{left:4%;top:6%;--r0:-10deg;--r1:6deg}',
    '.hm-c .tr{right:4%;top:6%;--r0:8deg;--r1:-6deg;animation-delay:-2s}',
    '.hm-c .bl{left:4%;bottom:7%;--r0:6deg;--r1:-8deg;animation-delay:-4s}',
    '.hm-c .br{right:4%;bottom:7%;--r0:-6deg;--r1:9deg;animation-delay:-1s}',
    '@keyframes hmc{from{transform:translateY(0) rotate(var(--r0))}to{transform:translateY(-16px) rotate(var(--r1))}}',
    '.hub.home .logo,.hub.home .homehint{position:relative;z-index:2}',
    '@media (prefers-reduced-motion:reduce){.hm-c i{animation:none}}'
  ].join('\n');
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  function inject() {
    var home = document.getElementById('home');
    if (!home || home.querySelector('.hm-c')) return;
    var box = document.createElement('div'); box.className = 'hm-c';
    box.innerHTML = ICONS.map(function (x) { return '<i class="' + x[1] + '">' + x[0] + '</i>'; }).join('');
    home.insertBefore(box, home.firstChild);
  }
  var app = document.getElementById('app');
  if (app) new MutationObserver(inject).observe(app, { childList: true });
  inject();
})();
`;
fs.writeFileSync(f, src + '\n' + BLOCK);
console.log('Готово: 4 значка по углам. Обновите страницу (Ctrl+F5).');
