import { spawn, execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs';
import { preparaPagina } from '/home/user/posteit-code-connect/tools/gate/eager.mjs';
const ROOT='/home/user/posteit-code-connect', KIT=join(ROOT,'kit_posteit_current');
const PORTA=8905, slug='__sonda_scopri.html';
execFileSync('python3',[join(ROOT,'tools','ssi_inline.py'),'/pages/posteit-area/assistenza/assistenza-chiamaci.shtml',slug],{cwd:ROOT});
const srv=spawn('python3',['-m','http.server',String(PORTA)],{cwd:KIT,stdio:'ignore'});
await new Promise(r=>setTimeout(r,900));
const {chromium}=await import('playwright-core');
const b=await chromium.launch({executablePath:trovaChromium(),args:['--no-sandbox']});
const out=[];
for (const w of [414,768,1024,1200]) {
  const pg=await b.newPage({viewport:{width:w,height:1000},deviceScaleFactor:1});
  await preparaPagina(pg);
  await pg.goto(`http://localhost:${PORTA}/${slug}`,{waitUntil:'networkidle',timeout:45000});
  const r = await pg.evaluate(() => {
    const sel = [...document.querySelectorAll('h1,h2,h3,.content-heading')];
    const res = [];
    for (const e of sel) {
      if (!/Scopri di pi|Chiama|Assistenza|Ti chiamiamo/.test(e.textContent)) continue;
      const b = e.getBoundingClientRect(), st = getComputedStyle(e);
      res.push({ tag: e.tagName, cls: String(e.className).slice(0, 40),
        txt: e.textContent.trim().slice(0, 26),
        x: +b.left.toFixed(2), w: +b.width.toFixed(2), ta: st.textAlign,
        fs: st.fontSize, lh: st.lineHeight,
        padre: String(e.parentElement.className).slice(0, 44) });
    }
    return res;
  });
  out.push({ w, r });
  await pg.close();
}
await b.close(); srv.kill();
console.log(JSON.stringify(out));
