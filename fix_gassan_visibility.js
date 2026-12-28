#!/usr/bin/env node
'use strict';
const fs=require('fs'),cp=require('child_process');
const p='public/host.js';
const old=fs.readFileSync(p,'utf8');
const marker='/* whitequiz-gassan-unlock-v1 */';
const i=old.indexOf(marker);
if(i<0)throw new Error('Блок открытия Гассан не найден: файл не изменён');
const tail=old.slice(i);
if(!/\}\)\(\);\s*$/.test(tail))throw new Error('Неожиданный формат блока: файл не изменён');
const next=old.slice(0,i)+"\n/* whitequiz-gassan-unlock-v1 */\n(() => {\n  const RU = 'KeyU,KeyF,KeyC,KeyC,KeyF,KeyY', EN = 'KeyG,KeyA,KeyS,KeyS,KeyA,KeyN';\n  let buf = [], unlocked = false;\n  try { localStorage.removeItem('wq-gassan'); } catch (e) {}\n  const isOn = () => unlocked;\n  function toast(msg) {\n    const d = document.createElement('div');\n    d.textContent = msg;\n    d.style.cssText = 'position:fixed;left:50%;top:24px;transform:translateX(-50%);z-index:99999;background:#ffd166;color:#2b1b00;padding:14px 26px;border-radius:999px;font:800 20px sans-serif;box-shadow:0 0 40px #ffb703aa';\n    document.body.appendChild(d); setTimeout(() => d.remove(), 4500);\n  }\n  function inParents() { try { return menuCat === 'parents'; } catch (e) { return false; } }\n  function decorate() {\n    if (!isOn() || !inParents()) return;\n    const cards = document.querySelector('.hub .main .cards');\n    if (!cards || cards.querySelector('[data-gassan]')) return;\n    const b = document.createElement('button');\n    b.className = 'card g1'; b.setAttribute('data-gassan', '1'); b.setAttribute('data-id', 'gassan');\n    b.innerHTML = '<div class=\"emoji\">🗝️</div><h2>Секретный квиз</h2><p>Закрытый уровень для самых близких. Открыт кодовым словом.</p><small>9 раундов · 108 вопросов</small>';\n    cards.insertBefore(b, cards.firstChild);\n  }\n  document.addEventListener('click', e => {\n    const c = e.target && e.target.closest ? e.target.closest('[data-gassan]') : null;\n    if (c) { e.stopPropagation(); e.preventDefault(); location.href = '/gassan'; }\n  }, true);\n  addEventListener('keydown', e => {\n    const t = e.target;\n    if (t && /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)) return;\n    buf.push(e.code); if (buf.length > 6) buf.shift();\n    const s = buf.join(',');\n    if (s === RU || s === EN) {\n      buf = [];\n      unlocked = true;\n      toast('🔓 Секретный квиз открыт — ищите его в разделе «Родители»');\n      try { if (inParents() && typeof showCatalog === 'function') showCatalog('parents'); } catch (x) {}\n      decorate();\n    }\n  });\n  try { new MutationObserver(decorate).observe(document.body, { childList: true, subtree: true }); } catch (e) {}\n})();\n";
const tmp=p+'.gassan-check.js';
try{fs.writeFileSync(tmp,next);cp.execFileSync(process.execPath,['--check',tmp]);}finally{if(fs.existsSync(tmp))fs.unlinkSync(tmp);}
fs.copyFileSync(p,p+'.bak-gassan-visibility-'+Date.now());
fs.writeFileSync(p,next);
console.log('Готово. Перезагрузите страницу ведущего: код требуется после каждой перезагрузки.');
