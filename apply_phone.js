#!/usr/bin/env node
// apply_phone.js — новый интерфейс телефона при входе по QR-коду: название WHITEQUIZ вместо PartyQuiz,
// анимированный фон, стеклянные карточки, цветные кнопки ответов, аккуратный таймер.
// Запуск:  cd /opt/quiz && node apply_phone.js   (затем Ctrl+F5 на телефоне; перезапуск сервера не нужен)
const fs = require('fs'), path = require('path');
const pub = path.join(process.cwd(), 'public');
const fPlay = path.join(pub, 'play.js');
if (!fs.existsSync(fPlay)) { console.error('Не найден ' + fPlay + '\nЗапускайте из /opt/quiz'); process.exit(1); }

// 1) HTML-страницы: название вкладки и любые упоминания PartyQuiz
let htmlDone = 0;
for (const name of fs.readdirSync(pub)) {
  if (!/\.html?$/i.test(name)) continue;
  const f = path.join(pub, name), h = fs.readFileSync(f, 'utf8');
  if (!/Party\s?Quiz/i.test(h)) continue;
  fs.writeFileSync(f + '.bak-phone', h);
  fs.writeFileSync(f, h.replace(/Party\s?Quiz/gi, 'WHITEQUIZ'));
  console.log(name + ': PartyQuiz → WHITEQUIZ'); htmlDone++;
}
if (!htmlDone) console.log('HTML: упоминаний PartyQuiz не найдено (название заменится скриптом на телефоне)');

