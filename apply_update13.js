/* Запуск: cd /opt/quiz && node apply_update13.js */
const fs = require('fs');
const edits = {
  'secret.js': [
    ["    if (has('music/credits.mp3')) url = '/music/credits.mp3';",
`    let tracks = [];
    try { tracks = fs.readdirSync(path.join(pubDir, 'credits')).filter(f => /\\.(mp3|m4a|ogg|wav)$/i.test(f)).sort((a, b) => a.localeCompare(b, 'ru', { numeric: true })).map(f => '/credits/' + encodeURIComponent(f)); } catch (e) {}
    if (tracks.length) url = tracks[0];
    else if (has('music/credits.mp3')) url = '/music/credits.mp3';`],
    ["scr(r, { kind: 'credits', lines, audio: url, loop: true,", "scr(r, { kind: 'credits', lines, audio: url, tracks, loop: true,"]
  ],
  'public/host.js': [
    ['let qEnds = 0,', 'let credList = [], credIdx = 0, qEnds = 0,'],
    ["audio.addEventListener('ended', () => { if (mode === 'ny' && !audio.loop) socket.emit('ny:audioended'); });",
`audio.addEventListener('ended', () => {
  if (mode === 'ny' && credList.length > 1) { credIdx = (credIdx + 1) % credList.length; playUrl(credList[credIdx], 0, 1, false, 1); return; }
  if (mode === 'ny' && !audio.loop) socket.emit('ny:audioended');
});`],
    ['stopTimer(); clearInterval(fadeInt); clearTimeout(credTimer);', "stopTimer(); clearInterval(fadeInt); clearTimeout(credTimer);\n  if (p.kind !== 'credits' && p.kind !== 'final') credList = [];"],
    ['if (p.audio) playUrl(p.audio, 0, 1, true, 1);', 'credList = p.tracks || []; credIdx = 0;\n    if (p.audio) playUrl(p.audio, 0, 1, credList.length < 2, 1);']
  ],
  'secret_patch.js': [
    ['const EXTRA_CREDITS = [',
`const MORE_CREDITS = [
  { a: 'Отдельная благодарность', b: 'Татьяне, Аделине, Макару и Екатерине — за участие в отдельных тестах' },
  { a: 'Отдельная благодарность', b: 'Дарье — за грамотный надзор за тестами' },
  { a: 'Отдельная благодарность', b: 'Надежде — за знак «Добро»' },
  { a: 'Баги в этом фильме', b: 'Это не баги, это спецэффекты' },
  { a: 'Команда мечты', b: 'Все, кто нажал «Начать» и ни разу не пожалел' },
  { a: 'Консультант по новогоднему настроению', b: 'Гирлянда в углу кабинета' },
  { a: 'Режиссёр дубляжа', b: 'Никто. Все говорили сами за себя' },
  { a: 'Использованные снежинки', b: 'Все до одной уникальные' },
  { a: 'Пострадавшие от шуток', b: 'Только чувство юмора, и то слегка' },
  { a: 'Дегустатор печенья', b: 'Тот, кто сидит ближе всех к тарелке' },
  { a: 'Любое сходство с реальными людьми', b: 'Абсолютно случайно, но очень точно' },
  { a: 'Нейросети', b: 'За картинки, о которых никто не просил, но все смотрели' },
  { a: 'Рекомендовано к просмотру', b: 'Зимой, под одеялом, с горячим чаем' },
  { a: 'Звук в кадре', b: 'Ваши аплодисменты' },
];
const EXTRA_CREDITS = [`],
    ['C.credits.push(...EXTRA_CREDITS);', 'C.credits.push(...EXTRA_CREDITS, ...MORE_CREDITS);']
  ]
};
let bad = false; const out = {};
for (const [file, list] of Object.entries(edits)) {
  if (!fs.existsSync(file)) { console.log('НЕТ ФАЙЛА:', file); bad = true; continue; }
  let t = fs.readFileSync(file, 'utf8');
  if (t.includes('MORE_CREDITS') || t.includes('credList') || t.includes('let tracks = []')) { console.log('Уже применено:', file); out[file] = null; continue; }
  for (const [a, b] of list) {
    const n = t.split(a).length - 1;
    if (n !== 1) { console.log('ОШИБКА в', file, ': найдено', n, 'раз:', a.slice(0, 60)); bad = true; }
    else t = t.replace(a, () => b);
  }
  out[file] = t;
}
if (bad) { console.log('Ничего не записано. Пришлите этот вывод.'); process.exit(1); }
for (const [file, t] of Object.entries(out)) if (t !== null) { fs.copyFileSync(file, file + '.bak'); fs.writeFileSync(file, t); console.log('Обновлён:', file); }
console.log('Готово. Теперь: bash /opt/quiz/deploy.sh');
