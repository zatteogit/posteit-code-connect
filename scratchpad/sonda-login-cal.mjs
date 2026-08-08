import { chromium } from 'playwright-core';
const EXE = '/opt/pw-browsers/chromium-1194/chrome-linux/chrome';
const B = [['xs', 414], ['sm', 768], ['md', 1024], ['lg', 1200]];
const b = await chromium.launch({ executablePath: EXE, args: ['--no-sandbox'] });
const out = {};
for (const [n, w] of B) {
  const ctx = await b.newContext({ viewport: { width: w, height: 900 } });
  const pg = await ctx.newPage();
  await pg.goto('http://localhost:8077/__login.html', { waitUntil: 'networkidle' });
  await pg.waitForTimeout(400);
  out[n] = await pg.evaluate(() => {
    const h = e => e ? +e.getBoundingClientRect().height.toFixed(2) : null;
    const wd = e => e ? +e.getBoundingClientRect().width.toFixed(2) : null;
    const vis = e => e ? getComputedStyle(e).display !== 'none' : null;
    const abs = document.querySelector('#content-abstract');
    const main = document.querySelector('#content-main');
    const rowSpace = main ? main.querySelector('.row.row-space') : null;
    const cols = rowSpace ? [...rowSpace.children].map(c => ({ cls: c.className, w: wd(c), h: h(c), vis: vis(c) })) : null;
    const extra = document.querySelector('.extra-service-content');
    const eqRow = extra ? extra.querySelector('.row.equalize-group') : null;
    const eqCols = eqRow ? [...eqRow.children].map(c => ({ cls: c.className, w: wd(c), h: h(c) })) : null;
    return { abstract: h(abs), main: h(main), rowSpace: h(rowSpace), cols, extra: h(extra), eqCols,
             footer: h(document.querySelector('footer')) };
  });
  await ctx.close();
}
await b.close();
console.log(JSON.stringify(out, null, 1));
