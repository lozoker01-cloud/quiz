#!/usr/bin/env node
'use strict';
const fs=require('fs'),cp=require('child_process');
const p='gassan.js';
const old=fs.readFileSync(p,'utf8');
const start=old.indexOf("s.on('a:time',");
const end=old.indexOf("s.on('a:hint',",start);
if(start<0||end<0)throw new Error('Обработчик времени не найден. Файл не изменён.');
const block=old.slice(start,end);
const target='qScreen(); timeEmit();';
if(!block.includes(target))throw new Error('Ожидаемый код не найден: исправление уже применено или версия отличается. Файл не изменён.');
const next=old.slice(0,start)+block.replace(target,'timeEmit(); adminPush();')+old.slice(end);
const tmp=p+'.timer-check.js';
try{fs.writeFileSync(tmp,next);cp.execFileSync(process.execPath,['--check',tmp]);}finally{if(fs.existsSync(tmp))fs.unlinkSync(tmp);}
fs.copyFileSync(p,p+'.bak-timer-'+Date.now());
fs.writeFileSync(p,next);
console.log('Готово: изменение времени больше не перерисовывает вопрос. Перезапустите процесс сервера.');
