/* Запуск: cd /opt/quiz && node apply_update19.js */
const fs = require('fs');
const f = 'public/host.js';
if (!fs.existsSync(f)) { console.log('Нет файла', f, '— запустите из /opt/quiz'); process.exit(1); }
let t = fs.readFileSync(f, 'utf8');
if (t.includes('/* glass-cards */')) { console.log('Уже применено'); process.exit(0); }
const anchor = 'document.body.insertBefore(d, document.body.firstChild);\n})();';
if (!t.includes('/* bgfx */') || t.split(anchor).length !== 2) { console.log('Сначала примените apply_update18.js (или пришлите этот текст)'); process.exit(1); }
const NEW = String.raw`

/* glass-cards */
(function () {
  const css = [
    '.hub .card{position:relative;overflow:hidden;border:1px solid rgba(255,255,255,.17)!important;',
    'background:linear-gradient(115deg,rgba(255,255,255,.15) 0%,rgba(255,255,255,.04) 26%,rgba(255,255,255,0) 42%),',
    'linear-gradient(150deg,rgba(var(--t),.42) 0%,rgba(22,12,62,.55) 55%,rgba(6,4,24,.80) 100%)!important;',
    '-webkit-backdrop-filter:blur(20px) saturate(150%);backdrop-filter:blur(20px) saturate(150%);',
    'box-shadow:0 18px 48px rgba(0,0,0,.48),inset 0 1px 0 rgba(255,255,255,.24),inset 0 -28px 50px rgba(0,0,0,.28)!important;',
    'transition:transform .28s cubic-bezier(.2,.8,.2,1),border-color .28s,box-shadow .28s,filter .28s}',
    '.hub .card.g0{--t:255,77,141}.hub .card.g1{--t:53,201,255}.hub .card.g2{--t:255,179,71}.hub .card.g3{--t:25,211,162}',
    '.hub .card:hover{transform:translateY(-8px) scale(1.025);border-color:rgba(255,255,255,.4)!important;filter:brightness(1.12);',
    'box-shadow:0 26px 60px rgba(0,0,0,.55),0 0 36px rgba(var(--t),.35),inset 0 1px 0 rgba(255,255,255,.34),inset 0 -28px 50px rgba(0,0,0,.25)!important}',
    '.hub .card:active{transform:translateY(-2px) scale(.99)}',
    '.hub .card .emoji{filter:drop-shadow(0 8px 14px rgba(0,0,0,.4))}',
    '@keyframes fxhue{0%,100%{filter:hue-rotate(-50deg)}50%{filter:hue-rotate(60deg)}}',
    '@keyframes fxp{from{opacity:.1}to{opacity:.9}}',
    '@keyframes fxh1{from{filter:hue-rotate(-70deg)}to{filter:hue-rotate(80deg)}}',
    '@keyframes fxh2{from{filter:hue-rotate(60deg)}to{filter:hue-rotate(-90deg)}}',
    '@keyframes fxh3{from{filter:hue-rotate(-40deg)}to{filter:hue-rotate(110deg)}}',
    '#bgfx{animation:fxbase 70s ease-in-out infinite,fxhue 34s ease-in-out infinite}',
    '.fxb.b1{animation:fxm1 38s ease-in-out infinite alternate,fxp 14s ease-in-out infinite alternate,fxh1 22s ease-in-out infinite alternate}',
    '.fxb.b2{animation:fxm2 44s ease-in-out infinite alternate,fxp 19s ease-in-out infinite alternate-reverse,fxh2 27s ease-in-out infinite alternate}',
    '.fxb.b3{animation:fxm3 52s ease-in-out infinite alternate,fxp 24s ease-in-out infinite alternate,fxh3 31s ease-in-out infinite alternate}',
    '.fxb.b4{animation:fxm4 41s ease-in-out infinite alternate,fxp 16s ease-in-out infinite alternate-reverse,fxh2 25s ease-in-out infinite alternate-reverse}',
    '.fxb.b5{animation:fxm5 47s ease-in-out infinite alternate,fxp 26s ease-in-out infinite alternate,fxh1 29s ease-in-out infinite alternate-reverse}'
  ].join('');
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
})();`;
fs.copyFileSync(f, f + '.bak19');
fs.writeFileSync(f, t.replace(anchor, () => anchor + NEW));
console.log('Готово. Ctrl+F5 в браузере (перезапуск сервера не нужен).');
