/* Запуск: cd /opt/quiz && node apply_update17.js */
const fs = require('fs');
const f = 'public/host.js';
if (!fs.existsSync(f)) { console.log('Нет файла', f, '— запустите из /opt/quiz'); process.exit(1); }
let t = fs.readFileSync(f, 'utf8');
if (t.includes('hub-fade')) { console.log('Уже применено'); process.exit(0); }
const edits = [
  ["    m.innerHTML = mainHtml(list, cur); m.scrollTop = 0; bindCards();\n    return;",
   "    const tok = (window._catTok = (window._catTok || 0) + 1);\n    m.classList.add('fading');\n    setTimeout(() => { if (tok !== window._catTok) return; m.innerHTML = mainHtml(list, cur); m.scrollTop = 0; bindCards(); m.classList.remove('fading'); }, 240);\n    return;"],
  ["data-id=\"' + esc(g.id) + '\"><div class=\"emoji\">", "data-id=\"' + esc(g.id) + '\" style=\"animation-delay:' + (i * 50) + 'ms\"><div class=\"emoji\">"],
  ["animation:hubin .35s ease both}@keyframes hubin{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}",
   "animation:hubin .55s cubic-bezier(.2,.8,.2,1) both}@keyframes hubin{from{opacity:0;transform:translateY(14px) scale(.94)}to{opacity:1;transform:none}}.hub .main{transition:opacity .24s ease,transform .24s ease}.hub .main.fading{opacity:0;transform:translateY(8px)} /* hub-fade */"]
];
let bad = false;
for (const [a, b] of edits) {
  const n = t.split(a).length - 1;
  if (n !== 1) { console.log('Не найдено (' + n + '):', a.slice(0, 60)); bad = true; } else t = t.replace(a, () => b);
}
if (bad) { console.log('Ничего не записано. Сначала должен быть применён apply_update16.js. Пришлите этот текст.'); process.exit(1); }
fs.copyFileSync(f, f + '.bak17'); fs.writeFileSync(f, t);
console.log('Готово. Ctrl+F5 в браузере (перезапуск сервера не нужен).');
