import { spawn, execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs';
import { preparaPagina } from '/home/user/posteit-code-connect/tools/gate/eager.mjs';
const ROOT = '/home/user/posteit-code-connect', KIT = join(ROOT, 'kit_posteit_current');
const PORTA = 8931, slug = '__cr11.html';
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), '/pages/posteit-area/cerca/cerca-risultati.shtml', slug], { cwd: ROOT });
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' });
await new Promise(r => setTimeout(r, 900));
const { chromium } = await import('playwright-core');
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] });
for (const w of [768, 1200]) {
  const pg = await b.newPage({ viewport: { width: w, height: 1000 }, deviceScaleFactor: 1 });
  await preparaPagina(pg);
  await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 45000 });
  const r = await pg.evaluate(() => [...document.querySelectorAll('.advantage-detail-spec')].map((s, i) => {
    const colP = s.closest('[class*="col-"]'), riga = colP.parentElement;
    const bc = riga.querySelector('.btn-container');
    const q = e => e ? { x: +e.getBoundingClientRect().left.toFixed(1), y: +e.getBoundingClientRect().top.toFixed(1), w: +e.getBoundingClientRect().width.toFixed(1) } : null;
    return { i, spec: q(s), colP: q(colP), riga: q(riga), btn: q(bc), cls: colP.className.slice(0, 60) };
  }));
  console.log('== ' + w); for (const x of r) console.log('   ' + JSON.stringify(x));
  await pg.close();
}
await b.close(); srv.kill();
