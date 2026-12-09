/* Запуск: cd /opt/quiz && node apply_update22.js  (потом Ctrl+F5 / обновить страницу на планшете) */
const fs = require('fs');
const f = 'public/host.js';
if (!fs.existsSync(f)) { console.log('Нет файла ' + f + ' — запустите из /opt/quiz'); process.exit(1); }
let t = fs.readFileSync(f, 'utf8');
if (t.includes('/* menu-music-touch */')) { console.log('Уже применено'); process.exit(0); }
const a = `function startMenuMusic() {
  if (mode !== 'menu' || menuMusicOn || !menuBgList || !menuBgList.length) return;
  menuMusicOn = true;
  bgList = menuBgList.slice().sort(() => Math.random() - .5); bgIdx = 0;
  nyBgPlay(0.2);
}
document.addEventListener('pointerdown', startMenuMusic);
document.addEventListener('keydown', startMenuMusic);`;
const b = `/* menu-music-touch */
function startMenuMusic() {
  if (mode !== 'menu' || !menuBgList || !menuBgList.length) return;
  if (menuMusicOn && !bgA.paused) return;
  if (!menuMusicOn) { menuMusicOn = true; bgList = menuBgList.slice().sort(() => Math.random() - .5); bgIdx = 0; }
  bgWanted = true; curBgVol = 0.2; bgA.volume = 0.2;
  if (!bgA.src || bgA.src.startsWith('data:')) nyBgNext(); else bgA.play().catch(() => {});
}
['pointerup', 'touchend', 'click', 'keydown'].forEach(ev => document.addEventListener(ev, startMenuMusic, { passive: true }));`;
if (t.split(a).length !== 2) { console.log('Не найден фрагмент меню-музыки в host.js. Пришлите этот текст.'); process.exit(1); }
fs.copyFileSync(f, f + '.bak22');
fs.writeFileSync(f, t.replace(a, () => b));
console.log('Готово. Обновите страницу на планшете (Ctrl+F5 / обновить) и коснитесь экрана.');
