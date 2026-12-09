#!/usr/bin/env node
// apply_theme.js — случайная тема «Угли и пепел» (10 цветов) на каждый запуск игры.
// Запуск:  cd /opt/quiz && node apply_theme.js
const fs = require('fs'), path = require('path');
const root = process.cwd();
const F = { server: path.join(root, 'server.js'), host: path.join(root, 'public/host.js'), play: path.join(root, 'public/play.js') };
for (const k in F) if (!fs.existsSync(F[k])) { console.error('Не найден файл: ' + F[k] + '\nЗапускайте из /opt/quiz'); process.exit(1); }

const CLIENT = String.raw`
/* theme26 */
(function () {
  var T = {
    orange:  ['#ff4a00', '#7a1000', '#ff8a30', '#ff3a00', '#ff6a3a'],
    red:     ['#c4001a', '#5a0008', '#ff5a4a', '#ff1a2a', '#ff3a4a'],
    blue:    ['#0a5aff', '#041a5a', '#6ad0ff', '#0a6aff', '#3a9aff'],
    violet:  ['#8a1fff', '#2a0a5a', '#e08aff', '#a02dff', '#b45aff'],
    green:   ['#00c46a', '#00381f', '#b0ff70', '#00d060', '#2ee08a'],
    gold:    ['#ffb300', '#6a3a00', '#ffe680', '#ffa000', '#ffc83a'],
    pink:    ['#ff1a8c', '#5a0030', '#ff9ad0', '#ff2aa0', '#ff4aa8'],
    ice:     ['#38b8ff', '#0a2a4a', '#ffffff', '#5ad0ff', '#8adcff'],
    teal:    ['#00d8c8', '#00383a', '#a0fff0', '#00e0d0', '#2ae8d8'],
    rainbow: ['#ff3a3a', '#3a0a5a', '#fff070', '#ff7a00', '#ff5a5a']
  };
  var css = [
    '#thfx{position:fixed;inset:0;z-index:0;overflow:hidden;pointer-events:none;background:#050206}',
    '#thfx .tf-flow{position:absolute;inset:0;background:linear-gradient(0deg,var(--bot),var(--mid) 32%,#0c0310 72%,#050206)}',
    '#thfx .tf-glow{position:absolute;inset:0;background:radial-gradient(80vmax 32vmax at 50% 108%,var(--bot),transparent 65%);animation:tfpulse 4s ease-in-out infinite alternate}',
    '#thfx .tf-glow2{position:absolute;inset:0;background:radial-gradient(30vmax 14vmax at 20% 104%,var(--emg),transparent 70%),radial-gradient(30vmax 14vmax at 80% 104%,var(--emg),transparent 70%);animation:tfpulse 3s ease-in-out infinite alternate-reverse}',
    '#thfx .tf-vig{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 50%,transparent 35%,rgba(0,0,0,.55) 100%)}',
    '#thfx .tf-em{position:absolute;bottom:-10px;border-radius:50%;background:var(--em);box-shadow:0 0 12px 4px var(--emg);animation:tfrise 8s linear infinite;will-change:transform}',
    '#thfx .tf-ash{position:absolute;top:-10px;width:5px;height:5px;border-radius:50%;background:#8a8a8a;opacity:.6;animation:tffall 12s linear infinite;will-change:transform}',
    '@keyframes tfpulse{from{opacity:.55}to{opacity:1}}',
    '@keyframes tfrise{to{transform:translateY(-110vh) translateX(50px);opacity:0}}',
    '@keyframes tffall{to{transform:translateY(105vh) translateX(-60px) rotate(180deg);opacity:0}}',
    '@keyframes tfhue{to{filter:hue-rotate(360deg)}}',
    '#thfx.rb .tf-flow,#thfx.rb .tf-glow,#thfx.rb .tf-glow2,#thfx.rb .tf-p{animation-name:tfhue;animation-duration:18s;animation-timing-function:linear;animation-iteration-count:infinite}',
    '#thfx.rb .tf-glow,#thfx.rb .tf-glow2{animation:tfpulse 4s ease-in-out infinite alternate,tfhue 18s linear infinite}',
    'body.th #bgfx{display:none!important}',
    'body.ny #thfx{display:none!important}',
    'body.th{background:#050206!important}',
    'body.th #app{position:relative;z-index:1}',
    'body.th.gx-lite #thfx .tf-ash,body.th.gx-lite #thfx .tf-em:nth-child(2n){display:none}',
    'body.th .pill{border-color:var(--acc)!important}',
    'body.th #tb{background:var(--acc)!important;box-shadow:0 0 14px var(--acc)!important}',
    'body.th .qtext{text-shadow:0 3px 22px rgba(0,0,0,.75)}',
    'html.th-hidden #thfx *{animation-play-state:paused!important}',
    '@media (prefers-reduced-motion:reduce){#thfx .tf-p{display:none}}'
  ].join('\n');

  var mobile = /\/play/.test(location.pathname) || window.innerWidth < 800;
  var rbTimer = null, cur = null;

  function build(name) {
    var c = T[name];
    var st = document.getElementById('thcss');
    if (!st) { st = document.createElement('style'); st.id = 'thcss'; st.textContent = css; document.head.appendChild(st); }
    var L = document.getElementById('thfx');
    if (!L) {
      L = document.createElement('div'); L.id = 'thfx';
      L.innerHTML = '<div class="tf-flow"></div><div class="tf-glow"></div><div class="tf-glow2"></div><div class="tf-p"></div><div class="tf-vig"></div>';
      var bg = document.getElementById('bgfx');
      if (bg && bg.parentNode) bg.parentNode.insertBefore(L, bg.nextSibling); else document.body.insertBefore(L, document.body.firstChild);
    }
    L.style.setProperty('--bot', c[0]); L.style.setProperty('--mid', c[1]);
    L.style.setProperty('--em', c[2]); L.style.setProperty('--emg', c[3]);
    L.className = name === 'rainbow' ? 'rb' : '';
    var nE = mobile ? 10 : 24, nA = mobile ? 4 : 12, h = '', i, z;
    for (i = 0; i < nE; i++) { z = 3 + Math.random() * 6; h += '<span class="tf-em" style="left:' + (Math.random() * 100).toFixed(1) + '%;width:' + z.toFixed(1) + 'px;height:' + z.toFixed(1) + 'px;animation-delay:' + (-Math.random() * 8).toFixed(1) + 's;animation-duration:' + (6 + Math.random() * 7).toFixed(1) + 's"></span>'; }
    for (i = 0; i < nA; i++) h += '<span class="tf-ash" style="left:' + (Math.random() * 100).toFixed(1) + '%;animation-delay:' + (-Math.random() * 12).toFixed(1) + 's;animation-duration:' + (10 + Math.random() * 8).toFixed(1) + 's"></span>';
    L.querySelector('.tf-p').innerHTML = h;
  }

  function apply(name) {
    if (!T[name] || cur === name) return;
    cur = name;
    build(name);
    document.body.classList.add('th');
    document.documentElement.style.setProperty('--acc', T[name][4]);
    clearInterval(rbTimer);
    if (name === 'rainbow') {
      var t0 = Date.now();
      rbTimer = setInterval(function () {
        var hue = (10 + (Date.now() - t0) / 18000 * 360) % 360;
        document.documentElement.style.setProperty('--acc', 'hsl(' + hue.toFixed(0) + ',100%,62%)');
      }, 600);
    }
  }

  document.addEventListener('visibilitychange', function () { document.documentElement.classList.toggle('th-hidden', document.hidden); });
  socket.on('theme', apply);
})();
`;

