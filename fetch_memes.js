#!/usr/bin/env node
// fetch_memes.js — скачивает картинки популярных мем-шаблонов в public/memes (один раз) и строит public/memes/memes.json.
// Запуск на сервере:  cd /opt/quiz && node fetch_memes.js            (до 100 шаблонов)
//                      node fetch_memes.js --limit 40                  (первые 40)
// Свои мемы: положите .jpg/.jpeg/.png/.webp в public/memes и снова запустите скрипт — они попадут в игру.
// Список берётся из публичного API imgflip (get_memes, без ключа). Использование картинок — на вашей ответственности.
// Ненужный мем удалите из public/memes. Чтобы он не скачался снова, впишите имя его файла в public/memes/removed.txt (по одному в строке) и запустите скрипт ещё раз.
'use strict';
const fs = require('fs'), path = require('path');
const dir = path.join(process.cwd(), 'public', 'memes');
const API = 'https://api.imgflip.com/get_memes';
const BLOCK = /9\/11|plane has|train hitting|school bus|drowning|bernie|communist|soldier|grim reaper|hitler|nazi|holocaust|trump|obama|putin|biden|escobar|bush|terror|suicide|rape|slave|funeral|grave/i;
const limitArg = process.argv.indexOf('--limit'), LIMIT = limitArg > 0 ? Math.max(1, Number(process.argv[limitArg + 1]) || 100) : 100;
const EXT = /\.(jpe?g|png|webp)$/i;
async function get(url, tries = 3) {
  let err;
  for (let i = 0; i < tries; i++) {
    try { const c = new AbortController(), t = setTimeout(() => c.abort(), 20000); try { const r = await fetch(url, { signal: c.signal, headers: { 'User-Agent': 'PartyQuiz/1.0' } }); if (!r.ok) throw new Error('HTTP ' + r.status); return r; } finally { clearTimeout(t); } }
    catch (e) { err = e; await new Promise(r => setTimeout(r, 700 * (i + 1))); }
  }
  throw err;
}
(async () => {
  fs.mkdirSync(dir, { recursive: true });
  const removedFile = path.join(dir, 'removed.txt');
  const removed = new Set(fs.existsSync(removedFile) ? fs.readFileSync(removedFile, 'utf8').split(/\s+/).filter(Boolean) : []);
  const names = {};
  let api = [];
  try { const j = await (await get(API)).json(); if (!j.success) throw new Error('API ответило ошибкой'); api = j.data.memes.filter(m => !BLOCK.test(m.name)).slice(0, LIMIT); }
  catch (e) { console.error('Не удалось получить список с imgflip: ' + e.message + '. Будут использованы только файлы, уже лежащие в public/memes.'); }
  let ok = 0, skipped = 0, failed = 0;
  const queue = api.slice();
  async function worker() {
    for (;;) {
      const m = queue.shift(); if (!m) return;
      const ext = (String(m.url).match(/\.(jpe?g|png|webp)$/i) || [, 'jpg'])[1].toLowerCase(), file = 'm' + String(m.id).replace(/[^0-9A-Za-z]/g, '') + '.' + ext;
      names[file] = m.name;
      if (removed.has(file)) { skipped++; continue; }
      const out = path.join(dir, file);
      if (fs.existsSync(out) && fs.statSync(out).size > 1000) { skipped++; continue; }
      try {
        const r = await get(m.url), type = String(r.headers.get('content-type') || ''), buf = Buffer.from(await r.arrayBuffer());
        if (!/^image\//i.test(type) || buf.length < 1000 || buf.length > 3 * 1024 * 1024) throw new Error('неподходящий файл (' + type + ', ' + buf.length + ' байт)');
        fs.writeFileSync(out, buf); ok++;
      } catch (e) { failed++; console.error('✖ ' + m.name + ': ' + e.message); }
    }
  }
  await Promise.all([worker(), worker(), worker(), worker()]);
  let old = {}; const mf = path.join(dir, 'memes.json');
  if (fs.existsSync(mf)) { try { JSON.parse(fs.readFileSync(mf, 'utf8')).forEach(x => { if (x && x.file) old[x.file] = x.name; }); } catch (e) {} }
  const list = fs.readdirSync(dir).filter(f => EXT.test(f) && /^[A-Za-z0-9._-]+$/.test(f) && fs.statSync(path.join(dir, f)).size > 1000).sort().map(f => ({ id: f.replace(/\.[^.]+$/, ''), file: f, name: names[f] || old[f] || f }));
  fs.writeFileSync(mf, JSON.stringify(list, null, 1) + '\n');
  console.log('Готово: скачано новых ' + ok + ', уже было ' + skipped + ', ошибок ' + failed + '. В игре будет мемов: ' + list.length + '.');
  if (list.length < 10) { console.error('Для игры нужно минимум 10 картинок. Проверьте доступ сервера к интернету или положите свои мемы в public/memes и запустите скрипт снова.'); process.exitCode = 1; }
})();
