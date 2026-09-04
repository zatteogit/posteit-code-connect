// Scomposizione del FOOTER di una pagina del kit, a profondita' scelta.
// USO: SEL='<css>' node scratchpad/sonda-piede3.mjs <shtml> <larghezze> <profondita'>
import { spawn, execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs';
import { preparaPagina } from '/home/user/posteit-code-connect/tools/gate/eager.mjs';
const ROOT='/home/user/posteit-code-connect', KIT=join(ROOT,'kit_posteit_current');
const PATH=process.argv[2]||'/pages/posteit/milano-cortina.shtml';
const LARG=(process.argv[3]||'414,768').split(',').map(Number);
const PROF=Number(process.argv[4]||7);
const SEL=process.env.SEL||'.content-footer-info';
const PORTA=8985, slug='__piede3.html';
execFileSync('python3',[join(ROOT,'tools','ssi_inline.py'),PATH,slug],{cwd:ROOT});
const srv=spawn('python3',['-m','http.server',String(PORTA)],{cwd:KIT,stdio:'ignore'});
await new Promise(r=>setTimeout(r,900));
const {chromium}=await import('playwright-core');
const b=await chromium.launch({executablePath:trovaChromium(),args:['--no-sandbox']});
for (const w of LARG) {
  const pg=await b.newPage({viewport:{width:w,height:1000},deviceScaleFactor:1});
  await preparaPagina(pg);
  await pg.goto('http://localhost:'+PORTA+'/'+slug,{waitUntil:'networkidle',timeout:60000});
  const r=await pg.evaluate(({SEL,PROF})=>{
    const root=document.querySelector(SEL);
    if(!root) return 'selettore senza riscontro: '+SEL;
    const out=[];
    (function w(e,d){
      if(d>PROF) return;
      const r=e.getBoundingClientRect(), s=getComputedStyle(e);
      if(s.display==='none') return;
      out.push({d, cls:(String(e.className)||e.tagName).slice(0,46), tag:e.tagName,
                h:+r.height.toFixed(2), y:+r.top.toFixed(2),
                m:[s.marginTop,s.marginBottom].join('/'), p:[s.paddingTop,s.paddingBottom].join('/'),
                fs:s.fontSize, lh:s.lineHeight});
      for (const c of e.children) w(c,d+1);
    })(root,0);
    return out;
  }, {SEL,PROF});
  console.log('=== '+w);
  if (typeof r === 'string') { console.log('  '+r); await pg.close(); continue; }
  for (const x of r) console.log('  '.repeat(x.d)+`${x.tag}.${x.cls} h ${x.h} y ${x.y} m ${x.m} p ${x.p} ${x.fs}/${x.lh}`);
  await pg.close();
}
await b.close(); srv.kill();
