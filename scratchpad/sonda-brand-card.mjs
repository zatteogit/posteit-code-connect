import { spawn, execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs';
import { preparaPagina } from '/home/user/posteit-code-connect/tools/gate/eager.mjs';
const ROOT = '/home/user/posteit-code-connect', KIT = join(ROOT, 'kit_posteit_current');
const PORTA = 8967;
const PAGINE = {brand:'/pages/posteit/brand.shtml', 'myposte-index':'/pages/posteit-area/private/myposte/index.shtml'};
for (const [nome, path] of Object.entries(PAGINE))
  execFileSync('python3', [join(ROOT,'tools','ssi_inline.py'), path, `__${nome}.html`], {cwd: ROOT});
const srv = spawn('python3', ['-m','http.server', String(PORTA)], {cwd: KIT, stdio:'ignore'});
await new Promise(r=>setTimeout(r,900));
const { chromium } = await import('playwright-core');
const b = await chromium.launch({executablePath: trovaChromium(), args:['--no-sandbox']});
for (const nome of Object.keys(PAGINE)) {
  for (const w of [414,768,1024,1334]) {
    const pg = await b.newPage({viewport:{width:w,height:1000}, deviceScaleFactor:1});
    await preparaPagina(pg);
    await pg.goto(`http://localhost:${PORTA}/__${nome}.html`, {waitUntil:'networkidle', timeout:60000});
    const r = await pg.evaluate(() => {
      const out=[];
      for (const c of document.querySelectorAll('main .panel-cards-picture')) {
        const p = c.querySelector('.cards-content p'); if(!p) continue;
        const s=getComputedStyle(p), rp=p.getBoundingClientRect();
        const rg=document.createRange(); rg.selectNodeContents(p);
        const righe=new Set([...rg.getClientRects()].map(x=>+x.top.toFixed(1))).size;
        out.push({card:+c.getBoundingClientRect().height.toFixed(2), cls:p.className,
                  ph:+rp.height.toFixed(2), fs:s.fontSize, lh:s.lineHeight, mh:s.maxHeight, righe});
      }
      return {id: document.body.id || document.querySelector('[id=homepage]')?'homepage':'', n: out.length, out: out.slice(0,3)};
    });
    console.log(nome+' '+w+' '+JSON.stringify(r));
    await pg.close();
  }
}
await b.close(); srv.kill();
