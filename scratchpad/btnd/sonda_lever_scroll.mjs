// Lo scorrimento della striscia `.scroll-content-x.mode-center` e' scritto dal
// JS (`scrollTabsCentered`, utilita.js:950, chiamato da start-script.js:83) con
// una jQuery `.animate()`: e' uno STATO A RUNTIME e dipende dal tempo. Qui lo
// si misura appena caricata la pagina, dopo 1,5 s e dopo 4 s.
import { chromium as _c } from 'playwright-core';
import { execSync } from 'node:child_process';
import { createServer } from 'node:http';
import { readFileSync, existsSync, unlinkSync } from 'node:fs';
import { extname, join } from 'node:path';
import { trovaChromium } from '../../tools/gate/chromium.mjs';
import { preparaPagina, attendiImmagini } from '../../tools/gate/eager.mjs';
const ROOT='kit_posteit_current', OUT='__sonda_lever_scroll.html';
execSync(`python3 tools/ssi_inline.py /pages/posteit/brand.shtml ${OUT}`, {stdio:'ignore'});
const MIME={'.html':'text/html','.css':'text/css','.js':'application/javascript','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.gif':'image/gif','.woff':'font/woff','.woff2':'font/woff2','.ttf':'font/ttf'};
const srv=createServer((req,res)=>{const p=join(ROOT,decodeURIComponent(req.url.split('?')[0]));
 if(!existsSync(p)||p.endsWith('/')){res.writeHead(404);return res.end();}
 res.writeHead(200,{'Content-Type':MIME[extname(p)]||'application/octet-stream'});res.end(readFileSync(p));});
await new Promise(r=>srv.listen(0,r)); const port=srv.address().port;
const br=await _c.launch({executablePath:trovaChromium(),args:['--no-sandbox']});
const leggi = () => {
  const R=n=>n==null?null:+n.toFixed(2);
  const a=document.querySelector('a.link-lever'); const ul=a.closest('ul'); const wrap=ul.parentElement;
  const b=n=>{const r=n.getBoundingClientRect();return {x:R(r.x),w:R(r.width)};};
  return {sl:R(ul.scrollLeft), sw:ul.scrollWidth, cw:ul.clientWidth,
    wrap:b(wrap), li:[...ul.children].map(l=>b(l))};
};
const out={};
for (const w of [414,768]) {
  const ctx=await br.newContext({viewport:{width:w,height:1000},deviceScaleFactor:1});
  const pg=await ctx.newPage(); await preparaPagina(pg);
  await pg.goto(`http://127.0.0.1:${port}/${OUT}`,{waitUntil:'load'}); await attendiImmagini(pg);
  out[w]={};
  out[w].subito = await pg.evaluate(leggi);
  await pg.waitForTimeout(1500); out[w].t1500 = await pg.evaluate(leggi);
  await pg.waitForTimeout(2500); out[w].t4000 = await pg.evaluate(leggi);
  await ctx.close();
}
await br.close(); srv.close(); try{unlinkSync(join(ROOT,OUT));}catch{}
console.log(JSON.stringify(out,null,1));