const read = f => fs.readFileSync(f, 'utf8');
let server = read(F.server), host = read(F.host), play = read(F.play);

function must(src, anchor, label) { if (!src.includes(anchor)) { console.error('Не найден участок в ' + label + ':\n  ' + anchor); process.exit(1); } }
const A1 = 'const rooms = {};';
const A2 = "rooms[code] = { code, game, kind, host: s.id, players: {}, phase: 'lobby', ri: 0, qi: -1, qMs: QTIME * 1000 };";
const A3 = 'cb && cb({ code, kind });';
const A4 = "cb({ ok: true, name: p.name, color: p.color, avatar: p.avatar, kind: r.kind });";

if (server.includes('pickTheme')) console.log('server.js: уже пропатчен, пропускаю');
else {
  [A1, A2, A3, A4].forEach(a => must(server, a, 'server.js'));
  server = server.replace(A1, A1 + "\nconst THEMES = ['orange','red','blue','violet','green','gold','pink','ice','teal','rainbow'];\nlet lastTheme = null;\nfunction pickTheme() { let t; do { t = THEMES[Math.floor(Math.random() * THEMES.length)]; } while (t === lastTheme); return (lastTheme = t); }");
  server = server.replace(A2, A2 + "\n    rooms[code].theme = kind === 'secret' ? null : pickTheme();");
  server = server.replace(A3, A3 + "\n    if (rooms[code].theme) s.emit('theme', rooms[code].theme);");
  server = server.replace(A4, A4 + "\n    if (r.theme) s.emit('theme', r.theme);");
  fs.writeFileSync(F.server + '.bak-theme', read(F.server));
  fs.writeFileSync(F.server, server);
  console.log('server.js: готово');
}
for (const k of ['host', 'play']) {
  const src = k === 'host' ? host : play;
  if (src.includes('/* theme26 */')) { console.log(k + '.js: уже пропатчен, пропускаю'); continue; }
  fs.writeFileSync(F[k] + '.bak-theme', src);
  fs.writeFileSync(F[k], src + '\n' + CLIENT);
  console.log(k + '.js: готово');
}
console.log('\nГотово. Перезапустите сервер: pm2 restart all');
