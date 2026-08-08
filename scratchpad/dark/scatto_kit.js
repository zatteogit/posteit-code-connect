const { chromium } = require('playwright-core');
(async () => {
  const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--no-sandbox'] });
  const ctx = await b.newContext({ viewport: { width: 1200, height: 1400 }, deviceScaleFactor: 1 });
  const p = await ctx.newPage();
  await p.goto('http://localhost:8077/__d53.html', { waitUntil: 'networkidle' });
  await p.waitForTimeout(800);
  const el = await p.$('.main-pills.mode-dark');
  await el.screenshot({ path: 'scratchpad/dark/kit-dark.png' });
  console.log('ok');
  await b.close();
})();
