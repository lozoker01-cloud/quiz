#!/usr/bin/env node
// apply_poster.js — меню-каталог в стиле «Постеры» (Mono Pro): чёрный фон, афишные карточки.
// Запуск:  cd /opt/quiz && node apply_poster.js
const fs = require('fs'), path = require('path');
const f = path.join(process.cwd(), 'public/host.js');
if (!fs.existsSync(f)) { console.error('Не найден ' + f + '\nЗапускайте из /opt/quiz'); process.exit(1); }
const src = fs.readFileSync(f, 'utf8');
if (src.includes('/* poster26 */')) { console.log('host.js: меню-постеры уже установлены'); process.exit(0); }

const BLOCK = String.raw`
/* poster26 */
(function () {
  var css = [
    '.hub{background:radial-gradient(900px 500px at 50% -15%,rgba(255,255,255,.11),transparent 65%),radial-gradient(700px 400px at 100% 100%,rgba(255,255,255,.05),transparent 60%),#050506!important}',
    '.hub .logo{background:linear-gradient(180deg,#fff 30%,#70707a)!important;-webkit-background-clip:text!important;background-clip:text!important;color:transparent!important;-webkit-text-fill-color:transparent!important}',
    '.hub .side{background:rgba(10,10,12,.92)!important;border-right:1px solid #232328!important;box-shadow:none!important}',
    '.hub .cat{color:#8b8b93!important;border-color:transparent!important}',
    '.hub .cat:hover{background:#141417!important;color:#fff!important}',
    '.hub .cat.on{background:#fff!important;color:#000!important;border-color:#fff!important;box-shadow:none!important}',
    '.hub .cat.on small{opacity:.6}',
    '.hub .main h2.ct{letter-spacing:-.03em}',
    '.hub .main .cards{grid-template-columns:repeat(auto-fill,minmax(300px,1fr))!important;gap:20px!important;counter-reset:pc}',
    '.hub .main .cards .card{counter-increment:pc;position:relative;overflow:hidden;min-height:250px;display:flex!important;flex-direction:column;align-items:flex-start!important;justify-content:flex-end;text-align:left!important;padding:26px!important;border-radius:22px!important;background:#0d0d10!important;border:1px solid #232328!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;filter:none!important}',
    '.hub .main .cards .card::before{content:counter(pc,decimal-leading-zero);position:absolute;top:22px;left:26px;font:500 13px ui-monospace,Menlo,Consolas,monospace;color:#8b8b93;background:none;inset:auto auto auto 26px;top:22px}',
    '.hub .main .cards .card::after{display:none!important}',
    '.hub .main .cards .card .emoji{position:absolute!important;right:-14px;bottom:34px;font-size:150px!important;line-height:1;opacity:.17;filter:none!important;transition:opacity .4s,transform .4s;margin:0!important;pointer-events:none}',
    '.hub .main .cards .card:hover .emoji{opacity:.38;transform:scale(1.12) rotate(-6deg)}',
    '.hub .main .cards .card h2{position:relative;text-align:left!important;font-size:clamp(22px,2vw,28px)!important;text-transform:uppercase;letter-spacing:-.03em;line-height:1.05;margin:0 0 8px!important}',
    '.hub .main .cards .card p{position:relative;text-align:left!important;max-width:78%;color:#9a9aa2!important;font-size:clamp(13px,1.2vw,15px)!important;line-height:1.45;margin:0 0 14px!important}',
    '.hub .main .cards .card small{position:relative;display:block;width:100%;text-align:left;border-top:1px solid #232328;padding-top:12px;font:500 11px ui-monospace,Menlo,Consolas,monospace!important;letter-spacing:.06em;text-transform:uppercase;color:#8b8b93!important}',
    '.hub .main .cards .card:hover{transform:translateY(-6px) !important;border-color:#4a4a52!important;background:#0d0d10!important;box-shadow:0 26px 60px rgba(0,0,0,.6)!important}',
    '.hub .main .cards .card:active{transform:translateY(-2px) !important}'
  ].join('\n');
  var st = document.createElement('style'); st.id = 'poster26css'; st.textContent = css; document.head.appendChild(st);
})();
`;
fs.writeFileSync(f + '.bak-poster', src);
fs.writeFileSync(f, src + '\n' + BLOCK);
console.log('host.js: меню-постеры установлены. Обновите страницу (Ctrl+F5), перезапуск сервера не нужен.');
