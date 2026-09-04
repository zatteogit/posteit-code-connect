// Il colore del nome utente nell'header (fedbar e navbar loggate) e dei testi
// che in Figma legano il primitivo nero puro `color/neutral/0`.
import { chromium } from 'playwright-core';
import { execFileSync } from 'node:child_process';
import { createServer } from 'node:http';
import { readFileSync, existsSync, unlinkSync } from 'node:fs';
import { extname, join } from 'node:path';
import { trovaChromium } from '../../tools/gate/chromium.mjs';
import { preparaPagina, attendiImmagini } from '../../tools/gate/eager.mjs';
const ROOT = new URL('../../', import.meta.url).pathname, KIT = join(ROOT,'kit_posteit_current'), tmp=[];
const mime={'.html':'text/html','.css':'text/css','.js':'text/javascript','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml','.woff2':'font/woff2','.ttf':'font/ttf'};
const srv=createServer((q,r)=>{const f=join(KIT,decodeURIComponent(q.url.split('?')[0]));
  if(!existsSync(f)){r.writeHead(404);return r.end();} r.writeHead(200,{'Content-Type':mime[extname(f)]||'application/octet-stream'}); r.end(readFileSync(f));});
await new Promise(r=>srv.listen(0,r)); const P=srv.address().port;
const br=await chromium.launch({executablePath:trovaChromium(),args:['--no-sandbox']});
const out={};
try{
  for (const [slug, rel] of [['myposte-index','/pages/posteit-area/private/myposte/index.shtml'],
                             ['appuntamenti-home','/pages/posteit-area/appuntamenti/appuntamenti-home.shtml']]) {
    const dest=join(KIT,'__nu_'+slug+'.html');
    execFileSync('python3',[join(ROOT,'tools/ssi_inline.py'),rel,dest],{cwd:ROOT}); tmp.push(dest);
    const ctx=await br.newContext({viewport:{width:1334,height:1000},deviceScaleFactor:1});
    const pg=await ctx.newPage(); await preparaPagina(pg);
    await pg.goto(`http://localhost:${P}/__nu_${slug}.html`,{waitUntil:'load'}); await attendiImmagini(pg);
    out[slug]=await pg.evaluate(()=>{
      const res=[];
      for (const sel of ['.fedbar-object-login','.navbar-object-login','.fedbar-object-login span','.navbar-object-login span']) {
        for (const e of [...document.querySelectorAll(sel)].filter(x=>x.getBoundingClientRect().width>0)) {
          const s=getComputedStyle(e);
          res.push(`${sel} «${(e.textContent||'').trim().slice(0,22)}» color=${s.color} fs=${s.fontSize}/${s.lineHeight} w=${s.fontWeight}`); } }
      return res.slice(0,8);
    });
    await ctx.close();
  }
} finally { await br.close(); srv.close(); for(const t of tmp) try{unlinkSync(t);}catch{} }
console.log(JSON.stringify(out,null,1));
