/* Запуск: cd /opt/quiz && node apply_update14.js */
const fs = require('fs');
const file = 'secret_patch.js';
if (!fs.existsSync(file)) { console.log('Нет файла', file, '— запустите из /opt/quiz'); process.exit(1); }
let t = fs.readFileSync(file, 'utf8');
const edits = [
  ["{ a: 'Рекомендовано к просмотру', b: 'Зимой, под одеялом, с горячим чаем' }", "{ a: 'Возрастной рейтинг', b: '18+ — по количеству пережитых дедлайнов' }"],
  ["{ a: 'Консультант по новогоднему настроению', b: 'Гирлянда в углу кабинета' }", "{ a: 'Консультант по новогодним обещаниям', b: 'Все, кто со 2 января начнёт новую жизнь. С понедельника. Ну, или с февраля' }"],
  ["{ a: 'Нейросети', b: 'За картинки, о которых никто не просил, но все смотрели' }", "{ a: 'Согласовано', b: 'Со всеми, кто не успел возразить' }"],
  ["{ a: 'Дегустатор печенья', b: 'Тот, кто сидит ближе всех к тарелке' }", "{ a: 'Дегустатор шампанского', b: 'Пробовал строго в служебных целях' }"]
];
let bad = false;
for (const [a, b] of edits) {
  const n = t.split(a).length - 1;
  if (n !== 1) { console.log('Не найдено (' + n + '):', a.slice(0, 50)); bad = true; } else t = t.replace(a, () => b);
}
if (bad) { console.log('Ничего не записано. Сначала должен быть применён apply_update13.js.'); process.exit(1); }
fs.copyFileSync(file, file + '.bak14'); fs.writeFileSync(file, t);
console.log('Готово. Теперь: bash /opt/quiz/deploy.sh');
