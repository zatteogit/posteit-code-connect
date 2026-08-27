import { spawn, execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs';
import { preparaPagina } from '/home/user/posteit-code-connect/tools/gate/eager.mjs';
const ROOT='/home/user/posteit-code-connect', KIT=join(ROOT,'kit_posteit_current');
const PORTA=8989, slug='__heronota.html';
const PAG=process.argv[2]||'/pages/posteit/milano-cortina.shtml';
execFileSync('python3',[join(ROOT,'tools','ssi_inline.py'),PAG,slug],{cwd:ROOT});
const srv=spawn('python3',['-m','http.server',String(PORTA)],{cwd:KIT,stdio:'ignore'});
await new Promise(r=>setTimeout(r,900));
const {chromium}=await import('playwright-core');
const b=await chromium.launch({executablePath:trovaChromium(),args:['--no-sandbox']});
for (const w of [414,768,1024,1334]) {
  const pg=await b.newPage({viewport:{width:w,height:1000},deviceScaleFactor:1});
  await preparaPagina(pg);
  await pg.goto('http://localhost:'+PORTA+'/'+slug,{waitUntil:'networkidle',timeout:60000});
  await pg.evaluate(()=>{ const s=window.jQuery&&jQuery('#content-abstract-hero .hero-h-scroll');
    if(s&&s.slick){ try{s.slick('slickPause'); s.slick('slickGoTo',0,true);}catch(e){} } });
  await pg.waitForTimeout(300);
  const r=await pg.evaluate(()=>{
    const sl=document.querySelector('#content-abstract-hero .slick-slide.slick-current')||document;
    const p=[...sl.querySelectorAll('p.fs-extrasmall')].find(e=>e.getBoundingClientRect().height>0);
    if(!p) return 'nessuna nota visibile';
    const s=getComputedStyle(p), r=p.getBoundingClientRect();
    const cella=p.parentElement, rc=cella.getBoundingClientRect();
    return {nota:{h:+r.height.toFixed(2), y:+r.top.toFixed(2), m:[s.marginTop,s.marginBottom].join('/'), fs:s.fontSize, lh:s.lineHeight, cls:p.className.slice(0,60)},
            cella:{cls:cella.className.slice(0,40), h:+rc.height.toFixed(2), y:+rc.top.toFixed(2)}};
  });
  console.log(w+' '+JSON.stringify(r));
  await pg.close();
}
await b.close(); srv.kill();
