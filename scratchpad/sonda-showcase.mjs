// Sonda per le pagine dello showcase: struttura di <main> a 1200 con misure dal DOM.
// uso: node scratchpad/sonda-showcase.mjs home banner menu gamma brand
import { chromium } from 'playwright-core';
import fs from 'fs';

const EXE = '/opt/pw-browsers/chromium-1194/chrome-linux/chrome';
const pagine = process.argv.slice(2);
const W = Number(process.env.W || 1200);

const browser = await chromium.launch({ executablePath: EXE });
const ctx = await browser.newContext({ viewport: { width: W, height: 1000 }, deviceScaleFactor: 1 });
const page = await ctx.newPage();
const out = {};
let falliti = 0;

for (const nome of pagine) {
  try {
    await page.goto(`http://localhost:8077/__render_${nome}.html`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(600);
    await page.evaluate(() => { document.querySelectorAll('*').forEach(n => { n.scrollLeft = 0; n.scrollTop = 0; }); window.scrollTo(0, 0); });
    const dati = await page.evaluate(() => {
      const cs = (e) => getComputedStyle(e);
      const box = (e) => { const r = e.getBoundingClientRect(); return [Math.round(r.width * 100) / 100, Math.round(r.height * 100) / 100]; };
      const txt = (e) => (e.textContent || '').replace(/\s+/g, ' ').trim();
      const main = document.querySelector('main#accessibility-anchor');
      const blocchi = [...main.children].filter(e => e.classList.contains('content')).map(c => {
        const st = cs(c);
        const wraps = [...c.querySelectorAll(':scope > .content-wrap')].map(w => {
          const ws = cs(w);
          const cont = w.querySelector(':scope > .container, :scope > .container-fluid');
          const righe = cont ? [...cont.querySelectorAll(':scope > .row')].map(r => ({
            cls: r.className,
            box: box(r),
            celle: [...r.children].map(cel => ({ cls: cel.className, box: box(cel), figli: [...cel.children].map(f => ({ tag: f.tagName, cls: f.className, box: box(f) })) }))
          })) : [];
          return {
            cls: w.className,
            box: box(w),
            bg: ws.backgroundColor, bgImg: ws.backgroundImage.slice(0, 90),
            padY: [ws.paddingTop, ws.paddingBottom],
            container: cont ? { cls: cont.className, box: box(cont), pad: [cs(cont).paddingLeft, cs(cont).paddingRight] } : null,
            righe
          };
        });
        return {
          id: c.id || null, cls: c.className, box: box(c),
          mb: st.marginBottom, pb: st.paddingBottom, bg: st.backgroundColor,
          wraps
        };
      });
      // testi visibili significativi
      const testi = [...main.querySelectorAll('h1,h2,h3,h4,p,a.btn,button.btn,span.abstract-subtitle,.card-title,.news-title')]
        .filter(e => e.offsetParent !== null || e.tagName === 'H1')
        .map(e => ({ tag: e.tagName, cls: e.className.slice(0, 60), t: txt(e).slice(0, 120), fs: cs(e).fontSize, lh: cs(e).lineHeight, fw: cs(e).fontWeight, col: cs(e).color }));
      return { blocchi, testi };
    });
    out[nome] = dati;
  } catch (e) { falliti++; out[nome] = { errore: String(e) }; }
}
await browser.close();
fs.writeFileSync(process.env.OUT || `scratchpad/showcase-${W}.json`, JSON.stringify(out, null, 1));
console.log('pagine', pagine.length, 'falliti', falliti);
