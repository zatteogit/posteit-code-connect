import { spawn, execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs';
import { preparaPagina } from '/home/user/posteit-code-connect/tools/gate/eager.mjs';
const ROOT = '/home/user/posteit-code-connect', KIT = join(ROOT, 'kit_posteit_current');
const PORTA = 8943, slug = '__cm.html';
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), '/pages/posteit-area/cerca/cerca-mappa.shtml', slug], { cwd: ROOT });
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' });
await new Promise(r => setTimeout(r, 900));
const { chromium } = await import('playwright-core');
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] });
for (const w of [414, 768, 1024, 1200]) {
  const pg = await b.newPage({ viewport: { width: w, height: 1000 }, deviceScaleFactor: 1 });
  await preparaPagina(pg);
  await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 45000 });
  const r = await pg.evaluate(() => {
    const el = document.querySelector('.slick-scroll-filter');
    if (!el) return null;
    const q = (p) => { const s = getComputedStyle(el, p); return { display: s.display, w: s.width, h: s.height, left: s.left, right: s.right, top: s.top, bg: s.backgroundImage.slice(0, 70) }; };
    const wrap = el.closest('.content-filter-slider');
    return { cls: wrap ? wrap.className : '?', before: q('::before'), after: q('::after'),
      box: (({x,width,height}) => ({x:+x.toFixed(1),w:+width.toFixed(1),h:+height.toFixed(1)}))(el.getBoundingClientRect()) };
  });
  console.log(w + ' ' + JSON.stringify(r));
  await pg.close();
}
await b.close(); srv.kill();
