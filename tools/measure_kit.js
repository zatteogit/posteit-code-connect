const { chromium } = require('playwright-core');
const fs = require('fs');
const OUT = __dirname + '/kitmeas';
fs.mkdirSync(OUT, { recursive: true });

const exec = '/opt/pw-browsers/chromium-1194/chrome-linux/chrome';

function pick(cs, props) {
  const o = {};
  for (const p of props) o[p] = cs.getPropertyValue(p);
  return o;
}

async function measure(page, sel, props, pseudo) {
  return page.evaluate(([sel, props, pseudo]) => {
    const el = document.querySelector(sel);
    if (!el) return null;
    const r = el.getBoundingClientRect();
    const cs = getComputedStyle(el, pseudo || null);
    const o = { rect: { x: +r.x.toFixed(1), y: +r.y.toFixed(1), w: +r.width.toFixed(1), h: +r.height.toFixed(1) } };
    for (const p of props) o[p] = cs.getPropertyValue(p);
    return o;
  }, [sel, props, pseudo]);
}

(async () => {
  const browser = await chromium.launch({ executablePath: exec, args: ['--no-sandbox'] });
  const results = {};

  for (const width of [1334, 414]) {
    const ctx = await browser.newContext({ viewport: { width, height: 900 } });
    const page = await ctx.newPage();
    const R = results[width] = {};

    // ---------- MYPOSTE (privata) ----------
    await page.goto('http://localhost:8077/__render_myposte.html', { waitUntil: 'networkidle' }).catch(()=>{});
    await page.waitForTimeout(800);
    const box = ['padding', 'margin', 'background-color', 'border-radius', 'width', 'height', 'gap'];
    const font = ['font-size', 'font-weight', 'line-height', 'color', 'font-family', 'letter-spacing'];
    R.priv = {};
    R.priv.navbar = await measure(page, '#content-navbar', box);
    R.priv.container = await measure(page, '#content-navbar .container', ['padding-left','padding-right','margin-left','margin-right','width']);
    R.priv.wrap = await measure(page, '#content-navbar .content-navbar-wrap', ['padding','margin','height','display','align-items']);
    R.priv.circle = await measure(page, '.circle-progress', [...box]);
    R.priv.circleBefore = await measure(page, '.circle-progress', ['background','padding','width','height','content'], '::before');
    // monogram: find inner span/img
    R.priv.circleInnerHTML = await page.evaluate(() => {
      const el = document.querySelector('.circle-progress');
      return el ? el.outerHTML.slice(0, 600) : null;
    });
    R.priv.monogram = await measure(page, '.circle-progress .icon-placeholder-user, .circle-progress span', [...font, ...box, 'display','align-items','justify-content','text-align']);
    R.priv.username = await measure(page, '.navbar-object-user span.fw-semibold, .navbar-object-user .ellipsis', [...font, 'max-width']);
    R.priv.userObj = await measure(page, '.navbar-object-user', ['padding','margin','gap','display','align-items']);
    R.priv.userHTML = await page.evaluate(() => {
      const el = document.querySelector('.navbar-object-user');
      return el ? el.outerHTML.slice(0, 900) : null;
    });
    R.priv.back = await measure(page, '.navbar-object-goback, .navbar-object-back, a[title*="Vai a"]', [...font, 'padding','margin','gap']);
    R.priv.bell = await measure(page, '.icon-alert, .navbar-object-notification .icon', box);
    R.priv.logo = await measure(page, '#content-navbar .navbar-brand img, #content-navbar img[alt*="oste"], #content-navbar .navbar-object-logo img', ['width','height']);
    await page.screenshot({ path: `${OUT}/priv_${width}.png`, clip: { x: 0, y: 0, width, height: 90 } });

    // ---------- HOME (pubblica) ----------
    await page.goto('http://localhost:8077/__render_home.html', { waitUntil: 'networkidle' }).catch(()=>{});
    await page.waitForTimeout(800);
    R.pub = {};
    R.pub.fedbar = await measure(page, '#content-fedbar', box);
    R.pub.fedbarContainer = await measure(page, '#content-fedbar .container', ['padding-left','padding-right','margin-left','margin-right','width']);
    R.pub.fedbarItem = await measure(page, '#content-fedbar .nav > li > a', [...font, 'padding','margin']);
    R.pub.fedbarActive = await measure(page, '#content-fedbar .nav > li.active > a', [...font, 'padding','border-bottom','box-shadow'], null);
    R.pub.fedbarActiveAfter = await measure(page, '#content-fedbar .nav > li.active > a', ['background','height','width','border-radius','bottom','content'], '::after');
    R.pub.navbar = await measure(page, '#content-navbar', box);
    R.pub.navbarContainer = await measure(page, '#content-navbar .container', ['padding-left','padding-right','margin-left','margin-right','width']);
    R.pub.menuBtn = await measure(page, '.navbar-object-mainmenu', ['padding','margin','gap','display','align-items',...font]);
    R.pub.menuIcon = await measure(page, '.navbar-object-mainmenu .icon', [...box, 'background']);
    R.pub.menuIconRound = await measure(page, '.navbar-object-mainmenu .icon-round', [...box]);
    R.pub.menuHTML = await page.evaluate(() => {
      const el = document.querySelector('.navbar-object-mainmenu');
      return el ? el.outerHTML.slice(0, 700) : null;
    });
    R.pub.menuLabel = await measure(page, '.navbar-object-mainmenu span:not(.icon):not(.sr-only), .navbar-object-mainmenu .hidden-xs', font);
    R.pub.logo = await measure(page, '#content-navbar .navbar-brand img, #content-navbar img', ['width','height']);
    R.pub.search = await measure(page, '.navbar-object-search .icon, .navbar-object-search .icon-round', [...box, 'background']);
    R.pub.searchHTML = await page.evaluate(() => {
      const el = document.querySelector('.navbar-object-search') || document.querySelector('[class*=search]');
      return el ? el.outerHTML.slice(0, 500) : null;
    });
    await page.screenshot({ path: `${OUT}/pub_top_${width}.png`, clip: { x: 0, y: 0, width, height: 130 } });

    // scrolled (sticky-mid): down past 2*header, then up a bit
    await page.evaluate(() => window.scrollTo(0, 1200));
    await page.waitForTimeout(400);
    await page.evaluate(() => window.scrollTo(0, 1100));
    await page.waitForTimeout(500);
    R.pub.stickyClasses = await page.evaluate(() => {
      const w = document.querySelector('.sticky-wrap');
      return w ? w.className : null;
    });
    await page.screenshot({ path: `${OUT}/pub_scrolled_${width}.png`, clip: { x: 0, y: 0, width, height: 80 } });

    // ---------- SCHEDA (extra CTA bar) ----------
    await page.goto('http://localhost:8077/__render_scheda.html', { waitUntil: 'networkidle' }).catch(()=>{});
    await page.waitForTimeout(800);
    R.extra = {};
    R.extra.markupTop = await page.evaluate(() => {
      const w = document.querySelector('.sticky-wrap');
      return w ? w.className : null;
    });
    await page.evaluate(() => window.scrollTo(0, 900));
    await page.waitForTimeout(600);
    R.extra.classesAfterScroll = await page.evaluate(() => {
      const w = document.querySelector('.sticky-wrap');
      return w ? w.className : null;
    });
    R.extra.bar = await measure(page, '#content-header-extra', [...box]);
    R.extra.wrapL = await measure(page, '.header-extra-wrap-left', ['min-height','padding','display','align-items']);
    R.extra.title = await measure(page, '.header-extra-wrap-left span', font);
    R.extra.btn = await measure(page, '.header-extra-wrap-right .btn:not(.visible-xs), .header-extra-wrap-right .btn', [...font, 'padding','border-radius','background-color','height','min-height','border']);
    R.extra.container = await measure(page, '#content-header-extra .container', ['padding-left','padding-right','width']);
    await page.screenshot({ path: `${OUT}/extra_${width}.png`, clip: { x: 0, y: 0, width, height: 80 } });

    await ctx.close();
  }

  fs.writeFileSync(`${OUT}/measures.json`, JSON.stringify(results, null, 1));
  console.log('done');
  await browser.close();
})();
