import { spawn, execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs';
import { preparaPagina } from '/home/user/posteit-code-connect/tools/gate/eager.mjs';
const ROOT = '/home/user/posteit-code-connect';
const KIT = join(ROOT, 'kit_posteit_current');
const PORTA = 8903, slug = '__sonda_call2.html';
execFileSync('python3', [join(ROOT,'tools','ssi_inline.py'),
  '/pages/posteit-area/assistenza/assistenza-chiamaci.shtml', slug], { cwd: ROOT });
const srv = spawn('python3', ['-m','http.server',String(PORTA)], { cwd: KIT, stdio:'ignore' });
await new Promise(r=>setTimeout(r,900));
const { chromium } = await import('playwright-core');
const b = await chromium.launch({ executablePath: trovaChromium(), args:['--no-sandbox'] });
const out = [];
for (const w of [414,768,1024,1200]) {
  const pg = await b.newPage({ viewport:{width:w,height:1000}, deviceScaleFactor:1 });
  await preparaPagina(pg);
  await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil:'networkidle', timeout:45000 });
  out.push({ w, r: await pg.evaluate(() => [...document.querySelectorAll('.border-sm-left')].slice(0,3).map(c => {
    const b = c.getBoundingClientRect(), s = getComputedStyle(c);
    const k = c.firstElementChild ? c.firstElementChild.getBoundingClientRect() : null;
    const row = c.parentElement, sib = [...row.children].find(x=>x!==c);
    const sb = sib.getBoundingClientRect(), sk = sib.firstElementChild ? sib.firstElementChild.getBoundingClientRect() : null;
    return { rowX:+row.getBoundingClientRect().left.toFixed(2), rowW:+row.getBoundingClientRect().width.toFixed(2),
      testoX:+sb.left.toFixed(2), testoW:+sb.width.toFixed(2), testoContX: sk && +sk.left.toFixed(2), testoContW: sk && +sk.width.toFixed(2),
      cls: c.className.slice(0,44), x:+b.left.toFixed(2), w:+b.width.toFixed(2), h:+b.height.toFixed(2),
      bl:s.borderLeftWidth, blc:s.borderLeftColor, pl:s.paddingLeft,
      figlioX: k && +k.left.toFixed(2), figlioW: k && +k.width.toFixed(2) };
  })) });
  await pg.close();
}
await b.close(); srv.kill();
console.log(JSON.stringify(out));
