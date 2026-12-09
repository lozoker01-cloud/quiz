#!/usr/bin/env node
// apply_emoji.js — плавающие эмодзи вокруг логотипа на главном экране.
// Запуск:  cd /opt/quiz && node apply_emoji.js   (затем Ctrl+F5 в браузере)
const fs = require('fs'), path = require('path');
const f = path.join(process.cwd(), 'public/host.js');
if (!fs.existsSync(f)) { console.error('Не найден ' + f + '\nЗапускайте из /opt/quiz'); process.exit(1); }
const src = fs.readFileSync(f, 'utf8');
if (src.includes('/* emoji26 */')) { console.log('host.js: эмодзи уже установлены'); process.exit(0); }

const BLOCK = String.raw`
/* emoji26 */
(function () {
  var E = ['🕵️','🎵','🐊','🛡️','🎭','🔍','🎬','🎓','🔥','🏆','🎤','🎧','🧠','🎲','🎮','⭐','🎸','🎹','🎯','🍿'];
  var P = [
    [5,9],[17,6],[30,10],[44,5],[58,9],[71,6],[84,10],[93,19],
    [3,30],[6,48],[3,66],[8,82],
    [22,80],[35,88],[50,82],[64,89],[78,81],[90,86],[93,64],[94,43]
  ];
  var css = [
    '.hm-fl{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:0}',
    '.hm-fl i{position:absolute;display:grid;place-items:center;font-style:normal;width:clamp(44px,5.4vw,84px);height:clamp(44px,5.4vw,84px);font-size:clamp(24px,3.2vw,50px);border-radius:24%;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.14);box-shadow:0 12px 34px rgba(0,0,0,.5);animation:hmfl 6s ease-in-out infinite alternate;will-change:transform}',
    '@keyframes hmfl{from{transform:translateY(0) rotate(var(--r0))}to{transform:translateY(-20px) rotate(var(--r1))}}',
    '.hub.home .logo,.hub.home .homehint{position:relative;z-index:2}',
    '@media (prefers-reduced-motion:reduce){.hm-fl i{animation:none}}'
  ].join('\n');
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  function inject() {
    var home = document.getElementById('home');
    if (!home || home.querySelector('.hm-fl')) return;
    var h = '';
    for (var i = 0; i < P.length; i++) {
      var r0 = (Math.random() * 16 - 8).toFixed(0), r1 = (Math.random() * 16 - 8).toFixed(0);
      h += '<i style="left:' + P[i][0] + '%;top:' + P[i][1] + '%;--r0:' + r0 + 'deg;--r1:' + r1 + 'deg;animation-delay:' + (-Math.random() * 6).toFixed(1) + 's;animation-duration:' + (5 + Math.random() * 4).toFixed(1) + 's">' + E[(i + Math.floor(Math.random() * E.length)) % E.length] + '</i>';
    }
    var box = document.createElement('div'); box.className = 'hm-fl'; box.innerHTML = h;
    home.insertBefore(box, home.firstChild);
  }
  var app = document.getElementById('app');
  if (app) new MutationObserver(inject).observe(app, { childList: true });
  inject();
})();
`;
fs.writeFileSync(f + '.bak-emoji', src);
fs.writeFileSync(f, src + '\n' + BLOCK);
console.log('host.js: эмодзи установлены. Обновите страницу (Ctrl+F5).');
