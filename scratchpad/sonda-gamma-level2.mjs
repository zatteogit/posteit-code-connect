import { spawn, execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs';
import { preparaPagina } from '/home/user/posteit-code-connect/tools/gate/eager.mjs';
const ROOT = '/home/user/posteit-code-connect', KIT = join(ROOT, 'kit_posteit_current');
const PORTA = 8935, slug = '__gm2.html';
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), '/pages/posteit/gamma.shtml', slug], { cwd: ROOT });
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' });
await new Promise(r => setTimeout(r, 900));
const { chromium } = await import('playwright-core');
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] });
for (const w of [414, 768]) {
  const pg = await b.newPage({ viewport: { width: w, height: 1000 }, deviceScaleFactor: 1 });
  await preparaPagina(pg);
  await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 45000 });
  const r = await pg.evaluate(() => {
    const ul = document.querySelector('.level-range');
    return [...ul.children].slice(0, 4).map(li => {
      const sp = li.querySelector('span');
      const s = getComputedStyle(sp), ls = getComputedStyle(li);
      const b = sp.getBoundingClientRect();
      return { t: sp.textContent, spanW: +b.width.toFixed(2), spanH: +b.height.toFixed(2),
        fs: s.fontSize, lh: s.lineHeight, fw: s.fontWeight, col: s.color,
        liFs: ls.fontSize, liBg: ls.backgroundColor, liR: ls.borderRadius, liPad: ls.padding, liH: +li.getBoundingClientRect().height.toFixed(2) };
    });
  });
  console.log(w + ' ' + JSON.stringify(r));
  await pg.close();
}
await b.close(); srv.kill();
