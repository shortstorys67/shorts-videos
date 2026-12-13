import { chromium } from '/opt/npm-tools/node_modules/playwright/index.mjs';
import { spawn } from 'child_process'; import fs from 'fs';
const [mode, arg, out] = process.argv.slice(2);
const b = await chromium.launch({executablePath:'/usr/bin/google-chrome'});
const p = await b.newPage({viewport:{width:400,height:400}});
p.on('console', m=>console.log('PAGE:', m.text())); p.on('pageerror', e=>console.log('ERR:', e.message));
await p.goto('file:///home/claude/shorts-videos/pipeline/dickens-weihnachtsgeschichte/index.html');
await p.evaluate(async()=>{ await document.fonts.load('800 86px Poppins'); });
if (mode==='thumb'){ await p.evaluate(()=>{window.NOCAP=1});
  const d = await p.evaluate(f=>{render(f);return document.getElementById('c').toDataURL('image/png')}, Number(arg));
  fs.writeFileSync(out, Buffer.from(d.split(',')[1],'base64'));
} else if (mode==='stills'){
  fs.mkdirSync(out,{recursive:true});
  for (const f of arg.split(',').map(Number)){
    const d = await p.evaluate(f=>{render(f);return document.getElementById('c').toDataURL('image/jpeg',0.85)}, f);
    fs.writeFileSync(`${out}/f${String(f).padStart(4,'0')}.jpg`, Buffer.from(d.split(',')[1],'base64'));
  }
} else {
  const [a,z] = arg.split('-').map(Number);
  const ff = spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-preset','veryfast','-crf','17','-pix_fmt','yuv420p',out]);
  const t0=Date.now();
  for (let f=a; f<z; f++){
    const d = await p.evaluate(f=>{render(f);return document.getElementById('c').toDataURL('image/jpeg',0.93)}, f);
    if(!ff.stdin.write(Buffer.from(d.split(',')[1],'base64'))) await new Promise(r=>ff.stdin.once('drain',r));
    if(f%150===0) console.log(f, ((Date.now()-t0)/1000).toFixed(0)+'s');
  }
  ff.stdin.end(); await new Promise(r=>ff.on('close',r));
}
await b.close();
