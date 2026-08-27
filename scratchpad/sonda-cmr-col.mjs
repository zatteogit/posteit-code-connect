import { spawn, execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs';
import { preparaPagina } from '/home/user/posteit-code-connect/tools/gate/eager.mjs';
const ROOT = '/home/user/posteit-code-connect', KIT = join(ROOT, 'kit_posteit_current');
const PORTA = 8947, slug = '__cmrc.html';
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), '/pages/posteit-area/cerca/cerca-mappa-risultati.shtml', slug], { cwd: ROOT });
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' });
await new Promise(r => setTimeout(r, 900));
const { chromium } = await import('playwright-core');
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] });
for (const w of [768, 1024, 1200]) {
  const pg = await b.newPage({ viewport: { width: w, height: 1000 }, deviceScaleFactor: 1 });
  await preparaPagina(pg);
  await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 45000 });
  const r = await pg.evaluate(() => {
    const q = e => { const b = e.getBoundingClientRect(); return { x: +b.left.toFixed(1), w: +b.width.toFixed(1) }; };
    const cols = [...document.querySelectorAll('main .col-structure, main .col-md-10')].map(e => ({ cls: String(e.className).slice(0, 46), ...q(e) }));
    const card = document.querySelector('.row-space.mt-6 .panel-cards');
    const chip = document.querySelector('.container-slider-search');
    return { cols, card: card ? q(card) : null, chip: chip ? q(chip) : null,
      cont: q(document.querySelector('main .container')) };
  });
  console.log(w + ' ' + JSON.stringify(r));
  await pg.close();
}
await b.close(); srv.kill();
