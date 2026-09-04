import { chromium as _c } from 'playwright-core';
import { execSync } from 'node:child_process';
import { createServer } from 'node:http';
import { readFileSync, existsSync, unlinkSync } from 'node:fs';
import { extname, join } from 'node:path';
import { trovaChromium } from '../../tools/gate/chromium.mjs';
import { preparaPagina, attendiImmagini } from '../../tools/gate/eager.mjs';
const ROOT='kit_posteit_current', OUT='__sonda_home_cm.html';
execSync(`python3 tools/ssi_inline.py /pages/posteit/home.shtml ${OUT}`, { stdio: 'inherit' });
const MIME={'.html':'text/html','.css':'text/css','.js':'application/javascript','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.gif':'image/gif','.woff':'font/woff','.woff2':'font/woff2','.ttf':'font/ttf','.json':'application/json'};
const srv=createServer((req,res)=>{const p=join(ROOT,decodeURIComponent(req.url.split('?')[0]));
 if(!existsSync(p)||p.endsWith('/')){res.writeHead(404);return res.end();}
 res.writeHead(200,{'Content-Type':MIME[extname(p)]||'application/octet-stream'});res.end(readFileSync(p));});
await new Promise(r=>srv.listen(0,r)); const port=srv.address().port;
const br=await _c.launch({executablePath:trovaChromium(),args:['--no-sandbox']});
const out={};
for (const w of [414,1024]) {
  const ctx=await br.newContext({viewport:{width:w,height:1000},deviceScaleFactor:1});
  const pg=await ctx.newPage(); await preparaPagina(pg);
  await pg.goto(`http://127.0.0.1:${port}/${OUT}`,{waitUntil:'load'}); await attendiImmagini(pg);
  out[w]=await pg.evaluate(()=>{
    const c=document.querySelector('#content-main'); if(!c) return null;
    const cs=getComputedStyle(c); const b=c.getBoundingClientRect();
    const w1=c.querySelector('.content-wrap'); const bw=w1?w1.getBoundingClientRect():null;
    const csw=w1?getComputedStyle(w1):null;
    return { classi:c.className, h:+b.height.toFixed(2),
      pad:[cs.paddingTop,cs.paddingRight,cs.paddingBottom,cs.paddingLeft].join('/'),
      mar:[cs.marginTop,cs.marginBottom].join('/'),
      primoWrapDy: bw? +(bw.y-b.y).toFixed(2):null, primoWrapMt: csw?csw.marginTop:null };
  });
  await ctx.close();
}
await br.close(); srv.close(); try{unlinkSync(join(ROOT,OUT));}catch{}
console.log(JSON.stringify(out,null,1));
