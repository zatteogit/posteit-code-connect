import { spawn, execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs';
import { preparaPagina } from '/home/user/posteit-code-connect/tools/gate/eager.mjs';
const ROOT = '/home/user/posteit-code-connect', KIT = join(ROOT, 'kit_posteit_current');
const PORTA = 8927, slug = '__cr9.html';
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
    const img = document.querySelector('img[alt="Partecipa al sondaggio"]');
    const q = e => { const b = e.getBoundingClientRect(); const s = getComputedStyle(e);
      return { cls: String(e.className).slice(0, 34), x: +b.left.toFixed(1), w: +b.width.toFixed(1), h: +b.height.toFixed(1), pad: s.padding, m: s.margin }; };
    const col = img.closest('.col-xs-12'), riga = col.parentElement, wrap = riga.closest('.main-pills-wrap'),
      pill = wrap.closest('.main-pills'), cont = pill.parentElement;
    const testo = riga.children[1];
    return { img: q(img), col: q(col), testo: q(testo), riga: q(riga), wrap: q(wrap), pill: q(pill), cont: q(cont) };
  });
  console.log(w + ' ' + JSON.stringify(r));
  await pg.close();
}
await b.close(); srv.kill();
