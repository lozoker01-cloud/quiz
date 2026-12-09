/* Запуск: cd /opt/quiz && node apply_update24.js, затем перезапуск сервера и Ctrl+F5 */
const fs = require('fs');
for (const f of ['server.js', 'public/host.js', 'public/play.js']) if (!fs.existsSync(f)) { console.log('Нет файла ' + f + ' — запустите из /opt/quiz'); process.exit(1); }
let sv = fs.readFileSync('server.js', 'utf8'), hs = fs.readFileSync('public/host.js', 'utf8'), pl = fs.readFileSync('public/play.js', 'utf8');
if (sv.includes('/* stability24 */')) { console.log('Уже применено'); process.exit(0); }

const SV = [["const rooms = {};", `/* stability24 */
process.on('uncaughtException', e => console.error('uncaughtException:', e && e.stack || e));
process.on('unhandledRejection', e => console.error('unhandledRejection:', e && e.stack || e));
const rooms = {};`]];
const HS = [["socket.on('closed', () => location.reload());", String.raw`/* stability24 */
(function () {
  const st = document.createElement('style');
  st.textContent = 'body.gx-lite #bgfx,body.gx-lite .fxb{animation:none!important;filter:none!important;will-change:auto!important}' +
    'body.gx-lite .fxb{opacity:.45!important}' +
    'body.gx-lite *{-webkit-backdrop-filter:none!important;backdrop-filter:none!important}';
  document.head.appendChild(st);
  setInterval(() => { document.body.classList.toggle('gx-lite', typeof mode !== 'undefined' && mode !== 'menu' && mode !== 'lobby'); }, 800);
})();

socket.on('closed', () => location.reload());`]];
const PS = [["socket.on('closed', () => { me = null; GM = null; joinForm('Игра закрыта хостом'); });", String.raw`/* stability24 */
(function () {
  let lock = null;
  const get = async () => { try { if (navigator.wakeLock && document.visibilityState === 'visible' && !lock) { lock = await navigator.wakeLock.request('screen'); lock.addEventListener('release', () => { lock = null; }); } } catch (e) {} };
  ['pointerup', 'touchend', 'click'].forEach(ev => document.addEventListener(ev, get, { passive: true }));
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') { get(); if (!socket.connected) socket.connect(); } });
})();

socket.on('closed', () => { me = null; GM = null; joinForm('Игра закрыта хостом'); });`]];
let bad = false;
function run(t, list, name) { for (const [a, b] of list) { const n = t.split(a).length - 1; if (n !== 1) { console.log(name + ': не найден фрагмент (' + n + '): ' + a.slice(0, 60)); bad = true; } else t = t.replace(a, () => b); } return t; }
sv = run(sv, SV, 'server.js'); hs = run(hs, HS, 'host.js'); pl = run(pl, PS, 'play.js');
if (bad) { console.log('Ничего не записано. Пришлите этот вывод.'); process.exit(1); }
for (const f of ['server.js', 'public/host.js', 'public/play.js']) fs.copyFileSync(f, f + '.bak24');
fs.writeFileSync('server.js', sv); fs.writeFileSync('public/host.js', hs); fs.writeFileSync('public/play.js', pl);
console.log('Готово. Перезапустите сервер (pm2 restart quiz) и обновите страницы.');
