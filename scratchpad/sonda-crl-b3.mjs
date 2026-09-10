import { chromium } from 'playwright-core';
import { execFileSync } from 'child_process';
import fs from 'fs'; import http from 'http'; import path from 'path';
const KIT = 'kit_posteit_current'; const OUT = '__crl.html'; const OUTFS = path.join(KIT, OUT);
execFileSync('python3', ['tools/ssi_inline.py', '/pages/posteit-area/cerca/cerca-risultati-luoghi.shtml', OUT]);
const { preparaPagina } = await import('../tools/gate/eager.mjs').catch(() => ({}));
const server = http.createServer((req, res) => {
  const p = path.join(KIT, decodeURIComponent(req.url.split('?')[0]));
  fs.readFile(p, (e, d) => { if (e) { res.statusCode = 404; return res.end(); }
    const ext = path.extname(p);
    res.setHeader('Content-Type', { '.html':'text/html','.css':'text/css','.js':'text/javascript','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml' }[ext] || 'application/octet-stream');
    res.end(d); });
});
await new Promise(r => server.listen(0, r));
const porta = server.address().port;
const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
try {
  const ctx = await browser.newContext({ viewport: { width: 1200, height: 1000 }, deviceScaleFactor: 1 });
  const pg = await ctx.newPage();
  if (preparaPagina) await preparaPagina(pg);
  await pg.goto(`http://localhost:${porta}/${OUT}`, { waitUntil: 'networkidle' });
  await pg.waitForTimeout(1200);
  const out = await pg.evaluate(() => {
    const main = document.querySelector('main');
    const b3 = [...main.children].filter(e => e.classList.contains('content')).pop();
    function dump(e, d, max) {
      const r = e.getBoundingClientRect(); const cs = getComputedStyle(e);
      const o = { t: e.tagName.toLowerCase(), cls: e.className || '', h: +r.height.toFixed(2),
                  y: +(r.y + window.scrollY).toFixed(2), m: cs.marginTop + '/' + cs.marginBottom,
                  p: cs.paddingTop + '/' + cs.paddingBottom };
      if (d < max) o.f = [...e.children].map(c => dump(c, d + 1, max));
      return o;
    }
    return dump(b3, 0, 8);
  });
  console.log(JSON.stringify(out, null, 1));
} finally { await browser.close(); server.close(); try { fs.unlinkSync(OUTFS); } catch {} }
