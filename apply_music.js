#!/usr/bin/env node
// apply_music.js — фоновая музыка играет в меню и в лобби (с QR-кодом), не пропадает после «Назад» и выключается только при старте игры.
// Запуск:  cd /opt/quiz && node apply_music.js   (затем Ctrl+F5)
const fs = require('fs'), path = require('path');
const f = path.join(process.cwd(), 'public/host.js');
if (!fs.existsSync(f)) { console.error('Не найден ' + f + '\nЗапускайте из /opt/quiz'); process.exit(1); }
const src = fs.readFileSync(f, 'utf8');
if (src.includes('/* music30 */')) { console.log('host.js: уже установлено'); process.exit(0); }
for (const need of ['function unlockAudio', 'function startMenuMusic', 'let menuMusicOn', 'function showCatalog', 'const SILENT']) {
  if (!src.includes(need)) { console.error('В host.js не найдено: ' + need + ' — патч не применён'); process.exit(1); }
}

const BLOCK = String.raw`
/* music30 */
(function () {
  /* 1. Нажатие на карточку игры больше не глушит фоновую музыку меню */
  unlockAudio = function () {
    try {
      if (menuMusicOn && bgA.src && !bgA.src.startsWith('data:')) { audio.play().catch(function () {}); return; }
      bgA.src = SILENT; bgA.play().catch(function () {});
      audio.play().catch(function () {});
    } catch (e) {}
  };

  /* 2. Музыка запускается и в меню, и в лобби */
  function wqMusic() {
    if ((mode !== 'menu' && mode !== 'lobby') || !menuBgList || !menuBgList.length) return;
    if (menuMusicOn && !bgA.paused) return;
    if (!menuMusicOn) { menuMusicOn = true; bgList = menuBgList.slice().sort(function () { return Math.random() - .5; }); bgIdx = 0; }
    bgWanted = true; curBgVol = 0.2; bgA.volume = 0.2;
    if (!bgA.src || bgA.src.startsWith('data:')) nyBgNext(); else bgA.play().catch(function () {});
  }
  ['pointerup', 'touchend', 'click', 'keydown'].forEach(function (ev) { document.addEventListener(ev, wqMusic, { passive: true }); });

  /* 3. «Назад» из лобби — без перезагрузки страницы, музыка продолжает играть */
  document.addEventListener('click', function (e) {
    var b = e.target && e.target.closest ? e.target.closest('#back') : null;
    if (!b) return;
    e.preventDefault(); e.stopPropagation();
    try { sessionStorage.removeItem('wq_back'); } catch (x) {}
    try { clearInterval(tInt); } catch (x) {}
    document.body.classList.remove('ny');
    mode = 'menu';
    socket.disconnect(); socket.connect();
    showCatalog(menuCat);
    wqMusic();
  }, true);

  /* 4. Когда игра реально запущена — фоновая музыка меню выключается */
  ['intro', 'bstate', 'wstate', 'mstate', 'cstate', 'dstate'].forEach(function (ev) {
    socket.on(ev, function () {
      if (menuMusicOn) { menuMusicOn = false; bgWanted = false; try { bgA.pause(); } catch (x) {} }
    });
  });
})();
`;
fs.writeFileSync(f + '.bak-music', src);
fs.writeFileSync(f, src + '\n' + BLOCK);
console.log('host.js: готово. Обновите страницу (Ctrl+F5).');
