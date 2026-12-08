/* Запуск: cd /opt/quiz && node apply_update18.js */
const fs = require('fs');
const f = 'public/host.js';
if (!fs.existsSync(f)) { console.log('Нет файла', f, '— запустите из /opt/quiz'); process.exit(1); }
let t = fs.readFileSync(f, 'utf8');
if (t.includes('/* bgfx */')) { console.log('Уже применено'); process.exit(0); }
const anchor = 'const socket = io();';
if (t.split(anchor).length !== 2) { console.log('Не нашёл нужное место в host.js. Пришлите этот текст.'); process.exit(1); }
const NEW = String.raw`
/* bgfx */
(function () {
  const css = [
    '#bgfx{position:fixed;inset:0;z-index:0;overflow:hidden;pointer-events:none;',
    'background:linear-gradient(120deg,#2a0f6b,#0c0a2e,#4a1260,#0a2a52,#1d0b4e);background-size:300% 300%;',
    'animation:fxbase 70s ease-in-out infinite,fxhue 50s ease-in-out infinite}',
    'body.ny #bgfx{display:none}',
    '#app{position:relative;z-index:1}',
    'body::before,body::after{display:none!important}',
    '.fxb{position:absolute;width:62vmax;height:62vmax;border-radius:50%;will-change:transform,opacity;',
    'background:radial-gradient(circle at 50% 50%,var(--c) 0%,transparent 68%)}',
    '.fxb.b1{--c:#ff4d8d;left:-15vw;top:-20vh;animation:fxm1 38s ease-in-out infinite alternate,fxp 17s ease-in-out infinite alternate}',
    '.fxb.b2{--c:#35c9ff;right:-20vw;top:5vh;animation:fxm2 44s ease-in-out infinite alternate,fxp 23s ease-in-out infinite alternate-reverse}',
    '.fxb.b3{--c:#ffb347;left:20vw;bottom:-30vh;animation:fxm3 52s ease-in-out infinite alternate,fxp 29s ease-in-out infinite alternate}',
    '.fxb.b4{--c:#8a5bff;left:35vw;top:-25vh;animation:fxm4 41s ease-in-out infinite alternate,fxp 19s ease-in-out infinite alternate-reverse}',
    '.fxb.b5{--c:#19d3a2;right:-10vw;bottom:-25vh;animation:fxm5 47s ease-in-out infinite alternate,fxp 31s ease-in-out infinite alternate}',
    '@keyframes fxbase{0%,100%{background-position:0% 50%}50%{background-position:100% 50%}}',
    '@keyframes fxhue{0%,100%{filter:hue-rotate(-22deg)}50%{filter:hue-rotate(26deg)}}',
    '@keyframes fxp{from{opacity:.25}to{opacity:.7}}',
    '@keyframes fxm1{from{transform:translate(0,0) scale(1)}to{transform:translate(55vw,38vh) scale(1.25)}}',
    '@keyframes fxm2{from{transform:translate(0,0) scale(1.1)}to{transform:translate(-50vw,45vh) scale(.85)}}',
    '@keyframes fxm3{from{transform:translate(0,0) scale(.9)}to{transform:translate(45vw,-40vh) scale(1.2)}}',
    '@keyframes fxm4{from{transform:translate(-20vw,0) scale(1)}to{transform:translate(30vw,60vh) scale(1.3)}}',
    '@keyframes fxm5{from{transform:translate(0,0) scale(1.2)}to{transform:translate(-55vw,-35vh) scale(.9)}}'
  ].join('');
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  const d = document.createElement('div'); d.id = 'bgfx';
  d.innerHTML = '<div class="fxb b1"></div><div class="fxb b2"></div><div class="fxb b3"></div><div class="fxb b4"></div><div class="fxb b5"></div>';
  document.body.insertBefore(d, document.body.firstChild);
})();
`;
fs.copyFileSync(f, f + '.bak18');
fs.writeFileSync(f, t.replace(anchor, () => anchor + NEW));
console.log('Готово. Ctrl+F5 в браузере (перезапуск сервера не нужен).');
