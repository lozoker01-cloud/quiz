#!/usr/bin/env node
'use strict';
// fix_gassan_intro.js — новый текст вступления (без числа раундов).
const fs=require('fs'),path=require('path');
const TEXT="Добро пожаловать в секретный квиз.\n\nСегодня вечером звучат песни, которые согревают, и книги, которые хочется перечитывать. Здесь открываются города и страны и вспоминаются рыбалки у тихой воды. Здесь пахнет домашней кухней, а старые телепередачи возвращают прежнее настроение.\n\nЗдесь не нужно спешить и не нужно побеждать. Нужно просто быть рядом, слушать, вспоминать и отвечать вместе.\n\nВ каждом раунде своя история.\n\nУстраивайтесь поудобнее и мы начинаем!";
const c=path.resolve('gassan_content.js');
if(!fs.existsSync(c))throw new Error('gassan_content.js не найден. Запускайте из папки проекта.');
const C=require(c);
C.voice=Object.assign({},C.voice,{intro:TEXT});
fs.copyFileSync(c,c+'.bak-intro-'+Date.now());
fs.writeFileSync(c,"'use strict';\nmodule.exports = "+JSON.stringify(C,null,1)+';\n');
const t=path.resolve('data/gassan_texts.json');
if(fs.existsSync(t)){const j=JSON.parse(fs.readFileSync(t,'utf8'));if('intro' in j){j.intro=TEXT;fs.copyFileSync(t,t+'.bak-intro-'+Date.now());fs.writeFileSync(t,JSON.stringify(j,null,1));console.log('Обновлён и сохранённый в админке текст.');}}
console.log('Готово. Перезапустите сервер: pm2 restart all. Затем загрузите новую запись в админке (блок «Озвучка и субтитры» → intro).');
