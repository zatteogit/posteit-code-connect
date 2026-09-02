import { spawn, execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs';
import { preparaPagina } from '/home/user/posteit-code-connect/tools/gate/eager.mjs';
const ROOT = '/home/user/posteit-code-connect', KIT = join(ROOT, 'kit_posteit_current');
const PORTA = 8951, slug = '__cmrchip.html';
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), '/pages/posteit-area/cerca/cerca-mappa-risultati.shtml', slug], { cwd: ROOT });
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' });
await new Promise(r => setTimeout(r, 900));
const { chromium } = await import('playwright-core');
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] });
for (const w of [414, 768, 1024, 1200]) {
  const pg = await b.newPage({ viewport: { width: w, height: 1000 }, deviceScaleFactor: 1 });
  await preparaPagina(pg);
  await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 45000 });
  const r = await pg.evaluate(() => {
    const out = [];
    for (const l of document.querySelectorAll('label.switch')) {
      const inp = l.querySelector('input'), lev = l.querySelector('.lever');
      const cs = getComputedStyle(lev), af = getComputedStyle(lev, '::after');
      const rl = lev.getBoundingClientRect();
      out.push({ chk: inp.checked, txt: lev.textContent.trim().slice(0, 18),
        w: +rl.width.toFixed(2), h: +rl.height.toFixed(2), x: +rl.x.toFixed(2),
        pad: [cs.paddingTop, cs.paddingRight, cs.paddingBottom, cs.paddingLeft].join('/'),
        fs: cs.fontSize, lh: cs.lineHeight, rad: cs.borderRadius, bg: cs.backgroundColor, col: cs.color, bw: cs.borderTopWidth,
        af: { w: af.width, h: af.height, l: af.left, r: af.right, t: af.top, pos: af.position, bgs: af.backgroundSize, img: (af.backgroundImage.match(/[^/]+\.svg/) || [''])[0] } });
    }
    return out;
  });
  console.log('== ' + w); for (const o of r) console.log('  ' + JSON.stringify(o));
  await pg.close();
}
await b.close(); srv.kill();
