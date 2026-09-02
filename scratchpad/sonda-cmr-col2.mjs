import { spawn, execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs';
import { preparaPagina } from '/home/user/posteit-code-connect/tools/gate/eager.mjs';
const ROOT = '/home/user/posteit-code-connect', KIT = join(ROOT, 'kit_posteit_current');
const PORTA = 8949, slug = '__cmrc2.html';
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
    const q = e => { const b = e.getBoundingClientRect(); const s = getComputedStyle(e);
      return { x: +b.left.toFixed(1), w: +b.width.toFixed(1), pad: s.padding, m: s.margin }; };
    const col = document.querySelector('main .col-md-10.p-0');
    const riga = document.querySelector('.row-space.mt-6');
    const cella = riga ? riga.querySelector('.col-sm-6') : null;
    const card = riga ? riga.querySelector('.panel-cards') : null;
    return { col: col ? q(col) : null, riga: riga ? q(riga) : null, cella: cella ? q(cella) : null, card: card ? q(card) : null };
  });
  console.log(w + ' ' + JSON.stringify(r));
  await pg.close();
}
await b.close(); srv.kill();
