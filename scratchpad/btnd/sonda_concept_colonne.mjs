// Per ognuna delle 11 pagine concept: altezza della riga dell'hero, delle due
// colonne, dell'heading, dell'advantage e della foto. Serve a sapere se la
// colonna di testo puo' davvero superare l'altezza della foto nel kit.
import { chromium as _c } from 'playwright-core';
import { execSync } from 'node:child_process';
import { createServer } from 'node:http';
import { readFileSync, existsSync, unlinkSync } from 'node:fs';
import { extname, join } from 'node:path';
import { trovaChromium } from '../../tools/gate/chromium.mjs';
import { preparaPagina, attendiImmagini } from '../../tools/gate/eager.mjs';
const ROOT='kit_posteit_current';
const PAG={a01:'scheda-concept-a01-elenco',a02:'scheda-concept-a02-elenco-np',a03:'scheda-concept-a03-tabella',
 a04:'scheda-concept-a04-base',a05:'scheda-concept-a05-boxed',a06:'scheda-concept-a06-promo',
 b01:'scheda-concept-b01-elenco',b02:'scheda-concept-b02-elenco-np',b03:'scheda-concept-b03-tabella',
 b04:'scheda-concept-b04-boxed',b05:'scheda-concept-b05-base'};
const MIME={'.html':'text/html','.css':'text/css','.js':'application/javascript','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.gif':'image/gif','.woff':'font/woff','.woff2':'font/woff2','.ttf':'font/ttf','.json':'application/json'};
const srv=createServer((req,res)=>{const p=join(ROOT,decodeURIComponent(req.url.split('?')[0]));
 if(!existsSync(p)||p.endsWith('/')){res.writeHead(404);return res.end();}
 res.writeHead(200,{'Content-Type':MIME[extname(p)]||'application/octet-stream'});res.end(readFileSync(p));});
await new Promise(r=>srv.listen(0,r)); const port=srv.address().port;
const br=await _c.launch({executablePath:trovaChromium(),args:['--no-sandbox']});
const out={};
const BANDE=(process.env.BANDE||'768').split(',').map(Number);
for (const [slug,file] of Object.entries(PAG)) {
  const OUT=`__sonda_cc_${slug}.html`;
  execSync(`python3 tools/ssi_inline.py /pages/posteit/${file}.shtml ${OUT}`, {stdio:'ignore'});
  out[slug]={};
  for (const w of BANDE) {
    const ctx=await br.newContext({viewport:{width:w,height:1000},deviceScaleFactor:1});
    const pg=await ctx.newPage(); await preparaPagina(pg);
    await pg.goto(`http://127.0.0.1:${port}/${OUT}`,{waitUntil:'load'}); await attendiImmagini(pg);
    out[slug][w]=await pg.evaluate(()=>{
      const R=n=>n==null?null:+n.toFixed(2);
      const sez=document.querySelector('#content-abstract'); if(!sez) return null;
      const pw=sez.querySelector('.picture-wrap');
      let row=pw; while(row && !(row.classList&&row.classList.contains('row'))) row=row.parentElement;
      if(!row) return {noRow:true};
      const bR=row.getBoundingClientRect();
      const rel=n=>{if(!n)return null;const b=n.getBoundingClientRect();
        return {y:R(b.y-bR.y),w:R(b.width),h:R(b.height)};};
      const cols=[...row.children].map(c=>({cls:c.className,...rel(c),minH:getComputedStyle(c).minHeight}));
      const img=pw?pw.querySelector('img'):null;
      const adv=sez.querySelector('.abstract-advantage');
      return {classi:sez.className.split(' ').filter(x=>/concept|mode/.test(x)).join(' '),
        rowH:R(bR.height), cols, img:rel(img), head:rel(sez.querySelector('.abstract-heading')), adv:rel(adv),
        advCls: adv?adv.className:null};
    });
    await ctx.close();
  }
  try{unlinkSync(join(ROOT,OUT));}catch{}
}
await br.close(); srv.close();
console.log(JSON.stringify(out,null,1));
