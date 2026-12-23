#!/usr/bin/env node
// check_bg.js — проверяет папку public/bg: какие файлы сервер видит, какие игнорирует и нет ли повреждённых.
// Запуск:  cd /opt/quiz && node check_bg.js
const fs = require('fs'), path = require('path'), cp = require('child_process'), http = require('http');
const dir = path.join(process.cwd(), 'public/bg');
if (!fs.existsSync(dir)) { console.error('Нет папки ' + dir); process.exit(1); }
let srv = ''; try { srv = fs.readFileSync(path.join(process.cwd(), 'server.js'), 'utf8'); } catch (e) {}
const m = srv.match(/readdirSync\(__dirname \+ '\/public\/bg'\)\.filter\(f => (\/[^\n]*?\/i)\.test\(f\)\)/);
const cur = m ? eval(m[1]) : /\.(mp3|m4a|ogg|wav)$/i;
const NEW = /\.(mp3|m4a|aac|ogg|oga|opus|wav|flac)$/i;
const port = Number(process.env.PORT || 3000);
let hasProbe = true; try { cp.execFileSync('ffprobe', ['-version'], { stdio: 'pipe' }); } catch (e) { hasProbe = false; }
function probe(f) {
  if (!hasProbe) return null;
  try { const o = JSON.parse(cp.execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration:stream=codec_name', '-of', 'json', f], { stdio: 'pipe', timeout: 15000 }).toString());
    return { dur: Number(o.format && o.format.duration) || 0, codec: ((o.streams || [])[0] || {}).codec_name || '?' }; } catch (e) { return { err: String(e.stderr || e.message).split('\n')[0] }; }
}
function head(url) { return new Promise(res => { const rq = http.request(url, { method: 'GET', headers: { Range: 'bytes=0-0' }, timeout: 4000 }, r => { r.resume(); res({ status: r.statusCode, len: r.headers['content-range'] ? Number(String(r.headers['content-range']).split('/')[1]) : Number(r.headers['content-length'] || 0) }); }); rq.on('error', () => res(null)); rq.on('timeout', () => { rq.destroy(); res(null); }); rq.end(); }); }
(async () => {
  const all = fs.readdirSync(dir, { withFileTypes: true }); const problems = []; let ok = 0, n = 0;
  console.log('Папка: ' + dir + '\nВсего элементов: ' + all.length + (hasProbe ? '' : '\n(ffprobe не найден: длительность и целостность не проверяются; установка: apt install ffmpeg)') + '\n');
  for (const e of all) {
    if (e.isDirectory()) { problems.push('📁 ' + e.name + ' — подпапка: сервер не заглядывает внутрь, файлы из неё не играют'); continue; }
    const f = path.join(dir, e.name), st = fs.statSync(f);
    if (!cur.test(e.name)) { problems.push((NEW.test(e.name) ? '⚠️ ' : '🚫 ') + e.name + ' — ' + (NEW.test(e.name) ? 'формат сейчас не пропускается сервером (после fix_bg.js заиграет)' : 'неподдерживаемый формат')); continue; }
    n++; const issues = [];
    if (st.size < 200 * 1024) issues.push('очень маленький файл (' + Math.round(st.size / 1024) + ' КБ) — возможно, загрузка оборвалась');
    const p = probe(f); if (p && p.err) issues.push('файл повреждён или не читается: ' + p.err); else if (p && p.dur && p.dur < 30) issues.push('короткий трек: ' + Math.round(p.dur) + ' с');
    const h = await head('http://127.0.0.1:' + port + '/bg/' + encodeURIComponent(e.name));
    if (h === null) { if (n === 1) console.log('(сервер не отвечает на порту ' + port + ': HTTP-проверка пропущена)'); } else if (h.status !== 200 && h.status !== 206) issues.push('сервер отдаёт код ' + h.status); else if (h.len && h.len !== st.size) issues.push('размер по сети (' + h.len + ') не совпадает с файлом (' + st.size + ')');
    if (/[#%?]/.test(e.name)) issues.push('в имени есть символы # % ? — лучше переименовать');
    if (issues.length) problems.push('❗ ' + e.name + ' — ' + issues.join('; ')); else ok++;
  }
  console.log('Нормальных файлов: ' + ok + ' из ' + n + ' (формат принимается сервером)');
  if (problems.length) console.log('\nНайдено:\n' + problems.join('\n')); else console.log('\nПроблем не найдено.');
  console.log('\nГотово.');
})();
