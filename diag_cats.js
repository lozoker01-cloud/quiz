// diag_cats.js — показывает, сколько квизов в каждой категории и какие попали в «Другое». Ничего не меняет.
const fs = require('fs'), http = require('http');
const PORT = process.env.PORT || 3000;
const s = fs.readFileSync('public/host.js', 'utf8');
const a = s.indexOf('const CATS'), b = s.indexOf('let menuCat');
if (a < 0 || b < 0) { console.log('Не найден список категорий в public/host.js'); process.exit(1); }
let catOf, CATS;
try { ({ catOf, CATS } = new Function(s.slice(a, b) + ';return {catOf,CATS}')()); } catch (e) { console.log('catOf не выполняется:', e.message); process.exit(1); }
http.get({ host: '127.0.0.1', port: PORT, path: '/api/games' }, res => {
  let d = ''; res.on('data', c => d += c); res.on('end', () => {
    const games = JSON.parse(d), cnt = {}, other = [];
    for (const g of games) { const c = catOf(g); cnt[c] = (cnt[c] || 0) + 1; if (c === 'other') other.push(g.id + ' | ' + g.title); }
    console.log('Всего квизов: ' + games.length);
    for (const c of CATS) console.log((c.name + ':').padEnd(24) + (cnt[c.id] || 0));
    console.log('\nВ «Другое» (' + other.length + '):\n' + other.join('\n'));
    console.log('\nПравила catOf в host.js:');
    console.log((s.match(/\/\* \w+_cats \*\/ const \w+ = /g) || []).join('\n') || '(нет)');
  });
}).on('error', e => console.log('Сервер не отвечает на порту ' + PORT + ': ' + e.message));
