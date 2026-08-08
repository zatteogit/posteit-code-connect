import { chromium } from 'playwright-core';
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1194/chrome-linux/chrome' });
const box = el => { const r = el.getBoundingClientRect(); const c = getComputedStyle(el);
  return { w: +r.width.toFixed(1), h: +r.height.toFixed(1), x: +r.x.toFixed(1), y: +(r.y+window.scrollY).toFixed(1),
    fs: c.fontSize, lh: c.lineHeight, fw: c.fontWeight, col: c.color, bg: c.backgroundColor,
    m: [c.marginTop,c.marginRight,c.marginBottom,c.marginLeft].join(' '), p: [c.paddingTop,c.paddingRight,c.paddingBottom,c.paddingLeft].join(' '), br: c.borderRadius }; };
const q = (sel, all=true) => all ? [...document.querySelectorAll(sel)].map(box) : (document.querySelector(sel) ? [box(document.querySelector(sel))] : []);
const out = {};
for (const name of ['assistenza-home','assistenza-chiamaci','assistenza-recupero-credenziali','login']) {
  const ctx = await b.newContext({ viewport: { width: 1200, height: 1000 } });
  const p = await ctx.newPage();
  await p.goto(`http://localhost:8077/__render_${name}.html`, { waitUntil: 'networkidle' });
  await p.waitForTimeout(400);
  out[name] = await p.evaluate(({boxSrc}) => {
    const box = eval('(' + boxSrc + ')');
    const g = sel => [...document.querySelectorAll(sel)].map(box);
    return {
      h2content: g('h2.content-heading'),
      h2plain: g('main .main-pills-wrap h2'),
      mainpills: g('main .main-pills'),
      pillswrap: g('main .main-pills-wrap'),
      rowspace: g('main .row-space'),
      cards: g('main .panel-cards'),
      btnEll: g('main .btn-ellipsis'),
      searchbar: g('main .form-searchbar'),
      media: g('main .media'),
      accordion: g('main .panel-group'),
      listArrow: g('main ul.list-arrow'),
      abstractH1: g('main .abstract-heading h1'),
      subtitle: g('main .abstract-subtitle'),
      breadcrumb: g('main ol.breadcrumb'),
      cols: g('main .content .container > .row > [class*=col-]'),
    };
  }, { boxSrc: box.toString() });
  await ctx.close();
}
await b.close();
console.log(JSON.stringify(out));
