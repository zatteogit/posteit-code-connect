import { chromium } from 'playwright-core';
const pages = process.argv.slice(2);
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1194/chrome-linux/chrome' });
for (const name of pages) {
  const ctx = await b.newContext({ viewport: { width: 1200, height: 1200 } });
  const p = await ctx.newPage();
  await p.goto(`http://localhost:8077/__render_${name}.html`, { waitUntil: 'networkidle' });
  await p.evaluate(() => { document.querySelectorAll('*').forEach(n => { n.scrollLeft = 0; n.scrollTop = 0; }); window.scrollTo(0,0); });
  await p.waitForTimeout(800);
  await p.screenshot({ path: `scratchpad/kit-${name}-1200.png`, fullPage: true });
  const h = await p.evaluate(() => document.documentElement.scrollHeight);
  console.log(name, 'h=', h);
  await ctx.close();
}
await b.close();
