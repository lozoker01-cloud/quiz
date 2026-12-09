#!/usr/bin/env node
// apply_nav.js — 1) «Назад»/«В меню» ведут в каталог игр, 2) убирает разноцветный фон-вспышку, 3) заставка при входе на сайт.
// Запуск:  cd /opt/quiz && node apply_nav.js   (затем Ctrl+F5)
const fs = require('fs'), path = require('path');
const f = path.join(process.cwd(), 'public/host.js');
if (!fs.existsSync(f)) { console.error('Не найден ' + f + '\nЗапускайте из /opt/quiz'); process.exit(1); }
const src = fs.readFileSync(f, 'utf8');
if (src.includes('/* nav28 */')) { console.log('host.js: уже установлено'); process.exit(0); }
if (!/function showHome\s*\(/.test(src) || !/function showCatalog\s*\(/.test(src)) { console.error('В host.js не найдены showHome/showCatalog — патч не применён'); process.exit(1); }

const BLOCK = String.raw`
/* nav28 */
(function () {
  var SS; try { SS = window.sessionStorage; } catch (e) { SS = null; }
  function get(k) { try { return SS ? SS.getItem(k) : null; } catch (e) { return null; } }
  function set(k, v) { try { if (SS) SS.setItem(k, v); } catch (e) {} }
  function del(k) { try { if (SS) SS.removeItem(k); } catch (e) {} }

  /* 1. «Назад» и кнопки с перезагрузкой возвращают в каталог, а не на главный экран */
  document.addEventListener('click', function (e) {
    var t = e.target && e.target.closest ? e.target.closest('#back, [onclick*="location.reload"]') : null;
    if (!t) return;
    set('wq_back', '1');
    set('wq_cat', (typeof menuCat !== 'undefined' && menuCat) ? menuCat : 'all');
  }, true);
  var cameBack = get('wq_back') === '1';
  var origHome = showHome;
  showHome = function () {
    if (get('wq_back') === '1') {
      del('wq_back');
      return showCatalog(get('wq_cat') || 'all');
    }
    return origHome.apply(this, arguments);
  };

  /* 2. Никакого разноцветного фона: старый фон отключён, база тёмная */
  var css = [
    'body:not(.ny) #bgfx{display:none!important}',
    'html,body:not(.ny){background:#050206!important}',

    /* 3. Заставка */
    '#wqsplash{position:fixed;inset:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:24px;background:radial-gradient(900px 520px at 50% 0%,rgba(255,60,60,.22),transparent 65%),radial-gradient(800px 480px at 50% 110%,rgba(255,110,40,.25),transparent 65%),#050206;color:#fff;font-family:inherit;transition:opacity .6s ease,transform .6s ease;cursor:pointer}',
    '#wqsplash.out{opacity:0;transform:scale(1.04);pointer-events:none}',
    '#wqsplash .sp-logo{font-weight:900;font-size:clamp(48px,11vw,190px);letter-spacing:-.02em;line-height:1;background:linear-gradient(180deg,#fff 30%,#70707a);-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent;filter:drop-shadow(0 0 40px rgba(255,60,60,.35));animation:spin 1s ease both}',
    '#wqsplash .sp-msg{margin-top:38px;min-height:1.4em;font-size:clamp(20px,2.8vw,40px);font-weight:700;letter-spacing:.01em;animation:spmsg .5s ease both}',
    '#wqsplash .sp-bar{margin-top:26px;width:min(520px,70vw);height:8px;border-radius:9px;background:rgba(255,255,255,.12);overflow:hidden}',
    '#wqsplash .sp-bar b{display:block;height:100%;width:0;border-radius:9px;background:linear-gradient(90deg,#ff1a3a,#ff8a30);box-shadow:0 0 18px #ff3a1a;animation:spfill 4.2s cubic-bezier(.3,.7,.3,1) forwards}',
    '#wqsplash .sp-hint{position:absolute;left:0;right:0;bottom:7vh;padding:0 24px;font-size:clamp(14px,1.7vw,24px);color:rgba(255,255,255,.65);letter-spacing:.02em}',
    '#wqsplash .sp-em{position:absolute;bottom:-12px;border-radius:50%;background:#ff8a30;box-shadow:0 0 14px 5px #ff3a00;animation:sprise 7s linear infinite;pointer-events:none}',
    '@keyframes spfill{to{width:100%}}',
    '@keyframes spmsg{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}',
    '@keyframes spin{from{opacity:0;transform:scale(.94)}to{opacity:1;transform:none}}',
    '@keyframes sprise{to{transform:translateY(-105vh) translateX(40px);opacity:0}}'
  ].join('\n');
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  if (cameBack) return;

  var MSG = [
    'Готовим телефоны игроков…',
    'Настраиваем таймеры и очки…',
    'Подбираем музыку и вопросы…',
    'Раскладываем карточки игр…',
    'Проверяем связь с сервером…',
    'Всё готово — играем!'
  ];
  var el = document.createElement('div'); el.id = 'wqsplash';
  var em = '', i;
  for (i = 0; i < 14; i++) em += '<span class="sp-em" style="left:' + (Math.random() * 100).toFixed(1) + '%;width:' + (3 + Math.random() * 6).toFixed(1) + 'px;height:' + (3 + Math.random() * 6).toFixed(1) + 'px;animation-delay:' + (-Math.random() * 7).toFixed(1) + 's;animation-duration:' + (5 + Math.random() * 5).toFixed(1) + 's"></span>';
  el.innerHTML = em + '<div class="sp-logo">WHITEQUIZ</div><div class="sp-msg" id="spmsg">' + MSG[0] + '</div><div class="sp-bar"><b></b></div>' +
    '<div class="sp-hint">Приготовьте телефоны: чтобы подключиться, нужно отсканировать QR-код камерой и ввести имя</div>';
  document.body.appendChild(el);

  var n = 0, done = false;
  var tm = setInterval(function () {
    n++;
    if (n >= MSG.length) { clearInterval(tm); return; }
    var m = document.getElementById('spmsg');
    if (m) { m.textContent = MSG[n]; m.style.animation = 'none'; void m.offsetWidth; m.style.animation = 'spmsg .5s ease both'; }
  }, 800);
  function close() {
    if (done) return; done = true; clearInterval(tm);
    el.classList.add('out');
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 700);
  }
  setTimeout(close, 4600);
  setTimeout(function () { el.addEventListener('click', close); }, 1500);
})();
`;
fs.writeFileSync(f + '.bak-nav', src);
fs.writeFileSync(f, src + '\n' + BLOCK);
console.log('host.js: готово. Обновите страницу (Ctrl+F5).');
