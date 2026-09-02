import { spawn, execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs';
import { preparaPagina } from '/home/user/posteit-code-connect/tools/gate/eager.mjs';
const ROOT='/home/user/posteit-code-connect', KIT=join(ROOT,'kit_posteit_current');
const PORTA=8911, slug='__bch2.html';
execFileSync('python3',[join(ROOT,'tools','ssi_inline.py'),'/pages/posteit-area/private/myposte/bacheca.shtml',slug],{cwd:ROOT});
const srv=spawn('python3',['-m','http.server',String(PORTA)],{cwd:KIT,stdio:'ignore'});
await new Promise(r=>setTimeout(r,900));
const {chromium}=await import('playwright-core');
const b=await chromium.launch({executablePath:trovaChromium(),args:['--no-sandbox']});
const out=[];
for (const w of [414,768,1024,1334]) {
  const pg=await b.newPage({viewport:{width:w,height:1000},deviceScaleFactor:1});
  await preparaPagina(pg);
  await pg.goto(`http://localhost:${PORTA}/${slug}`,{waitUntil:'networkidle',timeout:45000});
  out.push({w, r: await pg.evaluate(() => {
    const res = {};
    const wrap = document.querySelector('.pagination-wrap');
    if (wrap) { const b=wrap.getBoundingClientRect(); const ul=wrap.querySelector('ul');
      const ub = ul ? ul.getBoundingClientRect() : null;
      res.pagination = { x:+b.left.toFixed(2), w:+b.width.toFixed(2), h:+b.height.toFixed(2),
        ta:getComputedStyle(wrap).textAlign, cls: String(wrap.className).slice(0,40),
        ulX: ub && +ub.left.toFixed(2), ulW: ub && +ub.width.toFixed(2), ulDisp: ul && getComputedStyle(ul).display };
    }
    res.toolbar = [...document.querySelectorAll('.btn-link')].filter(a=>/Segna|Elimina|recente/.test(a.textContent)).map(a=>{
      const b=a.getBoundingClientRect(); const ic=a.querySelector('.icon');
      const ib = ic ? ic.getBoundingClientRect() : null;
      return { t:a.textContent.trim().slice(0,20), x:+b.left.toFixed(2), w:+b.width.toFixed(2),
        icona: ib ? (ib.left > b.left + b.width/2 ? 'coda' : 'testa') : 'nessuna',
        icX: ib && +ib.left.toFixed(2), icCls: ic && String(ic.className) };
    });
    return res;
  })});
  await pg.close();
}
await b.close(); srv.kill();
console.log(JSON.stringify(out));
