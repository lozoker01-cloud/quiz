#!/usr/bin/env node
// apply_music_cats.js — раскладывает новые квизы по категориям меню (Угадай мелодию / Кино и мультики / Знания и школа).
// Запуск:  cd /opt/quiz && node apply_music_cats.js && pm2 restart all   (затем Ctrl+F5 на экране ведущего)
const fs = require('fs'), path = require('path'), cp = require('child_process');
const file = path.join(process.cwd(), 'public/host.js');
const MARK = '/* mq_cats */';
const MAP = {"melody": ["mq_80s", "mq_90s", "mq_00s", "mq_10s", "mq_rock", "mq_pop", "mq_rap", "mq_est", "mq_euro", "mq_speed", "mq_blitz", "mq_meme", "mq_city", "mq_covers", "gm_epic", "gm_jp", "gm_indie"], "cinema": ["mq_film", "mq_cart", "mq_tv"], "knowledge": ["mq_logic", "psy"]};
const fail = m => { console.error('✖ ' + m + '\nНичего не изменено.'); process.exit(1); };
if (!fs.existsSync(file)) fail('Не найден public/host.js. Запускайте из /opt/quiz');
let src = fs.readFileSync(file, 'utf8');
const cm = src.match(/const CATS\s*=\s*\[([\s\S]*?)\];/);
if (!cm) fail('В host.js не найден список категорий CATS. Пришлите host.js, я подстрою установщик.');
const cats = []; cm[1].replace(/id:\s*'([^']+)'\s*,\s*name:\s*'([^']+)'/g, (m, id, name) => { cats.push({ id, name }); return m; });
const find = re => (cats.find(c => re.test(c.name)) || {}).id;
const ids = { melody: find(/мелод/i), cinema: find(/кино|фильм|мульт/i), knowledge: find(/знани|школ|учеб|эрудиц/i) };
if (!ids.melody) fail('Не найдена категория «Угадай мелодию». Категории в host.js: ' + cats.map(c => c.name).join(', '));
if (!ids.cinema) ids.cinema = ids.melody;
if (!ids.knowledge) ids.knowledge = ids.melody;
const out = {};
for (const k of Object.keys(MAP)) for (const id of MAP[k]) out[id] = ids[k];
const line = MARK + ' const MQC = ' + JSON.stringify(out) + '; if (MQC[__P__.id]) return MQC[__P__.id];';
const fm = src.match(/function catOf\((\w+)\)\s*\{/);
if (!fm) fail('В host.js не найдена функция catOf. Пришлите host.js, я подстрою установщик.');
const p = fm[1], inj = line.replace(/__P__/g, p);
let next;
if (src.includes(MARK)) next = src.replace(new RegExp(MARK.replace(/[*\/]/g, '\\$&') + ' const MQC = \\{[^}]*\\}; if \\(MQC\\[\\w+\\.id\\]\\) return MQC\\[\\w+\\.id\\];'), () => inj);
else next = src.replace(fm[0], () => fm[0] + '\n  ' + inj);
if (next === src) fail('Не удалось обновить правило категорий');
const bak = file + '.bak-mqcats'; if (!fs.existsSync(bak)) fs.copyFileSync(file, bak);
fs.writeFileSync(file, next);
try { cp.execFileSync(process.execPath, ['--check', file], { stdio: 'pipe' }); } catch (e) { fs.copyFileSync(bak, file); fail('Ошибка проверки, изменения откатены: ' + String(e.stderr || e.message).split('\n').slice(0, 3).join(' ')); }
if (fs.readFileSync(file, 'utf8').split(MARK).length !== 2) { fs.copyFileSync(bak, file); fail('Правило категорий продублировано, изменения откатены'); }
const nm = id => (cats.find(c => c.id === id) || {}).name;
console.log('✔ Категории назначены: Угадай мелодию — «' + nm(ids.melody) + '», кино и мультфильмы — «' + nm(ids.cinema) + '», знания — «' + nm(ids.knowledge) + '»');
console.log('Теперь: pm2 restart all, затем Ctrl+F5 на экране ведущего. Копия прежнего файла: public/host.js.bak-mqcats');
