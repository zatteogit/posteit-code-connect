// Sonda profonda su un sottoalbero del kit renderizzato: per ogni elemento
// riporta rect + gli stili calcolati che contano, a piu breakpoint.
// E' lo strumento con cui sono stati misurati gli header degli ambiti non
// coperti (31/07, v. HEADER-AMBITI.md): navbar app/landing e barra carrello.
//
// Prerequisiti: server del kit su :8077 con le pagine inlinate
// (tools/ssi_inline.py), `npm i playwright-core` in una dir di lavoro FUORI
// dal repo, Chromium in /opt/pw-browsers/chromium-*/chrome-linux/chrome.
// Adattare TARGETS ai selettori e alle pagine che servono; per gli stati
// nascosti (barra carrello, fedbar) togliere la classe `hide` nel browser
// prima di misurare — lo stato esiste, il markup e il CSS sono quelli del kit.
const { chromium } = require('playwright-core');
const fs = require('fs');
const OUT = __dirname + '/out';
const exec = '/opt/pw-browsers/chromium-1194/chrome-linux/chrome';

const PROPS = ['display','position','width','height','min-width','max-width',
  'padding-top','padding-right','padding-bottom','padding-left',
  'margin-top','margin-right','margin-bottom','margin-left','gap',
  'background-color','color','fill','border-radius','border','border-bottom',
  'font-size','font-weight','line-height','font-family','letter-spacing','text-transform',
  'align-items','justify-content','flex-direction','flex-wrap','visibility','opacity','box-shadow','overflow','white-space','text-align'];

async function deep(page, rootSel) {
  return page.evaluate(([rootSel, PROPS]) => {
    const root = document.querySelector(rootSel);
    if (!root) return null;
    const out = [];
    const rec = (el, depth, path) => {
      const r = el.getBoundingClientRect();
      const cs = getComputedStyle(el);
      const st = {};
      for (const p of PROPS) {
        const v = cs.getPropertyValue(p);
        if (v && !['none','normal','auto','0px','rgba(0, 0, 0, 0)','visible','static','0px none rgb(26, 28, 30)'].includes(v)) st[p] = v;
      }
      let use;
      if (el.tagName.toLowerCase() === 'svg') {
        const u = el.querySelector('use');
        use = u ? (u.getAttribute('xlink:href') || u.getAttribute('href')) : null;
      }
      const cls = el.getAttribute('class');
      out.push({ d: depth, path, tag: el.tagName.toLowerCase(), id: el.id || undefined, cls: cls || undefined,
        rect: { x: +r.x.toFixed(1), y: +r.y.toFixed(1), w: +r.width.toFixed(1), h: +r.height.toFixed(1) },
        text: (el.children.length === 0 && el.textContent.trim()) ? el.textContent.trim().slice(0, 60) : undefined,
        use: use || undefined, st });
      [...el.children].forEach((c, i) => rec(c, depth + 1, path + '/' + i));
    };
    rec(root, 0, '');
    return out;
  }, [rootSel, PROPS]);
}

const TARGETS = [
  { key: 'app',     file: '__render_form01.html', sels: { nav: '#nav-def-app' } },
  { key: 'landing', file: '__render_landing.html', sels: { nav: '#content-navbar nav' } },
  { key: 'vol',     file: '__render_vol01.html',   sels: { nav: '#content-navbar nav', cart: '.content-cart-wrap' } },
  { key: 'home',    file: '__render_home.html',    sels: { nav: '#content-navbar nav' } },
];

(async () => {
  const browser = await chromium.launch({ executablePath: exec, args: ['--no-sandbox'] });
  const res = {};
  for (const width of [375, 768, 992, 1200]) {
    const ctx = await browser.newContext({ viewport: { width, height: 1000 } });
    const page = await ctx.newPage();
    const W = res[width] = {};
    for (const t of TARGETS) {
      await page.goto(`http://localhost:8077/${t.file}`, { waitUntil: 'networkidle' }).catch(() => {});
      await page.waitForTimeout(400);
      W[t.key] = {};
      for (const [name, sel] of Object.entries(t.sels)) W[t.key][name] = await deep(page, sel);
      // cart: apri l'accordion e rimisura
      if (t.key === 'vol') {
        W[t.key].cartOpenState = await page.evaluate(() => {
          const a = document.querySelector('.cartbar-cart .accordion-toggle');
          const c = document.querySelector('#collapse01');
          return { toggleCls: a && a.className, ariaExpanded: a && a.getAttribute('aria-expanded'),
                   collapseCls: c && c.className, collapseH: c && c.getBoundingClientRect().height,
                   collapseDisplay: c && getComputedStyle(c).display };
        });
        await page.evaluate(() => { const a = document.querySelector('.cartbar-cart .accordion-toggle'); if (a) a.click(); });
        await page.waitForTimeout(800);
        W[t.key].cartOpened = await deep(page, '.content-cart-wrap');
      }
    }
    await ctx.close();
  }
  fs.writeFileSync(`${OUT}/nav_deep.json`, JSON.stringify(res, null, 1));
  console.log('done');
  await browser.close();
})();
