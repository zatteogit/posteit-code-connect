// Il fondo dei controlli: bianco o trasparente? Misurato dal RESO, non dal CSS.
// core.css:4934 dichiara `.form-control { background-color: #fff }`, ma una
// regola successiva o un antenato possono sovrascriverla: la regola dell'ancora
// dice che il CSS dichiara cio' che e' POSSIBILE, non cio' che il kit RENDE.
import { chromium } from 'playwright-core';
import { execFileSync } from 'node:child_process';
import { createServer } from 'node:http';
import { readFileSync, existsSync, unlinkSync } from 'node:fs';
import { extname, join } from 'node:path';
import { trovaChromium } from '../../tools/gate/chromium.mjs';
import { preparaPagina, attendiImmagini } from '../../tools/gate/eager.mjs';

const ROOT = new URL('../../', import.meta.url).pathname;
const KIT = join(ROOT, 'kit_posteit_current');
const PAGINE = ['/pages/posteit-area/form-generic/form-01.shtml', '/pages/posteit-area/form-generic/vol-01.shtml', '/pages/posteit-area/iniziative/posteid/posteid.shtml'];
const temporanei = [];

const mime = { '.html': 'text/html', '.shtml': 'text/html', '.css': 'text/css', '.js': 'text/javascript',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.ttf': 'font/ttf' };
const srv = createServer((q, r) => {
  const f = join(KIT, decodeURIComponent(q.url.split('?')[0]));
  if (!existsSync(f)) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'Content-Type': mime[extname(f)] || 'application/octet-stream' });
  r.end(readFileSync(f));
});
await new Promise(r => srv.listen(0, r));
const PORTA = srv.address().port;

const br = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] });
const out = {};
try {
  for (const rel of PAGINE) {
    const dest = join(KIT, '__fondo_' + rel.split('/').pop().replace('.shtml', '.html'));
    execFileSync('python3', [join(ROOT, 'tools/ssi_inline.py'), rel, dest], { cwd: ROOT });
    temporanei.push(dest);
    const ctx = await br.newContext({ viewport: { width: 1334, height: 1000 }, deviceScaleFactor: 1 });
    const pg = await ctx.newPage();
    await preparaPagina(pg);
    await pg.goto(`http://localhost:${PORTA}/${dest.slice(KIT.length + 1)}`, { waitUntil: 'load' });
    await attendiImmagini(pg);
    out[rel] = await pg.evaluate(() => {
      const res = [];
      for (const sel of ['input.form-control', 'select.form-control', 'textarea.form-control',
                         '.form-control[disabled]', '.form-control[readonly]', '.form-searchbar .form-control']) {
        const els = [...document.querySelectorAll(sel)].filter(e => e.getBoundingClientRect().width > 0);
        if (!els.length) continue;
        const firme = new Map();
        for (const e of els) {
          const s = getComputedStyle(e);
          const k = `${s.backgroundColor} | bordo ${s.borderBottomWidth} ${s.borderBottomColor}`;
          firme.set(k, (firme.get(k) || 0) + 1);
        }
        res.push({ sel, n: els.length, firme: [...firme].map(([k, v]) => `${v}x ${k}`) });
      }
      return res;
    });
    await ctx.close();
  }
} finally {
  await br.close(); srv.close();
  for (const t of temporanei) try { unlinkSync(t); } catch {}
}
console.log(JSON.stringify(out, null, 1));
