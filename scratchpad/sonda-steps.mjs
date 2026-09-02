// Il tratto dell'ultima voce di `.steps`: bianco o trasparente? Il CSS dice bianco
// (core.css:11974) — questa sonda dice CHE COSA C'E' SOTTO, che e' la domanda vera.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { execFileSync, spawn } from 'node:child_process';
import { preparaPagina } from '../tools/gate/eager.mjs';
import { trovaChromium } from '../tools/gate/chromium.mjs';
const ROOT = '/home/user/posteit-code-connect';
const riga = readFileSync(join(ROOT, 'scratchpad', 'pagine.tsv'), 'utf8').trim().split('\n')
  .map(r => r.split('\t')).find(([n]) => n === 'cerca-spedizioni');
const slug = '__sonda_steps.html';
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), riga[1], slug], { cwd: ROOT });
const { chromium } = await import('playwright-core');
const srv = spawn('python3', ['-m', 'http.server', '8192'], { cwd: join(ROOT, 'kit_posteit_current'), stdio: 'ignore' });
await new Promise(r => setTimeout(r, 800));
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] });
const pg = await b.newPage({ viewport: { width: 1334, height: 1000 }, deviceScaleFactor: 1 });
await preparaPagina(pg);
await pg.goto('http://localhost:8192/' + slug, { waitUntil: 'networkidle', timeout: 45000 });
// la .steps sta dentro un accordion chiuso: senza aprirlo rende 0 e nessun pixel
await pg.evaluate(() => {
  document.querySelectorAll('.collapse').forEach(e => { e.classList.add('in'); e.style.height = 'auto'; });
  document.querySelectorAll('[style*="display: none"]').forEach(e => { if (e.querySelector('.steps')) e.style.display = ''; });
});
await pg.waitForTimeout(300);
const out = await pg.evaluate(() => {
  const ul = document.querySelector('.steps');
  if (!ul) return { errore: 'nessuna .steps' };
  const cs = getComputedStyle(ul, '::before');
  const ub = ul.getBoundingClientRect();
  const r = { ul: { x: +ub.x.toFixed(1), y: +ub.y.toFixed(1), h: +ub.height.toFixed(1),
      before: { bg: cs.backgroundColor, w: cs.width, h: cs.height, left: cs.left, disp: cs.display } }, voci: [] };
  for (const [i, l] of [...ul.children].entries()) {
    const b = getComputedStyle(l, '::before'), lb = l.getBoundingClientRect();
    const num = l.querySelector('.step-number'); const nc = num ? getComputedStyle(num) : null;
    r.voci.push({ i, cls: l.className || '(nessuna)', y: +lb.y.toFixed(1), h: +lb.height.toFixed(1),
      before: { bg: b.backgroundColor, w: b.width, h: b.height, left: b.left },
      numero: nc ? { bg: nc.backgroundColor, bordo: nc.borderTopColor, z: nc.zIndex,
        box: num.getBoundingClientRect().width + 'x' + num.getBoundingClientRect().height } : null });
  }
  return r;
});
// campionamento pixel della colonna del tratto, lungo tutta la lista
if (!out.errore && out.ul.h > 0) {
  const ul = await pg.$('.steps');
  const box = await ul.boundingBox();
  await pg.screenshot({ path: '/tmp/steps.png', clip: { x: Math.floor(box.x), y: Math.floor(box.y),
    width: Math.ceil(box.width), height: Math.ceil(box.height) } });
  out.png = '/tmp/steps.png  (origine ' + Math.floor(box.x) + ',' + Math.floor(box.y) + ')';
}
console.log(JSON.stringify(out, null, 1));
await b.close(); srv.kill();
