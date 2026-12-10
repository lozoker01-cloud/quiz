#!/usr/bin/env node
// apply_bgfix.js — чинит фоновую музыку из папки public/bg:
//  • все форматы (mp3, m4a, aac, ogg, oga, opus, wav, flac, webm), а не только mp3/m4a/ogg/wav;
//  • битый или не открывающийся файл пропускается, а не останавливает всю музыку;
//  • музыка сама возобновляется в меню и лобби (например, после выхода из квиза);
//  • список песен обновляется раз в минуту — новые файлы подхватываются без перезагрузки;
//  • в консоли браузера (F12) команда bgReport() покажет, сколько файлов в папке и какие не играют.
// Запуск:  cd /opt/quiz && node apply_bgfix.js && pm2 restart all   (затем Ctrl+F5)
const fs = require('fs'), path = require('path');
const root = process.cwd();
const fServer = path.join(root, 'server.js'), fHost = path.join(root, 'public/host.js');
for (const f of [fServer, fHost]) if (!fs.existsSync(f)) { console.error('Не найден ' + f + '\nЗапускайте из /opt/quiz'); process.exit(1); }

let server = fs.readFileSync(fServer, 'utf8');
const NEW_EXT = '(mp3|m4a|aac|ogg|oga|opus|wav|flac|webm)';
if (server.includes(NEW_EXT)) console.log('server.js: расширения уже обновлены');
else {
  const re = /\((?:mp3\|m4a\|ogg\|wav|mp3\|ogg\|wav\|m4a|mp3\|wav\|ogg\|m4a|mp3\|ogg\|m4a\|wav)\)/;
  if (!re.test(server)) console.log('server.js: список расширений в /api/bg не найден — файл не менялся (если у вас .flac/.aac/.opus, переименуйте в .mp3 или пришлите кусок /api/bg)');
  else { fs.writeFileSync(fServer + '.bak-bgfix', server); fs.writeFileSync(fServer, server.replace(re, NEW_EXT)); console.log('server.js: /api/bg теперь видит все популярные форматы'); }
}

let host = fs.readFileSync(fHost, 'utf8');
if (host.includes('/* bgfix37 */')) console.log('host.js: уже установлено');
else {
  const need = ['bgA', 'bgList', 'bgIdx', 'menuMusicOn', 'menuBgList', 'nyBgNext'];
  const miss = need.filter(n => !new RegExp('\\b' + n + '\\b').test(host));
  if (miss.length) { console.error('В host.js не найдено: ' + miss.join(', ') + ' — патч не применён.'); process.exit(1); }
  const BLOCK = String.raw`
/* bgfix37 */
(function () {
  var failStreak = 0, guard = null, hold = 0, key = '';
  window.__bgFailed = [];
  function shuf(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function curName() { try { return decodeURIComponent((bgA.src || '').split('/').pop()); } catch (e) { return bgA.src; } }
  function isData() { return !bgA.src || bgA.src.indexOf('data:') === 0; }
  var lastSkip = '';
  function skip(why, src) {
    src = src || bgA.src;
    if (src !== bgA.src || src === lastSkip) return;
    lastSkip = src;
    var n = curName();
    if (n && window.__bgFailed.indexOf(n) < 0) { window.__bgFailed.push(n); console.warn('[bg] не играет: ' + n + (why ? ' (' + why + ')' : '')); }
    failStreak++;
    if (failStreak <= bgList.length) nyBgNext();
  }
  nyBgNext = function () {
    if (!bgList.length) return;
    clearTimeout(guard);
    var url = bgList[bgIdx % bgList.length]; bgIdx++;
    bgA.src = url;
    var mine = bgA.src;
    var p = bgA.play();
    if (p && p.catch) p.catch(function (e) { if (e && (e.name === 'NotAllowedError' || e.name === 'AbortError')) return; skip(e && e.name, mine); });
    guard = setTimeout(function () { if (!bgA.paused && bgA.currentTime === 0 && !isData()) skip('не загрузился за 12 с', mine); }, 12000);
  };
  bgA.addEventListener('playing', function () { failStreak = 0; lastSkip = ''; clearTimeout(guard); });
  bgA.addEventListener('error', function () { if (!isData()) skip('ошибка файла', bgA.src); });
  document.addEventListener('click', function (e) { if (e.target && e.target.closest && e.target.closest('#start')) hold = Date.now() + 5000; }, true);

  function inMenuOrLobby() { return (mode === 'menu' || mode === 'lobby') && !document.body.classList.contains('ny'); }
  setInterval(function () {
    try {
      if (!menuMusicOn || !bgList.length || !inMenuOrLobby() || Date.now() < hold) return;
      if (bgA.paused) { if (isData() || bgA.ended) nyBgNext(); else { var p = bgA.play(); if (p && p.catch) p.catch(function () {}); } }
    } catch (e) {}
  }, 3000);

  function refresh() {
    fetch('/api/bg?' + Date.now()).then(function (r) { return r.json(); }).then(function (l) {
      if (!Array.isArray(l) || !l.length) return;
      var k = l.slice().sort().join('|'); if (k === key) return; key = k;
      menuBgList = l;
      if (menuMusicOn && inMenuOrLobby()) {
        var keep = bgList.filter(function (x) { return l.indexOf(x) >= 0; });
        var add = shuf(l.filter(function (x) { return bgList.indexOf(x) < 0; }));
        bgList = keep.concat(add); if (!bgList.length) bgList = shuf(l);
      }
    }).catch(function () {});
  }
  refresh(); setInterval(refresh, 60000);

  window.bgReport = function () {
    return fetch('/api/bg?' + Date.now()).then(function (r) { return r.json(); }).then(function (l) {
      var names = l.map(function (x) { try { return decodeURIComponent(x.split('/').pop()); } catch (e) { return x; } });
      console.log('Файлов в public/bg, которые видит сервер: ' + names.length, names);
      console.log('Не удалось воспроизвести: ' + window.__bgFailed.length, window.__bgFailed);
      return { total: names.length, files: names, failed: window.__bgFailed };
    });
  };
})();
`;
  fs.writeFileSync(fHost + '.bak-bgfix', host);
  fs.writeFileSync(fHost, host + '\n' + BLOCK);
  console.log('host.js: добавлены защита от битых файлов, автовозобновление и bgReport()');
}
console.log('\nГотово. Перезапустите сервер: pm2 restart all, затем Ctrl+F5.');
