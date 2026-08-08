import { chromium } from 'playwright-core';
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1194/chrome-linux/chrome' });
const out = {};
for (const [nick, sel, label] of [
  ['app', 'main > .content:nth-of-type(2)', 'app blocco[1] main-pills'],
  ['hubi', 'main > .content:nth-of-type(2)', 'hubi blocco[1] content-main'],
  ['pag', 'main > .content:nth-of-type(2)', 'pag blocco[1] content-main'],
]) {
  out[label] = {};
  for (const W of [414, 768, 1024, 1334]) {
    const ctx = await b.newContext({ viewport: { width: W, height: 1000 } });
    const p = await ctx.newPage();
    await p.goto(`http://localhost:8077/__r_${nick}.html`, { waitUntil: 'networkidle' });
    await p.waitForTimeout(500);
    out[label][W] = await p.evaluate((sel) => {
      const c = document.querySelector(sel);
      if (!c) return 'NIENTE';
      const rows = [...c.querySelectorAll('.row')].slice(0, 3).map(r => ({
        cls: r.className,
        h: Math.round(r.getBoundingClientRect().height),
        cols: [...r.children].map(x => x.className.replace(/\s+/g, ' ').slice(0, 40) + ' w=' + Math.round(x.getBoundingClientRect().width) + ' h=' + Math.round(x.getBoundingClientRect().height)),
      }));
      return { cls: c.className.slice(0, 50), h: Math.round(c.getBoundingClientRect().height), rows };
    }, sel);
    await ctx.close();
  }
}
await b.close();
console.log(JSON.stringify(out, null, 1));
