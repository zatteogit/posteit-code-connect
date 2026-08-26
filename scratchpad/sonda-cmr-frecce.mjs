import { spawn, execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs';
import { preparaPagina } from '/home/user/posteit-code-connect/tools/gate/eager.mjs';
const ROOT = '/home/user/posteit-code-connect', KIT = join(ROOT, 'kit_posteit_current');
const PORTA = 8945;
const { chromium } = await import('playwright-core');
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' });
await new Promise(r => setTimeout(r, 900));
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] });
for (const [nome, path] of [['cmr', '/pages/posteit-area/cerca/cerca-mappa-risultati.shtml'], ['cm', '/pages/posteit-area/cerca/cerca-mappa.shtml']]) {
  const slug = '__fr_' + nome + '.html';
  execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), path, slug], { cwd: ROOT });
  for (const w of [414, 768, 1200]) {
    const pg = await b.newPage({ viewport: { width: w, height: 1000 }, deviceScaleFactor: 1 });
    await preparaPagina(pg);
    await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 45000 });
    const r = await pg.evaluate(() => {
      const q = s => { const e = document.querySelector(s); if (!e) return null; const b = e.getBoundingClientRect(); const cs = getComputedStyle(e);
        return { x: +b.left.toFixed(1), y: +b.top.toFixed(1), w: +b.width.toFixed(1), h: +b.height.toFixed(1), disp: cs.display, vis: cs.visibility, cls: String(e.className).slice(0, 40) }; };
      return { prev: q('.slick-scroll-filter .slick-prev'), next: q('.slick-scroll-filter .slick-next') };
    });
    console.log(nome + ' ' + w + ' ' + JSON.stringify(r));
    await pg.close();
  }
}
await b.close(); srv.kill();
