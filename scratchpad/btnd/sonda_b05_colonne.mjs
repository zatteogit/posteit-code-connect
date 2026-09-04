// Misura le due colonne dell'hero di b05 (concept-b mode-promo): quanto e' alta
// la colonna di testo, quanto la colonna immagine, e dove sta la foto.
import { chromium as _c } from 'playwright-core';
import { execSync } from 'node:child_process';
import { createServer } from 'node:http';
import { readFileSync, existsSync, unlinkSync } from 'node:fs';
import { extname, join } from 'node:path';
import { trovaChromium } from '../../tools/gate/chromium.mjs';
import { preparaPagina, attendiImmagini } from '../../tools/gate/eager.mjs';
const ROOT='kit_posteit_current', OUT='__sonda_b05.html';
execSync(`python3 tools/ssi_inline.py /pages/posteit/scheda-concept-b05-base.shtml ${OUT}`, { stdio:'inherit' });
const MIME={'.html':'text/html','.css':'text/css','.js':'application/javascript','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.gif':'image/gif','.woff':'font/woff','.woff2':'font/woff2','.ttf':'font/ttf','.json':'application/json'};
const srv=createServer((req,res)=>{const p=join(ROOT,decodeURIComponent(req.url.split('?')[0]));
 if(!existsSync(p)||p.endsWith('/')){res.writeHead(404);return res.end();}
 res.writeHead(200,{'Content-Type':MIME[extname(p)]||'application/octet-stream'});res.end(readFileSync(p));});
await new Promise(r=>srv.listen(0,r)); const port=srv.address().port;
const br=await _c.launch({executablePath:trovaChromium(),args:['--no-sandbox']});
const out={};
for (const w of [414,768,1024,1334]) {
  const ctx=await br.newContext({viewport:{width:w,height:1000},deviceScaleFactor:1});
  const pg=await ctx.newPage(); await preparaPagina(pg);
  await pg.goto(`http://127.0.0.1:${port}/${OUT}`,{waitUntil:'load'}); await attendiImmagini(pg);
  out[w]=await pg.evaluate(()=>{
    const R=n=>n?+n.toFixed(2):null;
    const sez=document.querySelector('#content-abstract');
    const pw=sez.querySelector('.picture-wrap');
    let row=pw; while(row && !row.classList.contains('row')) row=row.parentElement;
    if(!row) row=sez.querySelector('.row');
    const wraps=[...row.children];
    const box=n=>{const b=n.getBoundingClientRect(); const c=getComputedStyle(n);
      return {cls:n.className, x:R(b.x), y:R(b.y), w:R(b.width), h:R(b.height),
        minH:c.minHeight, pos:c.position, ov:c.overflow};};
    const bR=row.getBoundingClientRect();
    const pic=pw;
    const img=pic?pic.querySelector('img'):null;
    const abs=sez.querySelector('.abstract-advantage');
    const head=sez.querySelector('.abstract-heading');
    const rel=n=>{if(!n)return null;const b=n.getBoundingClientRect();
      return {x:R(b.x-bR.x), y:R(b.y-bR.y), w:R(b.width), h:R(b.height)};};
    const cs=getComputedStyle(sez);
    return {
      sezione:{cls:sez.className, h:R(sez.getBoundingClientRect().height),
        pad:[cs.paddingTop,cs.paddingBottom].join('/'), mar:[cs.marginTop,cs.marginBottom].join('/'), ov:cs.overflow},
      row:{h:R(bR.height), w:R(bR.width)},
      colonne: wraps.map(box),
      pictureWrap: pic? {...rel(pic), minH:getComputedStyle(pic).minHeight, pos:getComputedStyle(pic).position} : null,
      img: img? {...rel(img), pos:getComputedStyle(img).position, bottom:getComputedStyle(img).bottom, left:getComputedStyle(img).left} : null,
      heading: rel(head), advantage: rel(abs),
      advantageFigli: abs? [...abs.children].map(c=>({cls:c.className, ...rel(c)})) : null,
    };
  });
  await ctx.close();
}
await br.close(); srv.close(); try{unlinkSync(join(ROOT,OUT));}catch{}
console.log(JSON.stringify(out,null,1));
