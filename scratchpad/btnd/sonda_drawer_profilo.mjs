// Struttura completa del drawer PROFILO dal DOM: ogni livello con box, margini e padding.
// Il drawer e' chiuso al primo paint: si apre con --js prima di misurare.
import { chromium as _c } from 'playwright-core';
import { execSync } from 'node:child_process';
import { createServer } from 'node:http';
import { readFileSync, existsSync, unlinkSync } from 'node:fs';
import { extname, join } from 'node:path';
import { trovaChromium } from '../../tools/gate/chromium.mjs';
import { preparaPagina, attendiImmagini } from '../../tools/gate/eager.mjs';
const ROOT='kit_posteit_current', OUT='__sonda_drawer_profilo.html';
const PAG = process.env.PAG || '/pages/posteit/profilo.shtml';
const BANDE = (process.env.BANDE||'414,768,1024,1334').split(',').map(Number);
execSync(`python3 tools/ssi_inline.py ${PAG} ${OUT}`, { stdio: 'pipe' });
const MIME={'.html':'text/html','.css':'text/css','.js':'application/javascript','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.gif':'image/gif','.woff':'font/woff','.woff2':'font/woff2','.ttf':'font/ttf','.json':'application/json'};
const srv=createServer((req,res)=>{const p=join(ROOT,decodeURIComponent(req.url.split('?')[0]));
 if(!existsSync(p)||p.endsWith('/')){res.writeHead(404);return res.end();}
 res.writeHead(200,{'Content-Type':MIME[extname(p)]||'application/octet-stream'});res.end(readFileSync(p));});
await new Promise(r=>srv.listen(0,r)); const port=srv.address().port;
const br=await _c.launch({executablePath:trovaChromium(),args:['--no-sandbox']});
const out={};
try {
for (const w of BANDE) {
  const ctx=await br.newContext({viewport:{width:w,height:1000},deviceScaleFactor:1});
  const pg=await ctx.newPage(); await preparaPagina(pg);
  await pg.goto(`http://127.0.0.1:${port}/${OUT}`,{waitUntil:'load'}); await attendiImmagini(pg);
  await pg.evaluate(()=>{ document.querySelectorAll('.side-offcanvas').forEach(e=>e.classList.remove('side-offcanvas-close'));
    document.querySelectorAll('*').forEach(e=>{ e.style.transition='none'; e.style.animation='none'; }); });
  await pg.waitForTimeout(400);
  out[w]=await pg.evaluate(()=>{
    const root=document.querySelector('#menu-profilo'); if(!root) return null;
    const r=[]; const rb=root.getBoundingClientRect();
    (function walk(n,d){
      if(d>11) return;
      const b=n.getBoundingClientRect(); const cs=getComputedStyle(n);
      if(b.width===0&&b.height===0) return;
      r.push({d, tag:n.tagName.toLowerCase(), cls:(n.className&&n.className.baseVal!==undefined?n.className.baseVal:n.className||'').toString().slice(0,80),
        id:n.id||'',
        x:+(b.x-rb.x).toFixed(2), y:+(b.y-rb.y).toFixed(2), w:+b.width.toFixed(2), h:+b.height.toFixed(2),
        pad:[cs.paddingTop,cs.paddingRight,cs.paddingBottom,cs.paddingLeft].join('/'),
        mar:[cs.marginTop,cs.marginRight,cs.marginBottom,cs.marginLeft].join('/'),
        pos:cs.position, ov:cs.overflowY, bg:cs.backgroundColor, bgi:(cs.backgroundImage||'none').slice(0,60),
        txt:(n.children.length===0?(n.textContent||'').trim().slice(0,40):'')});
      for(const c of n.children) walk(c,d+1);
    })(root,0);
    return {drawerX:+rb.x.toFixed(2), drawerY:+rb.y.toFixed(2), nodi:r};
  });
  await ctx.close();
}
} finally { await br.close(); srv.close(); try{unlinkSync(join(ROOT,OUT));}catch{} }
console.log(JSON.stringify(out,null,1));
