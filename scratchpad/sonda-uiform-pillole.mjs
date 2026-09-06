// Elenca le .main-pills di `ui-elements-form` con titolo e altezza alle quattro
// bande: e' il censimento che dice quali pillole restano da comporre e quanto
// valgono. ⚠ Ripulisce l'artefatto `__*.html` in un `finally`: uno lasciato in
// giro gonfia ogni conteggio sul markup di chi verra' dopo.
import { execFileSync } from 'node:child_process';
import { spawn } from 'node:child_process';
import { rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';
import { preparaPagina, attendiImmagini } from '../tools/gate/eager.mjs';
import { trovaChromium } from '../tools/gate/chromium.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const KIT = join(ROOT, 'kit_posteit_current');
const slug = '__pillole_uiform.html';
const PORTA = 8731;

execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), '/pages/ui-elements-form.shtml', slug], { cwd: ROOT });
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' });
await new Promise(r => setTimeout(r, 900));
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] });
const out = {};
try {
  for (const W of [414, 768, 1024, 1334]) {
    const pg = await b.newPage({ viewport: { width: W, height: 1000 } });
    await preparaPagina(pg);
    await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'load' });
    await attendiImmagini(pg);
    out[W] = await pg.evaluate(() => [...document.querySelectorAll('main .main-pills')].map(p => {
      const r = p.getBoundingClientRect();
      const t = p.querySelector('h2, h3');
      const cs = getComputedStyle(p);
      return { titolo: t ? t.textContent.trim().slice(0, 40) : '(senza titolo)',
               h: Math.round(r.height * 10000) / 10000,
               mb: parseFloat(cs.marginBottom) };
    }));
    await pg.close();
  }
} finally { await b.close(); srv.kill(); try { rmSync(join(KIT, slug)); } catch {} }
console.log(JSON.stringify(out, null, 1));
