// Misura i blocchi di primo livello di <main> su cerca-risultati-luoghi, per confronto
// col frame Figma lg (1200). Protocollo del progetto: SSI risolto, eager, niente scroll.
import { chromium } from 'playwright-core';
import { execFileSync } from 'child_process';
import fs from 'fs';
import http from 'http';
import path from 'path';

const KIT = 'kit_posteit_current';
const SRC = '/pages/posteit-area/cerca/cerca-risultati-luoghi.shtml';
const OUT = '__crl.html';
const OUTFS = path.join(KIT, OUT);
const LARGHEZZE = [1200, 1024, 768, 414];

execFileSync('python3', ['tools/ssi_inline.py', SRC, OUT]);
const { preparaPagina } = await import('../tools/gate/eager.mjs').catch(() => ({}));

const server = http.createServer((req, res) => {
  const p = path.join(KIT, decodeURIComponent(req.url.split('?')[0]));
  fs.readFile(p, (e, d) => {
    if (e) { res.statusCode = 404; return res.end(); }
    const ext = path.extname(p);
    res.setHeader('Content-Type', { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript',
      '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml' }[ext] || 'application/octet-stream');
    res.end(d);
  });
});
await new Promise(r => server.listen(0, r));
const porta = server.address().port;

const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const risultati = {};
try {
  for (const w of LARGHEZZE) {
    const ctx = await browser.newContext({ viewport: { width: w, height: 1000 }, deviceScaleFactor: 1 });
    const pg = await ctx.newPage();
    if (preparaPagina) await preparaPagina(pg);
    await pg.goto(`http://localhost:${porta}/__crl.html`, { waitUntil: 'networkidle' });
    await pg.waitForTimeout(1200);
    risultati[w] = await pg.evaluate(() => {
      const main = document.querySelector('main');
      const doc = Math.max(...[...document.body.children].map(e => e.getBoundingClientRect().bottom + window.scrollY));
      const b = [...main.children].map(e => {
        const r = e.getBoundingClientRect();
        const cs = getComputedStyle(e);
        return { cls: e.className, h: +r.height.toFixed(2), y: +(r.y + window.scrollY).toFixed(2),
                 mt: cs.marginTop, mb: cs.marginBottom };
      });
      const mr = main.getBoundingClientRect();
      return { doc: +doc.toFixed(2), mainH: +mr.height.toFixed(2), mainY: +(mr.y + window.scrollY).toFixed(2), blocchi: b };
    });
    await ctx.close();
  }
} finally {
  await browser.close();
  server.close();
  try { fs.unlinkSync(OUTFS); } catch {}
}
console.log(JSON.stringify(risultati, null, 1));
