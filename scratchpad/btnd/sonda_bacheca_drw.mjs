import { chromium as _c } from 'playwright-core';
import { execSync } from 'node:child_process';
import { createServer } from 'node:http';
import { readFileSync, existsSync, unlinkSync } from 'node:fs';
import { extname, join } from 'node:path';
import { trovaChromium } from '../../tools/gate/chromium.mjs';
import { preparaPagina, attendiImmagini } from '../../tools/gate/eager.mjs';
const ROOT='kit_posteit_current', OUT='__sonda_bacheca_drw.html';
execSync(`python3 tools/ssi_inline.py /pages/posteit-area/private/myposte/profilo.shtml ${OUT}`, { stdio: 'pipe' });
const MIME={'.html':'text/html','.css':'text/css','.js':'application/javascript','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.woff':'font/woff','.woff2':'font/woff2','.ttf':'font/ttf'};
const srv=createServer((q,s)=>{const p=join(ROOT,decodeURIComponent(q.url.split('?')[0]));
 if(!existsSync(p)||p.endsWith('/')){s.writeHead(404);return s.end();}
 s.writeHead(200,{'Content-Type':MIME[extname(p)]||'application/octet-stream'});s.end(readFileSync(p));});
await new Promise(r=>srv.listen(0,r)); const port=srv.address().port;
const br=await _c.launch({executablePath:trovaChromium(),args:['--no-sandbox']});
try{
const ctx=await br.newContext({viewport:{width:768,height:1000},deviceScaleFactor:1});
const pg=await ctx.newPage(); await preparaPagina(pg);
await pg.goto(`http://127.0.0.1:${port}/${OUT}`,{waitUntil:'load'}); await attendiImmagini(pg);
await pg.evaluate(()=>{ const d=document.querySelector('#bacheca-side'); d.classList.remove('side-offcanvas-close'); });
await pg.waitForTimeout(300);
const r = await pg.evaluate(()=>{
  const d=document.querySelector('#bacheca-side'); const rb=d.getBoundingClientRect();
  const out=[];
  for (const sel of ['.btn .icon svg','.tile-wrap .btn.btn-link','.tile-wrap .btn.btn-link .icon svg']) {
    document.querySelectorAll('#bacheca-side ' + sel).forEach((e,i)=>{ if(i>2) return;
      const c=getComputedStyle(e); const b=e.getBoundingClientRect();
      out.push({sel, i, fill:c.fill, color:c.color, w:+b.width.toFixed(2), h:+b.height.toFixed(2), x:+(b.x-rb.x).toFixed(2), y:+(b.y-rb.y).toFixed(2)});
    });
  }
  return out;
});
console.log(JSON.stringify(r,null,1));
} finally { await br.close(); srv.close(); try{unlinkSync(join(ROOT,OUT));}catch{} }
