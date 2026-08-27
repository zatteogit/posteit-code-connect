import { spawn, execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs';
import { preparaPagina } from '/home/user/posteit-code-connect/tools/gate/eager.mjs';
const ROOT = '/home/user/posteit-code-connect', KIT = join(ROOT, 'kit_posteit_current');
const PORTA = 8959, slug = '__docsearch.html';
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), '/pages/posteit/documentale.shtml', slug], { cwd: ROOT });
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' });
await new Promise(r => setTimeout(r, 900));
const { chromium } = await import('playwright-core');
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] });
for (const w of [414, 768, 1024, 1334]) {
  const pg = await b.newPage({ viewport: { width: w, height: 1000 }, deviceScaleFactor: 1 });
  await preparaPagina(pg);
  await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 45000 });
  const r = await pg.evaluate(() => {
    const g = (e) => { if (!e) return null; const s = getComputedStyle(e), r = e.getBoundingClientRect();
      return { x: +r.x.toFixed(2), w: +r.width.toFixed(2), h: +r.height.toFixed(2),
        pad: [s.paddingTop,s.paddingRight,s.paddingBottom,s.paddingLeft].join('/'),
        ta: s.textAlign, fs: s.fontSize, lh: s.lineHeight, br: s.borderRadius, bw: s.borderTopWidth, bc: s.borderTopColor, bg: s.backgroundColor }; };
    const fs = document.querySelector('fieldset');
    return { push: g(fs.querySelector('.col-xs-10, .col-sm-12')),
      col6: g(fs.querySelector('.col-sm-6')),
      grp: g(fs.querySelector('.form-searchbar')),
      inp: g(fs.querySelector('input.form-control')),
      btn: g(fs.querySelector('button.btn-cta')),
      pills: g(document.querySelector('main > .content:nth-child(2) .main-pills')) };
  });
  console.log(w + ' ' + JSON.stringify(r));
  await pg.close();
}
await b.close(); srv.kill();
