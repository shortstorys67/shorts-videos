import { chromium } from '/opt/npm-tools/node_modules/playwright/index.mjs'; import fs from 'fs';
const b = await chromium.launch({executablePath:'/usr/bin/google-chrome'}); const p = await b.newPage();
await p.goto('file://' + process.cwd() + '/index.html'); await p.evaluate(()=>document.fonts.load('800 86px Poppins'));
const f = +process.argv[2]; const d = await p.evaluate(f=>{window.NOCAP=1;label=()=>{};stampText=()=>{};qmarks=()=>{};bubbleText=()=>{};sparkle=()=>{};flash=()=>{};render(f);return document.getElementById('c').toDataURL('image/png')}, f);
fs.writeFileSync('thumb_base.png', Buffer.from(d.split(',')[1],'base64')); await b.close();
