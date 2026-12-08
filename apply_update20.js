/* Запуск: cd /opt/quiz && node apply_update20.js */
const fs = require('fs');
for (const f of ['public/host.js', 'whoami.js']) if (!fs.existsSync(f)) { console.log('Нет файла', f, '— запустите из /opt/quiz'); process.exit(1); }
let h = fs.readFileSync('public/host.js', 'utf8');
let w = fs.readFileSync('whoami.js', 'utf8');
if (h.includes('/* glass2 */') || w.includes('wTime')) { console.log('Уже применено'); process.exit(0); }

const H = [
  ['<div class="err" id="lerr"></div>',
   "${res.kind === 'whoami' ? '<div class=\"tpick\"><div class=\"tl\">⏱ Время на раунд</div>' + [5, 10, 15, 20, 30, 45, 60].map(m => '<button class=\"tchip' + (m === 15 ? ' on' : '') + '\" data-m=\"' + m + '\">' + m + ' мин</button>').join('') + '</div>' : ''}<div class=\"err\" id=\"lerr\"></div>"],
  ["document.getElementById('start').onclick = () => socket.emit('host:start');",
   "document.getElementById('start').onclick = () => socket.emit('host:start');\n    if (res.kind === 'whoami') { const chips = document.querySelectorAll('.tchip'); chips.forEach(c => c.onclick = () => { chips.forEach(x => x.classList.remove('on')); c.classList.add('on'); socket.emit('w:time', +c.dataset.m); }); socket.emit('w:time', 15); }"],
  ['const socket = io();', 'const socket = io();\n' + String.raw`/* glass2 */
(function () {
  const css = [
    '.hub .main .card.g0{--t:255,77,141}.hub .main .card.g1{--t:53,201,255}.hub .main .card.g2{--t:255,179,71}.hub .main .card.g3{--t:25,211,162}',
    '.hub .main .card{position:relative;overflow:hidden;border:1px solid rgba(255,255,255,.14)!important;',
    'background:linear-gradient(120deg,rgba(255,255,255,.10) 0%,rgba(255,255,255,.02) 30%,rgba(255,255,255,0) 45%),',
    'linear-gradient(150deg,rgba(var(--t),.20) 0%,rgba(14,9,40,.34) 55%,rgba(4,3,16,.50) 100%)!important;',
    '-webkit-backdrop-filter:blur(26px) saturate(165%);backdrop-filter:blur(26px) saturate(165%);',
    'box-shadow:0 16px 44px rgba(0,0,0,.40),inset 0 1px 0 rgba(255,255,255,.20),inset 0 -24px 44px rgba(0,0,0,.18)!important;',
    'transition:transform .28s cubic-bezier(.2,.8,.2,1),border-color .28s,box-shadow .28s,background .28s}',
    '.hub .main .card:hover{transform:translateY(-8px) scale(1.025);border-color:rgba(255,255,255,.34)!important;',
    'background:linear-gradient(120deg,rgba(255,255,255,.14) 0%,rgba(255,255,255,.03) 30%,rgba(255,255,255,0) 45%),',
    'linear-gradient(150deg,rgba(var(--t),.30) 0%,rgba(14,9,40,.34) 55%,rgba(4,3,16,.48) 100%)!important;',
    'box-shadow:0 24px 56px rgba(0,0,0,.5),0 0 34px rgba(var(--t),.28),inset 0 1px 0 rgba(255,255,255,.3)!important}',
    '.hub .main .card .emoji{filter:drop-shadow(0 8px 14px rgba(0,0,0,.4))}',
    '.tpick{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:14px 0}',
    '.tpick .tl{width:100%;font-weight:700;opacity:.85;margin-bottom:2px}',
    '.tchip{font:inherit;color:#fff;padding:9px 16px;border-radius:14px;cursor:pointer;border:1px solid rgba(255,255,255,.2);',
    'background:rgba(255,255,255,.08);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);transition:all .2s}',
    '.tchip:hover{background:rgba(255,255,255,.16)}',
    '.tchip.on{background:linear-gradient(135deg,rgba(255,196,60,.42),rgba(184,102,255,.42));border-color:rgba(255,255,255,.5);box-shadow:0 6px 20px rgba(0,0,0,.35)}'
  ].join('');
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
})();`]
];
const W = [
  ["r.w = { phase: 'play', endsAt: Date.now() + TIME, solvedCount: 0 };", "const T = r.wTime || TIME;\n    r.w = { phase: 'play', endsAt: Date.now() + T, solvedCount: 0 };"],
  ['later(r, TIME, () => end(r));', 'later(r, T, () => end(r));'],
  ['  function attach(s, rooms) {', "  function attach(s, rooms) {\n    s.on('w:time', min => { const r = rooms[s.data.code]; if (r && r.kind === 'whoami' && s.data.host && r.phase === 'lobby') r.wTime = Math.max(1, Math.min(120, Math.round(+min) || 15)) * 60000; });"]
];
let bad = false;
function run(t, list, name) {
  for (const [a, b] of list) {
    const n = t.split(a).length - 1;
    if (n !== 1) { console.log(name + ': не найдено (' + n + '):', a.slice(0, 50)); bad = true; } else t = t.replace(a, () => b);
  }
  return t;
}
h = run(h, H, 'host.js'); w = run(w, W, 'whoami.js');
if (bad) { console.log('Ничего не записано. Пришлите этот текст.'); process.exit(1); }
fs.copyFileSync('public/host.js', 'public/host.js.bak20'); fs.copyFileSync('whoami.js', 'whoami.js.bak20');
fs.writeFileSync('public/host.js', h); fs.writeFileSync('whoami.js', w);
console.log('Готово. Перезапустите сервер (bash /opt/quiz/deploy.sh или ваш способ), затем Ctrl+F5.');
