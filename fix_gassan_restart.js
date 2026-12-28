#!/usr/bin/env node
'use strict';
// fix_gassan_restart.js — позволяет начать квиз «с самого начала» после финала, а также добавляет кнопку в админку.
const fs=require('fs'),cp=require('child_process');
const check=(f,c)=>{const t=f+'.chk.tmp.js';try{fs.writeFileSync(t,c);cp.execFileSync(process.execPath,['--check',t],{stdio:'pipe'})}finally{try{fs.unlinkSync(t)}catch(e){}}};
let g=fs.readFileSync('gassan.js','utf8'),a=fs.readFileSync('public/gassan/admin.html','utf8');
if(g.includes('function restart()'))throw new Error('Исправление уже установлено. Ничего не изменено.');
const A="s.on('host:ready', () => { if (s.data.role === 'host') launch(); });";
const B="s.on('a:start', adm(() => { if (G.phase === 'idle')";
const F="  function pause(on) {";
const BTN='<button class="r" data-e="a:reset">↺ В лобби</button>';
for(const [t,n] of [[A,'host:ready'],[B,'a:start'],[F,'pause']])if(!g.includes(t))throw new Error('Не найден фрагмент '+n+'. Ничего не изменено.');
if(!a.includes(BTN))throw new Error('Не найдена кнопка админки. Ничего не изменено.');
const RESTART=`  function restart() {
    clearT(); G.tok++; if (G.cur && G.cur.hintTimers) G.cur.hintTimers.forEach(clearTimeout);
    G.steps = []; G.cur = null; G.voice = null; G.paused = false; G.endsAt = null; G.round = -1; G.reserve = {};
    players().forEach(p => { p.score = 0; p.streak = 0; p.answer = null; p.gain = 0; });
    toHost('voice:stop', {}); timeEmit(); G.phase = 'idle'; launch();
  }
`;
g=g.replace(F,RESTART+F);
g=g.replace(A,"s.on('host:ready', () => { if (s.data.role !== 'host') return; if (G.phase === 'idle' || G.phase === 'final') return restart(); if (G.phase === 'launch' && !G.voice) lobby(); });");
g=g.replace(B,"s.on('a:restart', adm(() => restart()));\n    s.on('a:start', adm(() => { if (G.phase === 'final') return restart(); if (G.phase === 'idle')");
a=a.replace(BTN,BTN+'<button class="r" data-e="a:restart">⟲ С самого начала</button>');
check('gassan.js',g);
const stamp=Date.now();
fs.copyFileSync('gassan.js','gassan.js.bak-restart-'+stamp);fs.copyFileSync('public/gassan/admin.html','public/gassan/admin.html.bak-restart-'+stamp);
fs.writeFileSync('gassan.js',g);fs.writeFileSync('public/gassan/admin.html',a);
console.log('Готово. Перезапустите сервер: pm2 restart all. Затем нажмите «Войти» на экране /gassan — игра начнётся с заставки.');
