import { chromium } from 'playwright-core';
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1194/chrome-linux/chrome' });
for (const w of [375, 768, 992, 1200]) {
  const ctx = await b.newContext({ viewport: { width: w, height: 900 } });
  const p = await ctx.newPage();
  await p.goto('http://localhost:8077/__render_assistenza-chiamaci.html', { waitUntil: 'networkidle' });
  await p.waitForTimeout(300);
  const r = await p.evaluate(() => { const e = document.querySelector('#content-abstract'); const c = getComputedStyle(e);
    return { h: e.getBoundingClientRect().height, minH: c.minHeight, pad: c.padding }; });
  console.log(w, JSON.stringify(r));
  await ctx.close();
}
await b.close();
