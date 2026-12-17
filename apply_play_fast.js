#!/usr/bin/env node
// apply_play_fast.js — быстрая загрузка страницы игрока (после сканирования QR) на телефонах.
// Что делает:
//  1) Сторонние стили (Google Fonts и т. п.) больше не блокируют показ страницы: если они тормозят или недоступны, страница всё равно открывается.
//  2) Сразу показывается экран «Загрузка…»; если игра не загрузилась за 8 секунд, страница сама перезагружается один раз, затем показывает кнопку «Обновить».
//  3) Сервер сжимает js/css/html/svg (gzip) и отвечает 304 на повторные запросы: страница в 3–4 раза меньше по трафику.
//  4) Добавляет viewport, если его нет, и сообщает, какие большие файлы грузит страница игрока.
// Запуск:  cd /opt/quiz && node apply_play_fast.js && pm2 restart all   (на телефонах: обновить страницу или заново отсканировать QR)
const fs = require('fs'), path = require('path');
const root = process.cwd();
const FS = path.join(root, 'server.js'), FP = path.join(root, 'public/play.html');
for (const f of [FS, FP]) if (!fs.existsSync(f)) { console.error('✖ Не найден ' + f + '\nЗапускайте из /opt/quiz'); process.exit(1); }
let server = fs.readFileSync(FS, 'utf8'), html = fs.readFileSync(FP, 'utf8');
const M = '<!-- netfast_70 -->', SM = '/* netfast_70 */';
const notes = [];

