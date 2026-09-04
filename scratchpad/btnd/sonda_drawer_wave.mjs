import { chromium as _c } from 'playwright-core';
import { execSync } from 'node:child_process';
import { createServer } from 'node:http';
import { readFileSync, existsSync, unlinkSync } from 'node:fs';
import { extname, join } from 'node:path';
import { trovaChromium } from '../../tools/gate/chromium.mjs';
import { preparaPagina, attendiImmagini } from '../../tools/gate/eager.mjs';
const ROOT='kit_posteit_current', OUT='__probe_after.html';
execSync(`python3 tools/ssi_inline.py /pages/posteit-area/private/myposte/profilo.shtml ${OUT}`, { stdio: 'pipe' });
const MIME={'.html':'text/html','.css':'text/css','.js':'application/javascript','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.gif':'image/gif','.woff':'font/woff','.woff2':'font/woff2','.ttf':'font/ttf'};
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
  await pg.evaluate(()=>{ document.querySelectorAll('.side-offcanvas').forEach(e=>e.classList.remove('side-offcanvas-close')); });
  await pg.waitForTimeout(300);
  out[w]=await pg.evaluate(()=>{
    const b=document.querySelector('#menu-profilo .side-offcanvas-content-fixed');
    const a=getComputedStyle(b,'::after');
    const root=document.querySelector('#menu-profilo'); const rb=root.getBoundingClientRect(); const bb=b.getBoundingClientRect();
    const intro=b.querySelector('.side-offcanvas-obj-intro');
    const righe=[...intro.querySelectorAll('*')].filter(e=>e.children.length===0).map(e=>{
      const r=e.getBoundingClientRect(), c=getComputedStyle(e);
      return {t:(e.textContent||'').trim().slice(0,40), cls:(e.className||'').toString().slice(0,40),
        x:+(r.x-rb.x).toFixed(2), y:+(r.y-rb.y).toFixed(2), w:+r.width.toFixed(2), h:+r.height.toFixed(2),
        f:c.fontSize+'/'+c.lineHeight+' '+c.fontWeight, col:c.color};
    });
    const csb=getComputedStyle(b);
    return { band:{x:+(bb.x-rb.x).toFixed(2),y:+(bb.y-rb.y).toFixed(2),w:+bb.width.toFixed(2),h:+bb.height.toFixed(2)},
      bandBg:csb.backgroundColor, bandBgSize:csb.backgroundSize, bandBgPos:csb.backgroundPosition,
      bandBgImg:(csb.backgroundImage||'').replace(/^.*\//,'').slice(0,50),
      after:{w:a.width,h:a.height,left:a.left,bottom:a.bottom,pos:a.position,
        bgImg:(a.backgroundImage||'').replace(/^.*\//,'').slice(0,50), bgPos:a.backgroundPosition, bgSize:a.backgroundSize, bgRep:a.backgroundRepeat, z:a.zIndex},
      introHtml:intro.innerHTML.replace(/\s+/g,' ').slice(0,400), righe };
  });
  await ctx.close();
}
await br.close(); srv.close(); try{unlinkSync(join(ROOT,OUT));}catch{}
console.log(JSON.stringify(out,null,1));
