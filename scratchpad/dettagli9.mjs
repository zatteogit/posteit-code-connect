import { chromium } from 'playwright-core';
const jobs = {
  pag: ['h2.content-heading','.row.row-space','.panel-cards-default-icon','.main-pills','.main-pills-basic','.campaign-alfa','.panel-group-accordion','#content-abstract .abstract-advantage','#content-abstract .btn-container'],
  spe: ['h2.content-heading','.panel-cards-default-icon'],
  hubi: ['h2.content-heading','.panel-cards-reactive','.list-inline-basic','.scroll-content-x','.link-lever'],
  hubs: ['.content-hero .content-wrap','.main-pills','.social-bar','.embed-responsive','.box-editable-area'],
  app: ['h2.content-heading','.panel-cards-default-up','.panel-cards-default'],
  land: ['.main-pills-lead','.panel-cards-basic','.campaign-alfa','.panel-cards-picture','.content-multiwrap.mode-dark'],
  pid: ['.panel-cards-default','.panel-tile-spid','.panel-group-pills','.box-messages-small','.box-rack.box-cyan'],
  mico: ['.main-pills','.hero-h-scroll-element','.hero-h-scroll-controls']
};
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1194/chrome-linux/chrome' });
const out = {};
for (const [nick, sels] of Object.entries(jobs)) {
  const ctx = await b.newContext({ viewport: { width: 1334, height: 1000 } });
  const p = await ctx.newPage();
  await p.goto(`http://localhost:8077/__r_${nick}.html`, { waitUntil: 'networkidle' });
  await p.waitForTimeout(500);
  out[nick] = await p.evaluate((sels) => {
    const r = {};
    for (const s of sels) {
      const els = [...document.querySelectorAll(s)];
      r[s] = els.slice(0,3).map(e => { const b = e.getBoundingClientRect(), cs = getComputedStyle(e);
        return { w: Math.round(b.width*10)/10, h: Math.round(b.height*10)/10, x: Math.round(b.x), fs: cs.fontSize, lh: cs.lineHeight, fw: cs.fontWeight,
          m: [cs.marginTop,cs.marginRight,cs.marginBottom,cs.marginLeft].join('/'), p: [cs.paddingTop,cs.paddingRight,cs.paddingBottom,cs.paddingLeft].join('/'),
          bg: cs.backgroundColor, br: cs.borderRadius, n: els.length }; });
    }
    return r;
  }, sels);
  await ctx.close();
}
await b.close();
console.log(JSON.stringify(out, null, 1));
