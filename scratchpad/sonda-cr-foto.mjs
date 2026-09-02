import { spawn, execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs';
import { preparaPagina } from '/home/user/posteit-code-connect/tools/gate/eager.mjs';
const ROOT = '/home/user/posteit-code-connect', KIT = join(ROOT, 'kit_posteit_current');
const PORTA = 8921, slug = '__cr6.html';
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), '/pages/posteit-area/cerca/cerca-risultati.shtml', slug], { cwd: ROOT });
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' });
await new Promise(r => setTimeout(r, 900));
const { chromium } = await import('playwright-core');
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] });
for (const w of [414, 768, 1024, 1200]) {
  const pg = await b.newPage({ viewport: { width: w, height: 1000 }, deviceScaleFactor: 1 });
  await preparaPagina(pg);
  await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 45000 });
  const r = await pg.evaluate(() => [...document.querySelectorAll('.panel-cards-detailed-bg .picture-wrap')].slice(0, 3).map((pw, i) => {
    const img = pw.querySelector('img');
    const q = e => { const b = e.getBoundingClientRect(); return { x: +b.left.toFixed(1), y: +b.top.toFixed(1), w: +b.width.toFixed(1), h: +b.height.toFixed(1) }; };
    const cs = getComputedStyle(img);
    return { i, wrap: q(pw), img: q(img), nat: [img.naturalWidth, img.naturalHeight], src: img.currentSrc.split('/').pop(),
      fit: cs.objectFit, pos: cs.objectPosition, wrapOv: getComputedStyle(pw).overflow };
  }));
  console.log('== ' + w); for (const x of r) console.log('   ' + JSON.stringify(x));
  await pg.close();
}
await b.close(); srv.kill();
