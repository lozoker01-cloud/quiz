#!/usr/bin/env node
'use strict';
const fs=require('fs');
const p='gassan_content.js';
const source=fs.readFileSync(p,'utf8');
const C=require(require('path').resolve(p));
const r=C.rounds.find(x=>/хронометр|хронология/i.test(x.title));
if(!r)throw new Error('Раунд хронологии не найден. Ничего не изменено.');
let count=0;
for(const q of r.questions){q.o=q.o.map(o=>o.replace(/\s*\(\d{3,4}\)/g,m=>{count++;return ''}));if(new Set(q.o).size!==q.o.length)throw new Error('После удаления дат совпадают варианты. Ничего не изменено.');}
if(!count)throw new Error('Даты в скобках не найдены: возможно, исправление уже установлено.');
fs.copyFileSync(p,p+'.bak-dates-'+Date.now());
fs.writeFileSync(p,"'use strict';\nmodule.exports = "+JSON.stringify(C,null,1)+';\n');
console.log('Готово: убрано дат из вариантов: '+count+'. Пояснения после ответа сохранены.');