// ---------- play.html ----------
if (!html.includes(M)) {
  // сторонние стили -> неблокирующие
  html = html.replace(/<link\b[^>]*>/gi, tag => {
    if (!/rel\s*=\s*["']?stylesheet/i.test(tag) || !/href\s*=\s*["']?https?:\/\//i.test(tag) || /media\s*=/i.test(tag)) return tag;
    notes.push('сторонние стили сделаны неблокирующими: ' + (tag.match(/href\s*=\s*["']?([^"'\s>]+)/i) || [])[1]);
    return tag.replace(/<link\b/i, '<link media="print" onload="this.media=\'all\'"');
  });
  const external = (html.match(/<script\b[^>]*\bsrc\s*=\s*["']?https?:\/\/[^"'\s>]+/gi) || []).map(x => x.replace(/^[\s\S]*src\s*=\s*["']?/i, ''));
  if (external.length) notes.push('! Страница игрока грузит внешние скрипты (могут тормозить): ' + external.join(', '));
  const HEAD = `${M}
<style>#splash{position:fixed;left:0;top:0;right:0;bottom:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#0b0b2a;color:#fff;font:18px Arial,sans-serif;text-align:center;padding:20px}#splash i{width:46px;height:46px;border:5px solid rgba(255,255,255,.25);border-top-color:#ffd86b;border-radius:50%;animation:spn 1s linear infinite;margin-bottom:16px}@keyframes spn{to{transform:rotate(360deg)}}#splash button{margin-top:18px;padding:12px 26px;border:0;border-radius:12px;font-size:17px;background:#ffd86b;color:#222;display:none}</style>
<script>(function () {
  var t0 = Date.now(), done = false;
  function app() { return document.getElementById('app'); }
  function mk() {
    if (!document.body || document.getElementById('splash')) return;
    var d = document.createElement('div'); d.id = 'splash';
    d.innerHTML = '<i></i><div id="spt">Загрузка…</div><button id="spb">Обновить</button>';
    document.body.appendChild(d);
    document.getElementById('spb').onclick = function () { location.reload(); };
  }
  function ready() { var a = app(); return (a && a.children.length > 0) || (document.readyState === 'complete' && typeof io !== 'undefined' && Date.now() - t0 > 3000); }
  var iv = setInterval(function () {
    var el = document.getElementById('splash');
    if (ready()) { done = true; clearInterval(iv); if (el) el.parentNode.removeChild(el); return; }
    if (!el) mk();
    var el2 = document.getElementById('splash'), tx = document.getElementById('spt'), bt = document.getElementById('spb');
    var dt = Date.now() - t0;
    if (el2 && dt > 8000 && tx) {
      tx.textContent = typeof io === 'undefined' ? 'Не удалось загрузить игру. Проверьте интернет.' : 'Подключаемся к игре…';
      if (typeof io === 'undefined') {
        if (!sessionStorage.nfReload) { sessionStorage.nfReload = '1'; setTimeout(function () { location.reload(); }, 1500); }
        else bt.style.display = 'inline-block';
      } else if (dt > 15000) bt.style.display = 'inline-block';
    }
  }, 200);
  window.addEventListener('load', function () { setTimeout(function () { try { sessionStorage.removeItem('nfReload'); } catch (e) {} }, 12000); });
})();</script>
`;
  if (!/<meta[^>]+name\s*=\s*["']?viewport/i.test(html)) { notes.push('добавлен viewport'); }
  const VP = /<meta[^>]+name\s*=\s*["']?viewport/i.test(html) ? '' : '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n';
  if (/<head[^>]*>/i.test(html)) html = html.replace(/<head[^>]*>/i, m => m + '\n' + VP + HEAD);
  else html = VP + HEAD + html;
  fs.copyFileSync(FP, FP + '.bak-netfast'); fs.writeFileSync(FP, html);
}

// ---------- server.js: gzip + ETag для статики ----------
if (!server.includes(SM)) {
  const A = "app.use(express.static('public'));";
  if ((server.split(A).length - 1) !== 1) { console.error("✖ В server.js не найден ожидаемый фрагмент: " + A + '\nsrv: ничего не изменено на сервере.'); }
  else {
    server = server.replace(A, () => String.raw`/* netfast_70 */
function netfastStatic(dir) {
  const zlib = require('zlib'), fsx = require('fs'), px = require('path');
  const cache = new Map(), MIME = { '.js': 'application/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.html': 'text/html; charset=utf-8', '.svg': 'image/svg+xml', '.json': 'application/json; charset=utf-8', '.txt': 'text/plain; charset=utf-8' };
  return (req, res, next) => {
    try {
      if (req.method !== 'GET' || !/\bgzip\b/.test(req.headers['accept-encoding'] || '')) return next();
      let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
      if (p === '/play') p = '/play.html';
      const ext = px.extname(p).toLowerCase();
      if (!MIME[ext]) return next();
      const f = px.join(dir, px.normalize(p));
      if (!f.startsWith(dir + px.sep)) return next();
      const st = fsx.statSync(f); if (!st.isFile()) return next();
      const key = f + '|' + st.mtimeMs + '|' + st.size, etag = 'W/"' + st.size.toString(16) + '-' + Math.floor(st.mtimeMs).toString(16) + '"';
      res.setHeader('ETag', etag); res.setHeader('Cache-Control', 'no-cache'); res.setHeader('Vary', 'Accept-Encoding');
      if (req.headers['if-none-match'] === etag) { res.statusCode = 304; return res.end(); }
      let gz = cache.get(key);
      if (!gz) { gz = zlib.gzipSync(fsx.readFileSync(f), { level: 6 }); if (cache.size > 300) cache.clear(); cache.set(key, gz); }
      res.setHeader('Content-Type', MIME[ext]); res.setHeader('Content-Encoding', 'gzip'); res.setHeader('Content-Length', gz.length);
      res.end(gz);
    } catch (e) { next(); }
  };
}
app.use(netfastStatic(require('path').join(__dirname, 'public')));
` + A);
    fs.copyFileSync(FS, FS + '.bak-netfast'); fs.writeFileSync(FS, server);
    notes.push('сжатие gzip и ETag включены');
  }
}

// ---------- большие файлы ----------
try {
  const pub = path.join(root, 'public'), seen = new Set(), big = [];
  const scan = (txt, base) => { for (const m of txt.matchAll(/(?:url\(\s*["']?|src\s*=\s*["']|href\s*=\s*["'])([^"')\s>]+\.(?:jpg|jpeg|png|gif|webp|mp4|webm|mp3|woff2?|ttf))/gi)) {
    const rel = m[1].replace(/^\//, '').split('?')[0]; const f = path.join(pub, rel); if (seen.has(f) || !fs.existsSync(f)) continue; seen.add(f);
    const sz = fs.statSync(f).size; if (sz > 250 * 1024) big.push(rel + ' (' + Math.round(sz / 1024) + ' КБ)'); } };
  scan(html, pub);
  for (const c of fs.readdirSync(pub).filter(x => /\.css$/i.test(x))) scan(fs.readFileSync(path.join(pub, c), 'utf8'), pub);
  if (big.length) notes.push('! Большие файлы, которые грузит страница игрока: ' + big.join(', ') + '. Их стоит уменьшить (картинки до 150–200 КБ).');
} catch (e) {}
console.log('✔ Ускорение страницы игрока установлено');
notes.forEach(n => console.log(' - ' + n));
console.log('Копии: play.html.bak-netfast, server.js.bak-netfast. Перезапустите сервер: pm2 restart all. На телефонах заново откройте страницу.');
