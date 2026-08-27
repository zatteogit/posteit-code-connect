import { spawn, execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs';
import { preparaPagina } from '/home/user/posteit-code-connect/tools/gate/eager.mjs';
const ROOT='/home/user/posteit-code-connect', KIT=join(ROOT,'kit_posteit_current');
const PORTA=8913, slug='__cr2.html';
execFileSync('python3',[join(ROOT,'tools','ssi_inline.py'),'/pages/posteit-area/cerca/cerca-risultati.shtml',slug],{cwd:ROOT});
const srv=spawn('python3',['-m','http.server',String(PORTA)],{cwd:KIT,stdio:'ignore'});
await new Promise(r=>setTimeout(r,900));
const {chromium}=await import('playwright-core');
const b=await chromium.launch({executablePath:trovaChromium(),args:['--no-sandbox']});
const out=[];
for (const w of [414,768,1024,1200]) {
  const pg=await b.newPage({viewport:{width:w,height:1000},deviceScaleFactor:1});
  await preparaPagina(pg);
  await pg.goto(`http://localhost:${PORTA}/${slug}`,{waitUntil:'networkidle',timeout:45000});
  out.push({w, r: await pg.evaluate(() => {
    const blocco = document.querySelectorAll('main > div.content')[2];
    const riga = blocco.querySelector('.row-space');
    const celle = [...riga.querySelectorAll('.panel-cards-default-icon .panel-wrap > *, .panel-cards-default-icon .panel-body > *')];
    return { rigaH: +riga.getBoundingClientRect().height.toFixed(2),
      celle: celle.map(c => { const b=c.getBoundingClientRect(); const s=getComputedStyle(c);
        return { cls: String(c.className).slice(0,46), h:+b.height.toFixed(2), y:+b.top.toFixed(2), mt:s.marginTop, mb:s.marginBottom, mh:s.minHeight }; }) };
  })});
  await pg.close();
}
await b.close(); srv.kill();
console.log(JSON.stringify(out));
