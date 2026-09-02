import { spawn, execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs';
import { preparaPagina } from '/home/user/posteit-code-connect/tools/gate/eager.mjs';
const ROOT='/home/user/posteit-code-connect', KIT=join(ROOT,'kit_posteit_current');
const PORTA=8977, slug='__homemedia2.html';
execFileSync('python3',[join(ROOT,'tools','ssi_inline.py'),'/pages/posteit/home.shtml',slug],{cwd:ROOT});
const srv=spawn('python3',['-m','http.server',String(PORTA)],{cwd:KIT,stdio:'ignore'});
await new Promise(r=>setTimeout(r,900));
const {chromium}=await import('playwright-core');
const b=await chromium.launch({executablePath:trovaChromium(),args:['--no-sandbox']});
for (const w of [414,768,1024,1334]) {
  const pg=await b.newPage({viewport:{width:w,height:1000},deviceScaleFactor:1});
  await preparaPagina(pg);
  await pg.goto('http://localhost:'+PORTA+'/'+slug,{waitUntil:'networkidle',timeout:60000});
  const r=await pg.evaluate(()=>{
    const h=[...document.querySelectorAll('main h2')].filter(e=>e.textContent.includes('Cliente Business')).find(e=>e.getBoundingClientRect().width>0);
    const med=h.closest('.media');
    const R=e=>{if(!e)return null;const r=e.getBoundingClientRect();const s=getComputedStyle(e);
      return {x:+r.x.toFixed(2), w:+r.width.toFixed(2), h:+r.height.toFixed(2), cls:e.className||e.tagName,
              m:[s.marginTop,s.marginRight,s.marginBottom,s.marginLeft].join('/'),
              p:[s.paddingTop,s.paddingRight,s.paddingBottom,s.paddingLeft].join('/'), d:s.display};};
    const left=med.querySelector('.media-left,.media-object,.pull-left');
    return {media:R(med), left:R(left), img:R(left&&left.querySelector('img,svg')),
      body:R(med.querySelector('.media-body')), h2:R(h),
      p:R(med.querySelector('.media-body p'))};
  });
  console.log(w+' '+JSON.stringify(r));
  await pg.close();
}
await b.close(); srv.kill();
