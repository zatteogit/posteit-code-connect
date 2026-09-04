// Scatta il drawer aperto a scala 1 sul viewport (non fullPage: il drawer e' `position: fixed`).
import { chromium as _c } from 'playwright-core';
import { execSync } from 'node:child_process';
import { createServer } from 'node:http';
import { readFileSync, existsSync, unlinkSync } from 'node:fs';
import { extname, join } from 'node:path';
import { trovaChromium } from '../../tools/gate/chromium.mjs';
import { preparaPagina, attendiImmagini } from '../../tools/gate/eager.mjs';
const ROOT='kit_posteit_current', OUT='__scatta_drawer.html';
const PAG = process.env.PAG || '/pages/posteit-area/private/myposte/profilo.shtml';
const SEL = process.env.SEL || '#menu-profilo';
const BANDE = (process.env.BANDE||'414,768').split(',').map(Number);
const DEST = process.env.DEST || '/tmp';
execSync(`python3 tools/ssi_inline.py ${PAG} ${OUT}`, { stdio: 'pipe' });
const MIME={'.html':'text/html','.css':'text/css','.js':'application/javascript','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.gif':'image/gif','.woff':'font/woff','.woff2':'font/woff2','.ttf':'font/ttf'};
const srv=createServer((req,res)=>{const p=join(ROOT,decodeURIComponent(req.url.split('?')[0]));
 if(!existsSync(p)||p.endsWith('/')){res.writeHead(404);return res.end();}
 res.writeHead(200,{'Content-Type':MIME[extname(p)]||'application/octet-stream'});res.end(readFileSync(p));});
await new Promise(r=>srv.listen(0,r)); const port=srv.address().port;
const br=await _c.launch({executablePath:trovaChromium(),args:['--no-sandbox']});
try {
for (const w of BANDE) {
  const ctx=await br.newContext({viewport:{width:w,height:1000},deviceScaleFactor:1});
  const pg=await ctx.newPage(); await preparaPagina(pg);
  await pg.goto(`http://127.0.0.1:${port}/${OUT}`,{waitUntil:'load'}); await attendiImmagini(pg);
  await pg.evaluate((sel)=>{ document.querySelectorAll('.side-offcanvas').forEach(e=>{ if(e.matches(sel)) e.classList.remove('side-offcanvas-close'); });
    document.querySelectorAll('*').forEach(e=>{ e.style.transition='none'; e.style.animation='none'; });
    const o=document.querySelector('#overlay'); if(o) o.remove();
  }, SEL);
  await pg.waitForTimeout(500);
  const el = await pg.$(SEL);
  await el.screenshot({ path: `${DEST}/kitdrw_${w}.png` });
  const box = await el.boundingBox();
  console.error(w, JSON.stringify(box));
  await ctx.close();
}
} finally { await br.close(); srv.close(); try{unlinkSync(join(ROOT,OUT));}catch{} }
