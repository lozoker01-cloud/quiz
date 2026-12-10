#!/usr/bin/env node
// apply_ny.js — оформление новогоднего квиза на главном экране: снег, гирлянда по кругу экрана и аккуратный таймер.
// Работает для секретного новогоднего квиза и для обычных квизов с id *_ny («Новогодний музыкальный», «Новогодние фильмы»).
// Запуск:  cd /opt/quiz && node apply_ny.js   (затем Ctrl+F5, перезапуск сервера не нужен)
const fs = require('fs'), path = require('path');
const fHost = path.join(process.cwd(), 'public/host.js');
if (!fs.existsSync(fHost)) { console.error('Не найден ' + fHost + '\nЗапускайте из /opt/quiz'); process.exit(1); }
const host = fs.readFileSync(fHost, 'utf8');
if (host.includes('/* ny38 */')) { console.log('host.js: уже установлено'); process.exit(0); }
const BLOCK = String.raw`
/* ny38 */
(function () {
  var css = [
    '#nycd,.nystage .cd{display:inline-flex!important;align-items:center;justify-content:center;width:auto!important;height:auto!important;min-width:150px;padding:.18em .75em!important;border-radius:999px!important;font-size:clamp(34px,5.2vw,78px)!important;line-height:1.1!important;font-weight:800;font-variant-numeric:tabular-nums;letter-spacing:.04em;white-space:nowrap;box-sizing:border-box;',
    'background:linear-gradient(135deg,#ff4d8d,#8a3ffc)!important;box-shadow:0 0 38px rgba(255,77,141,.45),inset 0 2px 0 rgba(255,255,255,.28)!important}',
    '#nyfx{position:fixed;left:0;top:0;width:100vw;height:100vh;z-index:14;pointer-events:none}'
  ].join('');
  var st = document.createElement('style'); st.id = 'ny38css'; st.textContent = css; document.head.appendChild(st);

  var _cr = create;
  create = function (game) { window.__nyGame = /_ny$/.test(String(game || '')); return _cr.apply(this, arguments); };

  var cv = null, ctx = null, raf = 0, W = 0, H = 0, flakes = [], strands = [], last = 0, dpr = 1;
  var COLORS = ['#ff3b5c', '#ffd23f', '#3bd16f', '#3b9dff', '#ff7ac8', '#ff9a3b'], sprites = [];

  function active() { return document.body.classList.contains('ny') || (window.__nyGame && mode !== 'menu'); }

  function makeSprites() {
    sprites = COLORS.map(function (c) {
      var s = document.createElement('canvas'); s.width = s.height = 56; var x = s.getContext('2d');
      var g = x.createRadialGradient(28, 28, 2, 28, 28, 27); g.addColorStop(0, c + 'cc'); g.addColorStop(.35, c + '55'); g.addColorStop(1, c + '00');
      x.fillStyle = g; x.fillRect(0, 0, 56, 56);
      x.fillStyle = c; x.beginPath(); x.ellipse(28, 28, 5.5, 8, 0, 0, 7); x.fill();
      x.fillStyle = 'rgba(255,255,255,.75)'; x.beginPath(); x.ellipse(26, 25, 1.8, 3, 0, 0, 7); x.fill();
      return s;
    });
  }

  function seg(x0, y0, x1, y1, nx, ny, sag) {
    var len = Math.hypot(x1 - x0, y1 - y0), n = Math.max(3, Math.round(len / 40)), mx = (x0 + x1) / 2, my = (y0 + y1) / 2;
    var cx = mx + nx * sag * 2, cy = my + ny * sag * 2, bulbs = [];
    for (var i = 1; i < n; i++) {
      var t = i / n, a = (1 - t) * (1 - t), b = 2 * (1 - t) * t, c = t * t;
      var px = a * x0 + b * cx + c * x1, py = a * y0 + b * cy + c * y1;
      bulbs.push({ x: px + nx * 9, y: py + ny * 9, px: px, py: py, k: (bulbs.length + strands.length * 3) % COLORS.length });
    }
    return { x0: x0, y0: y0, x1: x1, y1: y1, cx: cx, cy: cy, bulbs: bulbs };
  }

  function layout() {
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    W = window.innerWidth; H = window.innerHeight;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    strands = []; var m = 7, nx, ny, i, n, step;
    n = Math.max(3, Math.round(W / 230)); step = (W - 2 * m) / n;
    for (i = 0; i < n; i++) { strands.push(seg(m + i * step, m, m + (i + 1) * step, m, 0, 1, 15)); }
    for (i = 0; i < n; i++) { strands.push(seg(m + i * step, H - m, m + (i + 1) * step, H - m, 0, -1, 15)); }
    n = Math.max(2, Math.round(H / 230)); step = (H - 2 * m) / n;
    for (i = 0; i < n; i++) { strands.push(seg(m, m + i * step, m, m + (i + 1) * step, 1, 0, 13)); }
    for (i = 0; i < n; i++) { strands.push(seg(W - m, m + i * step, W - m, m + (i + 1) * step, -1, 0, 13)); }
    var cnt = Math.round(Math.min(150, Math.max(70, W * H / 14000)));
    flakes = [];
    for (i = 0; i < cnt; i++) flakes.push({ x: Math.random() * W, y: Math.random() * H, r: .8 + Math.random() * 2.6, v: .35 + Math.random() * 1.1, p: Math.random() * 6.28, d: .25 + Math.random() * .7 });
  }

  function frame(ts) {
    raf = 0;
    if (!active()) { stop(); return; }
    raf = requestAnimationFrame(frame);
    if (ts - last < 33) return; last = ts;
    var t = ts / 1000, i, j, f, s, b;
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = '#fff';
    for (i = 0; i < flakes.length; i++) {
      f = flakes[i]; f.y += f.v * 1.4; f.x += Math.sin(t * f.d + f.p) * .5;
      if (f.y > H + 5) { f.y = -5; f.x = Math.random() * W; }
      if (f.x > W + 5) f.x = -5; else if (f.x < -5) f.x = W + 5;
      ctx.globalAlpha = .45 + f.r / 6;
      ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.2832); ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.lineWidth = 2.2; ctx.strokeStyle = '#17301f'; ctx.lineCap = 'round';
    for (i = 0; i < strands.length; i++) { s = strands[i]; ctx.beginPath(); ctx.moveTo(s.x0, s.y0); ctx.quadraticCurveTo(s.cx, s.cy, s.x1, s.y1); ctx.stroke(); }
    ctx.strokeStyle = '#0d1a12'; ctx.lineWidth = 1.4;
    for (i = 0; i < strands.length; i++) {
      s = strands[i];
      for (j = 0; j < s.bulbs.length; j++) {
        b = s.bulbs[j];
        ctx.beginPath(); ctx.moveTo(b.px, b.py); ctx.lineTo(b.x, b.y); ctx.stroke();
        ctx.globalAlpha = .38 + .62 * (.5 + .5 * Math.sin(t * 2.3 + (i * 7 + j) * .9));
        ctx.drawImage(sprites[b.k], b.x - 14, b.y - 8, 28, 28);
      }
    }
    ctx.globalAlpha = 1;
  }

  function start() {
    if (!cv) {
      cv = document.createElement('canvas'); cv.id = 'nyfx'; ctx = cv.getContext('2d'); makeSprites();
      window.addEventListener('resize', function () { if (cv && cv.parentNode) layout(); });
    }
    if (!cv.parentNode) { document.body.appendChild(cv); layout(); }
    if (!raf) raf = requestAnimationFrame(frame);
  }
  function stop() { if (raf) cancelAnimationFrame(raf); raf = 0; if (cv && cv.parentNode) cv.parentNode.removeChild(cv); }
  setInterval(function () { if (active()) { if (!cv || !cv.parentNode || !raf) start(); } else if (cv && cv.parentNode) stop(); }, 500);
})();
`;
fs.writeFileSync(fHost + '.bak-ny', host);
fs.writeFileSync(fHost, host + '\n' + BLOCK);
console.log('host.js: добавлены снег, гирлянда по кругу экрана и новый таймер для новогоднего квиза');
console.log('Обновите страницу (Ctrl+F5).');
