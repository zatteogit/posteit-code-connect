import { chromium } from 'playwright-core';
const PAGES = ['scheda-default','approfondimento','documentale','glossario'];
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1194/chrome-linux/chrome' });
const out = {};
for (const p of PAGES) {
  const ctx = await b.newContext({ viewport: { width: 1200, height: 1000 }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  await page.goto(`http://localhost:8077/__render_${p}.html`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1200);
  out[p] = await page.evaluate(() => {
    const R = n => { const r = n.getBoundingClientRect(); return {x:+r.x.toFixed(2),y:+r.y.toFixed(2),w:+r.width.toFixed(2),h:+r.height.toFixed(2)}; };
    const main = document.querySelector('main');
    const blocks = [...main.children].map(el => {
      const cs = getComputedStyle(el);
      const wraps = [...el.querySelectorAll(':scope > .content-wrap')].map(w => {
        const wcs = getComputedStyle(w);
        const cont = w.querySelector(':scope > .container');
        const rows = cont ? [...cont.querySelectorAll(':scope > .row')].map(r=>({cls:r.className, box:R(r), cols:[...r.children].map(c=>({cls:c.className, box:R(c)}))})) : [];
        return {cls:w.className, box:R(w), bg:wcs.backgroundColor, padY:[wcs.paddingTop,wcs.paddingBottom], cont: cont?{box:R(cont), pad:[getComputedStyle(cont).paddingLeft,getComputedStyle(cont).paddingRight]}:null, rows};
      });
      return {cls:el.className, id:el.id, box:R(el), mb:cs.marginBottom, pb:cs.paddingBottom, bg:cs.backgroundColor, wraps};
    });
    const header = document.querySelector('header'), footer = document.querySelector('footer');
    return {mainBox:R(main), headerBox:R(header), footerBox:R(footer), docH: document.documentElement.scrollHeight, blocks};
  });
  await page.screenshot({ path: `/home/user/posteit-code-connect/scratchpad/kit-${p}-1200.png`, fullPage: true });
  await ctx.close();
}
await b.close();
console.log(JSON.stringify(out, null, 1));
