import { spawn, execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs';
import { preparaPagina } from '/home/user/posteit-code-connect/tools/gate/eager.mjs';
const ROOT = '/home/user/posteit-code-connect', KIT = join(ROOT, 'kit_posteit_current');
const PORTA = 8925, slug = '__cr8.html';
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), '/pages/posteit-area/cerca/cerca-risultati.shtml', slug], { cwd: ROOT });
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' });
await new Promise(r => setTimeout(r, 900));
const { chromium } = await import('playwright-core');
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] });
for (const w of [414, 768, 1024, 1200]) {
  const pg = await b.newPage({ viewport: { width: w, height: 1000 }, deviceScaleFactor: 1 });
  await preparaPagina(pg);
  await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 45000 });
  const r = await pg.evaluate(() => {
    const card = document.querySelector('.panel-cards-default-icon');
    const wrap = card.querySelector('.panel-wrap');
    const q = e => { const b = e.getBoundingClientRect(); return { x: +b.left.toFixed(1), y: +b.top.toFixed(1), w: +b.width.toFixed(1), h: +b.height.toFixed(1) }; };
    const cs = getComputedStyle(wrap);
    const h3 = card.querySelector('h3'), p = card.querySelector('.cards-content p'), a = card.querySelector('.btn');
    return { card: q(card), wrap: q(wrap), pad: cs.padding, bg: cs.backgroundImage.split('/').pop().replace(/["')]/g,''),
      bgPos: cs.backgroundPosition, bgSize: cs.backgroundSize,
      h3: q(h3), p: q(p), btn: q(a), hs: getComputedStyle(h3).fontSize + '/' + getComputedStyle(h3).lineHeight };
  });
  console.log(w + ' ' + JSON.stringify(r));
  await pg.close();
}
await b.close(); srv.kill();