// 2) play.js: заменяем PartyQuiz в самом коде и добавляем новое оформление
let play = fs.readFileSync(fPlay, 'utf8');
if (play.includes('/* phone39 */')) { console.log('play.js: уже установлено'); process.exit(0); }
fs.writeFileSync(fPlay + '.bak-phone', play);
play = play.replace(/Party\s?Quiz/gi, 'WHITEQUIZ');
const BLOCK = String.raw`
/* phone39 */
(function () {
  document.title = 'WHITEQUIZ';
  var css = [
    '#pbg{position:fixed;inset:0;z-index:0;overflow:hidden;pointer-events:none;background:linear-gradient(120deg,#2a0f6b,#0c0a2e,#4a1260,#0a2a52,#1d0b4e);background-size:300% 300%;animation:pbase 60s ease-in-out infinite}',
    '#pbg i{position:absolute;width:80vmax;height:80vmax;border-radius:50%;background:radial-gradient(circle,var(--c),transparent 68%);opacity:.42;will-change:transform}',
    '#pbg i:nth-child(1){--c:#ff4d8d;left:-30vw;top:-25vh;animation:pm1 40s ease-in-out infinite alternate}',
    '#pbg i:nth-child(2){--c:#35c9ff;right:-35vw;top:10vh;animation:pm2 46s ease-in-out infinite alternate}',
    '#pbg i:nth-child(3){--c:#ffb347;left:10vw;bottom:-40vh;animation:pm3 52s ease-in-out infinite alternate}',
    '@keyframes pbase{0%,100%{background-position:0 50%}50%{background-position:100% 50%}}',
    '@keyframes pm1{to{transform:translate(45vw,30vh) scale(1.2)}}@keyframes pm2{to{transform:translate(-40vw,40vh) scale(.85)}}@keyframes pm3{to{transform:translate(35vw,-35vh) scale(1.25)}}',
    'body.ny #pbg{display:none}',
    '#app{position:relative;z-index:1}',
    /* логотип на экране входа */
    '.wq-brand{margin:6px 0 14px!important;text-align:center;line-height:1}',
    '.wq-brand .wq-row{display:flex;justify-content:center;gap:14px;font-size:30px;filter:drop-shadow(0 4px 8px rgba(0,0,0,.45))}',
    '.wq-brand .wq-row span{animation:wqf 3.2s ease-in-out infinite}.wq-brand .wq-row span:nth-child(2){animation-delay:.5s}.wq-brand .wq-row span:nth-child(3){animation-delay:1s}',
    '.wq-brand .wq-word{font-size:clamp(36px,12vw,60px);font-weight:900;letter-spacing:.03em;margin:6px 0;background:linear-gradient(90deg,#ff4d8d,#ffd23f,#35c9ff);-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent;text-shadow:none;filter:drop-shadow(0 4px 14px rgba(255,77,141,.45))}',
    '@keyframes wqf{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}',
    /* карточки и элементы (кроме новогоднего режима) */
    'body:not(.ny){background:#0c0a2e!important;color:#fff}',
    'body:not(.ny) .pform{max-width:520px;margin:12px auto!important;padding:22px 18px!important;border-radius:26px!important;background:linear-gradient(150deg,rgba(255,255,255,.13),rgba(255,255,255,.04))!important;border:1px solid rgba(255,255,255,.18)!important;-webkit-backdrop-filter:blur(18px);backdrop-filter:blur(18px);box-shadow:0 18px 48px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.2)!important}',
    'body:not(.ny) .pform input{background:rgba(255,255,255,.1)!important;border:1px solid rgba(255,255,255,.28)!important;border-radius:16px!important;color:#fff!important;padding:14px 16px!important;font-size:18px!important;box-sizing:border-box}',
    'body:not(.ny) .pform input::placeholder{color:rgba(255,255,255,.55)}',
    'body:not(.ny) .btn{background:linear-gradient(135deg,#ff4d8d,#8a3ffc)!important;border:0!important;border-radius:18px!important;color:#fff!important;font-weight:800!important;box-shadow:0 10px 28px rgba(138,63,252,.42)!important}',
    'body:not(.ny) .btn.ghost{background:rgba(255,255,255,.1)!important;box-shadow:none!important;border:1px solid rgba(255,255,255,.25)!important}',
    'body:not(.ny) .avgrid{display:grid!important;grid-template-columns:repeat(6,1fr);gap:8px;margin:12px 0}',
    'body:not(.ny) .avb{border-radius:14px!important;background:rgba(255,255,255,.1)!important;border:2px solid transparent!important;padding:6px 0!important;font-size:26px!important;line-height:1.2;transition:transform .15s,border-color .15s}',
    'body:not(.ny) .avb.sel{border-color:#ffd23f!important;background:rgba(255,210,63,.22)!important;transform:scale(1.1)}',
    'body:not(.ny) .pgrid{display:grid!important;grid-template-columns:1fr 1fr;gap:12px}',
    'body:not(.ny) .pbtn{min-height:104px;border-radius:22px!important;border:1px solid rgba(255,255,255,.28)!important;color:#fff!important;font-size:18px!important;font-weight:700!important;box-shadow:0 10px 26px rgba(0,0,0,.35)!important;background:linear-gradient(150deg,rgba(var(--t),.9),rgba(var(--t),.45))!important}',
    'body:not(.ny) .pbtn.c0{--t:255,77,141}body:not(.ny) .pbtn.c1{--t:53,201,255}body:not(.ny) .pbtn.c2{--t:255,179,71}body:not(.ny) .pbtn.c3{--t:25,211,162}',
    'body:not(.ny) .tbar{height:10px!important;border-radius:99px!important;background:rgba(255,255,255,.16)!important;overflow:hidden}',
    'body:not(.ny) #ptb{background:linear-gradient(90deg,#19d3a2,#ffd23f,#ff4d8d)!important;border-radius:99px}',
    'body:not(.ny) .pill{border-radius:99px!important;padding:6px 14px!important;background:rgba(255,255,255,.14)!important;border:1px solid rgba(255,255,255,.22)!important}',
    'body:not(.ny) .xbox{border-radius:18px!important;background:rgba(255,255,255,.1)!important;border:1px solid rgba(255,255,255,.18)!important}',
    '.cd.sm,#nycd{display:inline-flex!important;width:auto!important;height:auto!important;min-width:110px;padding:.15em .7em!important;border-radius:999px!important;align-items:center;justify-content:center;font-variant-numeric:tabular-nums;white-space:nowrap;box-sizing:border-box}'
  ].join('');
  var st = document.createElement('style'); st.id = 'phone39css'; st.textContent = css; document.head.appendChild(st);
  var bg = document.createElement('div'); bg.id = 'pbg'; bg.innerHTML = '<i></i><i></i><i></i>';
  document.body.insertBefore(bg, document.body.firstChild);
  var meta = document.querySelector('meta[name=theme-color]');
  if (!meta) { meta = document.createElement('meta'); meta.name = 'theme-color'; document.head.appendChild(meta); }
  meta.content = '#0c0a2e';

  function decorate() {
    var hs = document.querySelectorAll('h1.logo');
    for (var i = 0; i < hs.length; i++) {
      var h = hs[i];
      if (h.dataset.wq) continue;
      if (/Party\s?Quiz|WHITEQUIZ/i.test(h.textContent)) {
        h.dataset.wq = '1'; h.className = 'wq-brand';
        h.innerHTML = '<div class="wq-row"><span>🎵</span><span>🎬</span><span>🎤</span></div><div class="wq-word">WHITEQUIZ</div><div class="wq-row"><span>🎲</span><span>🏆</span><span>🎧</span></div>';
      }
    }
    if (document.title !== 'WHITEQUIZ') document.title = 'WHITEQUIZ';
  }
  new MutationObserver(decorate).observe(document.body, { childList: true, subtree: true });
  decorate();
})();
`;
fs.writeFileSync(fPlay, play + '\n' + BLOCK);
console.log('play.js: новое оформление телефона установлено');
console.log('\nГотово. Обновите страницу на телефоне (потяните вниз или Ctrl+F5).');
