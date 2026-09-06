// Misura .panel-cards-default-icon su serv-online-pagamenti: heading, link, icona.
import { chromium as _c } from 'playwright-core';
import { execSync } from 'node:child_process';
import { createServer } from 'node:http';
import { readFileSync, existsSync, unlinkSync } from 'node:fs';
import { extname, join } from 'node:path';
import { trovaChromium } from '../../tools/gate/chromium.mjs';
import { preparaPagina, attendiImmagini } from '../../tools/gate/eager.mjs';

const ROOT = 'kit_posteit_current';
const OUT = '__sonda_card_icon.html';
execSync(`python3 tools/ssi_inline.py /pages/posteit-area/serv-online/serv-online-pagamenti.shtml ${OUT}`, { stdio: 'inherit' });

const MIME = { '.html':'text/html', '.css':'text/css', '.js':'application/javascript', '.svg':'image/svg+xml',
  '.png':'image/png', '.jpg':'image/jpeg', '.jpeg':'image/jpeg', '.gif':'image/gif', '.woff':'font/woff',
  '.woff2':'font/woff2', '.ttf':'font/ttf', '.json':'application/json' };
const srv = createServer((req, res) => {
  const p = join(ROOT, decodeURIComponent(req.url.split('?')[0]));
  if (!existsSync(p) || p.endsWith('/')) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': MIME[extname(p)] || 'application/octet-stream' });
  res.end(readFileSync(p));
});
await new Promise(r => srv.listen(0, r));
const port = srv.address().port;

const browser = await _c.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] });
const out = {};
for (const w of [414, 768, 1024, 1334]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: 1000 }, deviceScaleFactor: 1 });
  const pg = await ctx.newPage();
  await preparaPagina(pg);
  await pg.goto(`http://127.0.0.1:${port}/${OUT}`, { waitUntil: 'load' });
  await attendiImmagini(pg);
  out[w] = await pg.evaluate(() => {
    const c = document.querySelector('.panel-cards-default-icon');
    if (!c) return null;
    const box = e => { const b = e.getBoundingClientRect(); return { w: +b.width.toFixed(2), h: +b.height.toFixed(2), x: +b.x.toFixed(2), y: +b.y.toFixed(2) }; };
    const wrap = c.querySelector('.cards-wrap');
    const h3 = c.querySelector('.cards-text-heading');
    const a = h3.querySelector('a');
    const ic = a.querySelector('.icon');
    const p = c.querySelector('.panel-body p');
    const cs = getComputedStyle(wrap);
    const csA = getComputedStyle(a);
    const csH = getComputedStyle(h3);
    return {
      card: box(c), wrap: box(wrap), h3: box(h3), a: box(a), icona: box(ic), p: box(p),
      testoA: a.textContent.replace(/\s+/g, ' ').trim(),
      wrapPad: [cs.paddingTop, cs.paddingRight, cs.paddingBottom, cs.paddingLeft].join('/'),
      wrapBg: cs.backgroundSize + ' @ ' + cs.backgroundPosition,
      h3Font: csH.fontSize + '/' + csH.lineHeight + ' ' + csH.fontWeight,
      h3Margin: [csH.marginTop, csH.marginBottom].join('/'),
      aDisplay: csA.display, iconaDisplay: getComputedStyle(ic).display,
      righeA: a.getClientRects().length,
    };
  });
  await ctx.close();
}
await browser.close(); srv.close();
try { unlinkSync(join(ROOT, OUT)); } catch {}
console.log(JSON.stringify(out, null, 1));
