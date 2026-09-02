import { spawn, execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs';
import { preparaPagina } from '/home/user/posteit-code-connect/tools/gate/eager.mjs';
const ROOT='/home/user/posteit-code-connect', KIT=join(ROOT,'kit_posteit_current');
const PORTA=8909, slug='__tabs.html';
execFileSync('python3',[join(ROOT,'tools','ssi_inline.py'),'/pages/posteit/glossario.shtml',slug],{cwd:ROOT});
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
    const cont = document.querySelector('.default-nav-tabs-container');
    const ul = cont.querySelector('ul');
    const cb = cont.getBoundingClientRect(), ub = ul.getBoundingClientRect();
    const li = [...ul.children].map(l => { const b=l.getBoundingClientRect(); const a=l.firstElementChild;
      return {t:l.textContent.trim(), x:+b.left.toFixed(2), w:+b.width.toFixed(2), h:+b.height.toFixed(2),
        att:l.className, aw:+a.getBoundingClientRect().width.toFixed(2), ah:+a.getBoundingClientRect().height.toFixed(2),
        pad:getComputedStyle(a).padding, fs:getComputedStyle(a).fontSize}; });
    const s = getComputedStyle(ul);
    return { cont:[+cb.width.toFixed(2), +cb.height.toFixed(2)], ul:[+ub.width.toFixed(2), +ub.height.toFixed(2)],
      scrollW: ul.scrollWidth, justify:s.justifyContent, n:li.length,
      visibili: li.filter(x=>x.x>=cb.left-1 && x.x+x.w<=cb.right+1).length,
      primi: li.slice(0,4), ultimi: li.slice(-3) };
  })});
  await pg.close();
}
await b.close(); srv.kill();
console.log(JSON.stringify(out));
