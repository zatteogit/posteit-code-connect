// Scomposizione di una schermata in blocchi `main > .content`, lato kit.
// USO: node scratchpad/sonda-blocchi.mjs <percorso-shtml> [larghezze separate da virgola]
import { spawn, execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs';
import { preparaPagina } from '/home/user/posteit-code-connect/tools/gate/eager.mjs';
const ROOT = '/home/user/posteit-code-connect', KIT = join(ROOT, 'kit_posteit_current');
const PATH = process.argv[2];
const LARG = (process.argv[3] || '414,768,1024,1200').split(',').map(Number);
const PORTA = 8907, slug = '__sonda_blocchi.html';
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), PATH, slug], { cwd: ROOT });
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' });
await new Promise(r => setTimeout(r, 900));
const { chromium } = await import('playwright-core');
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] });
const out = [];
for (const w of LARG) {
  const pg = await b.newPage({ viewport: { width: w, height: 1000 }, deviceScaleFactor: 1 });
  await preparaPagina(pg);
  if (process.env.SEL) await pg.addInitScript(`window.__SEL=${JSON.stringify(process.env.SEL)}`);
  if (process.env.DEEP) await pg.addInitScript(`window.__DEEP=${Number(process.env.DEEP)}`);
  await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 45000 });
  const r = await pg.evaluate(() => {
    const main = document.querySelector('main');
    const mb = main.getBoundingClientRect();
    const blocchi = [...main.children].map(c => {
      const b = c.getBoundingClientRect(), s = getComputedStyle(c);
      return { id: c.id || '', cls: String(c.className).slice(0, 40),
        h: +b.height.toFixed(2), y: +b.top.toFixed(2),
        mt: s.marginTop, mb: s.marginBottom, pt: s.paddingTop, pb: s.paddingBottom };
    });
    // fondo vero del documento: bordo inferiore piu' basso fra i figli del body
    let fondo = 0;
    for (const c of document.body.children) { const b = c.getBoundingClientRect();
      if (getComputedStyle(c).position !== 'fixed') fondo = Math.max(fondo, b.bottom); }
    const dett = [];
    const sel = window.__SEL;
    if (sel) { const root = document.querySelector(sel);
      if (root) (function rec(el, d) { for (const c of el.children) { const b = c.getBoundingClientRect(), s = getComputedStyle(c);
        dett.push({ id: c.id || '', cls: String(c.className).slice(0, 44), tag: c.tagName,
          d, h: +b.height.toFixed(2), y: +b.top.toFixed(2), mt: s.marginTop, mb: s.marginBottom,
          pt: s.paddingTop, pb: s.paddingBottom, disp: s.display });
        if (d < (window.__DEEP||3)) rec(c, d + 1); } })(root, 0); }
    return { doc: +fondo.toFixed(2), main: +mb.height.toFixed(2), mainY: +mb.top.toFixed(2), blocchi, dett };
  });
  out.push({ w, ...r });
  await pg.close();
}
await b.close(); srv.kill();
console.log(JSON.stringify(out, null, 1));
