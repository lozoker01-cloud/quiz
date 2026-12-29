#!/usr/bin/env node
'use strict';
// remove_wave.js — полностью убирает категорию «МОЯ ВОЛНА ЯНДЕКСА». Квиз «Гассан» не затрагивается.
const fs=require('fs'),path=require('path'),cp=require('child_process');
const syn=(f,c)=>{const t=f+'.chk.tmp.js';try{fs.writeFileSync(t,c);cp.execFileSync(process.execPath,['--check',t],{stdio:'pipe'});return null}catch(e){return String(e.stderr||e.message).split('\n').slice(0,6).join('\n')}finally{try{fs.unlinkSync(t)}catch(x){}}};
const stamp=Date.now(),out=[],jobs=[];
// 1. server.js: убрать подключение
const sf='server.js';
if(fs.existsSync(sf)){
  const s=fs.readFileSync(sf,'utf8');
  const n=s.replace(/\/\* wave_quiz \*\/\r?\ntry \{ require\('\.\/wave'\)[^\n]*\r?\n/,'');
  if(n===s)out.push(s.includes("require('./wave')")?'⚠ server.js: подключение найдено, но в нестандартном виде. Удалите строки с «wave» вручную':'ℹ server.js: подключения «Моей волны» нет');
  else{const e=syn(sf,n);if(e)throw new Error('server.js после правки не проходит проверку:\n'+e);jobs.push([sf,n]);out.push('✔ server.js: подключение убрано');}
}
// 2. host.js: убрать блок категории
const hf='public/host.js',M='/* whitequiz-wave-category-v1 */';
if(fs.existsSync(hf)){
  const h=fs.readFileSync(hf,'utf8'),i=h.indexOf(M);
  if(i<0)out.push('ℹ host.js: блока категории нет');
  else{
    const endMark='setTimeout(decorate, 500);\n})();',j=h.indexOf(endMark,i);
    if(j<0)throw new Error('Не найден конец блока категории в host.js. Ничего не изменено.');
    const n=(h.slice(0,i).replace(/\s*$/,'\n')+h.slice(j+endMark.length).replace(/^\s*/,''));
    const e=syn(hf,n);if(e)throw new Error('host.js после правки не проходит проверку:\n'+e);
    jobs.push([hf,n]);out.push('✔ host.js: блок категории убран (код «гассан» и остальное не тронуты)');
  }
}
for(const [f,c] of jobs){fs.copyFileSync(f,f+'.bak-rmwave-'+stamp);fs.writeFileSync(f,c)}
// 3. файлы
for(const f of ['wave.js','wave_lib.js']){if(fs.existsSync(f)){fs.unlinkSync(f);out.push('✔ удалён '+f)}}
if(fs.existsSync('public/wave')){fs.rmSync('public/wave',{recursive:true,force:true});out.push('✔ удалена папка public/wave')}
console.log(out.join('\n'));console.log('Перезапустите сервер: pm2 restart all. Затем обновите страницу ведущего (Ctrl+Shift+R).');
