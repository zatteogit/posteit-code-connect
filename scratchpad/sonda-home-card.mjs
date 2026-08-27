import { spawn, execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs';
import { preparaPagina } from '/home/user/posteit-code-connect/tools/gate/eager.mjs';
const ROOT = '/home/user/posteit-code-connect', KIT = join(ROOT, 'kit_posteit_current');
const PORTA = 8965, slug = '__homecard.html';
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), '/pages/posteit/home.shtml', slug], { cwd: ROOT });
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' });
await new Promise(r => setTimeout(r, 900));
const { chromium } = await import('playwright-core');
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] });
for (const w of [414, 768, 1024, 1334]) {
  const pg = await b.newPage({ viewport: { width: w, height: 1000 }, deviceScaleFactor: 1 });
  await preparaPagina(pg);
  await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 60000 });
  const r = await pg.evaluate(() => {
    const grp = document.querySelector('.equalize-group-2');
    if (!grp) return null;
    const c = grp.querySelector('.panel-cards-picture');
    if (!c) return null;
    const g = (e) => { if (!e) return null; const s = getComputedStyle(e), r = e.getBoundingClientRect();
      return {h:+r.height.toFixed(2), w:+r.width.toFixed(2), fs:s.fontSize, lh:s.lineHeight,
              mh: s.maxHeight, wc: s.webkitLineClamp, of: s.overflow}; };
    const p = c.querySelector('.cards-content p');
    // conta le righe rese con un Range
    let righe = null;
    if (p) { const rg = document.createRange(); rg.selectNodeContents(p);
      const rects = [...rg.getClientRects()].map(r => +r.top.toFixed(1));
      righe = new Set(rects).size; }
    const t = c.querySelector('.panel-heading h3, .panel-heading .h3, .panel-heading');
    return {card: g(c), head: g(c.querySelector('.panel-heading')),
      body: g(c.querySelector('.panel-body')), content: g(c.querySelector('.cards-content')),
      p: g(p), pcls: p ? p.className : null, righe, testo: p ? p.textContent.trim().slice(0,60) : null,
      foot: g(c.querySelector('.panel-footer'))};
  });
  console.log(w + ' ' + JSON.stringify(r));
  await pg.close();
}
await b.close(); srv.kill();
