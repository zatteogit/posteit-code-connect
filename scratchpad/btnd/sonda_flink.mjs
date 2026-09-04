import { chromium } from 'playwright-core';
import { execFileSync } from 'node:child_process';
import { createServer } from 'node:http';
import { readFileSync, existsSync, unlinkSync } from 'node:fs';
import { extname, join } from 'node:path';
import { trovaChromium } from '../../tools/gate/chromium.mjs';
import { preparaPagina, attendiImmagini } from '../../tools/gate/eager.mjs';
const ROOT='/home/user/posteit-code-connect/', KIT=join(ROOT,'kit_posteit_current'), tmp=[];
const mime={'.html':'text/html','.css':'text/css','.js':'text/javascript','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml','.woff2':'font/woff2','.ttf':'font/ttf'};
const srv=createServer((q,r)=>{const f=join(KIT,decodeURIComponent(q.url.split('?')[0]));
  if(!existsSync(f)){r.writeHead(404);return r.end();} r.writeHead(200,{'Content-Type':mime[extname(f)]||'application/octet-stream'}); r.end(readFileSync(f));});
await new Promise(r=>srv.listen(0,r)); const P=srv.address().port;
const br=await chromium.launch({executablePath:trovaChromium(),args:['--no-sandbox']});
let out={};
try{
  const dest=join(KIT,'__flink.html');
  execFileSync('python3',[join(ROOT,'tools/ssi_inline.py'),'/pages/posteit/home.shtml',dest],{cwd:ROOT}); tmp.push(dest);
  for (const w of [414,1334]) {
    const ctx=await br.newContext({viewport:{width:w,height:1000},deviceScaleFactor:1});
    const pg=await ctx.newPage(); await preparaPagina(pg);
    await pg.goto(`http://localhost:${P}/__flink.html`,{waitUntil:'load'}); await attendiImmagini(pg);
    out[w]=await pg.evaluate(()=>{
      const a=[...document.querySelectorAll('.footer-column li a')].filter(e=>e.getBoundingClientRect().width>0);
      const li=[...document.querySelectorAll('.footer-column li')].filter(e=>e.getBoundingClientRect().width>0);
      const col=[...document.querySelectorAll('.footer-column')].filter(e=>e.getBoundingClientRect().width>0);
      const m=e=>{const r=e.getBoundingClientRect(); const s=getComputedStyle(e); return `${Math.round(r.width*100)/100}x${Math.round(r.height*100)/100} display=${s.display}`;};
      return { nA:a.length, primiA:a.slice(0,4).map(m), nLi:li.length, primiLi:li.slice(0,3).map(m),
               nCol:col.length, colonne:col.slice(0,4).map(e=>Math.round(e.getBoundingClientRect().width)) };
    });
    await ctx.close();
  }
} finally { await br.close(); srv.close(); for(const t of tmp) try{unlinkSync(t);}catch{} }
console.log(JSON.stringify(out,null,1));
