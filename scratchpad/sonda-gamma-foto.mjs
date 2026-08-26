import { spawn, execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs';
import { preparaPagina } from '/home/user/posteit-code-connect/tools/gate/eager.mjs';
const ROOT = '/home/user/posteit-code-connect', KIT = join(ROOT, 'kit_posteit_current');
const PORTA = 8937, slug = '__gm3.html';
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), '/pages/posteit/gamma.shtml', slug], { cwd: ROOT });
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' });
await new Promise(r => setTimeout(r, 900));
const { chromium } = await import('playwright-core');
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] });
for (const w of [414, 768, 1024, 1334]) {
  const pg = await b.newPage({ viewport: { width: w, height: 1000 }, deviceScaleFactor: 1 });
  await preparaPagina(pg);
  await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 45000 });
  const r = await pg.evaluate(() => [...document.querySelectorAll('.panel-cards-detailed .picture-wrap, .panel-cards-detailed-bg .picture-wrap')].map((pw, i) => {
    const img = pw.querySelector('img');
    const q = e => { const b = e.getBoundingClientRect(); return { x: +b.left.toFixed(1), w: +b.width.toFixed(1), h: +b.height.toFixed(1) }; };
    const card = pw.closest('.panel');
    return { i, cls: card.className.replace('panel panel-cards ',''), wrap: q(pw), img: q(img), nat: [img.naturalWidth, img.naturalHeight], src: img.currentSrc.split('/').pop(), left: getComputedStyle(pw.querySelector('picture')).left };
  }));
  console.log('== ' + w); for (const x of r) console.log('   ' + JSON.stringify(x));
  await pg.close();
}
await b.close(); srv.kill();
