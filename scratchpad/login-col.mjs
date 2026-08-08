import { chromium } from 'playwright-core';
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1194/chrome-linux/chrome' });
for (const w of [375, 768, 992, 1200]) {
  const ctx = await b.newContext({ viewport: { width: w, height: 900 } });
  const p = await ctx.newPage();
  await p.goto('http://localhost:8077/__render_login.html', { waitUntil: 'networkidle' });
  await p.waitForTimeout(300);
  const r = await p.evaluate(() => {
    const wrap = document.querySelectorAll('.main-pills-wrap')[0];
    const pill = document.querySelectorAll('.main-pills')[0];
    const col = wrap.querySelector('.col-sm-12.col-md-10, [class*="col-lg-8"]');
    const fs = wrap.querySelector('fieldset');
    const inp = wrap.querySelector('.form-control');
    const cs = getComputedStyle(wrap);
    const bx = e => e ? { w: +e.getBoundingClientRect().width.toFixed(2), x: +e.getBoundingClientRect().x.toFixed(2) } : null;
    return { pill: bx(pill), wrap: bx(wrap), pad: cs.padding, col: bx(col), colCls: col && col.className, fs: bx(fs), inp: bx(inp) };
  });
  console.log(w, JSON.stringify(r));
  await ctx.close();
}
await b.close();
