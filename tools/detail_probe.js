const { chromium } = require('playwright-core');
const fs = require('fs');
const OUT = __dirname + '/kitmeas';

(async () => {
  const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--no-sandbox'] });
  const ctx = await browser.newContext({ viewport: { width: 1334, height: 900 }, deviceScaleFactor: 4 });
  const page = await ctx.newPage();
  const res = {};

  // PRIVATA header avatar
  await page.goto('http://localhost:8077/__render_myposte.html', { waitUntil: 'networkidle' }).catch(()=>{});
  await page.waitForTimeout(600);
  res.avatar = await page.evaluate(() => {
    const c = document.querySelector('#content-navbar .circle-progress');
    const span = c && c.querySelector('span');
    const outer = c && c.closest('.icon-round');
    const o = {};
    if (c) { const cs = getComputedStyle(c); o.circle = { w: c.getBoundingClientRect().width, br: cs.borderRadius }; }
    if (span) { const cs = getComputedStyle(span); o.monogram = { color: cs.color, fs: cs.fontSize, fw: cs.fontWeight, lh: cs.lineHeight, ff: cs.fontFamily }; }
    if (outer) { const cs = getComputedStyle(outer); o.outer = { cls: outer.className, bg: cs.backgroundColor, w: outer.getBoundingClientRect().width, pad: cs.padding }; }
    const link = c && c.closest('a,button');
    if (link) o.linkColor = getComputedStyle(link).color;
    return o;
  });
  const av = await page.$('#content-navbar .icon-circle-progress');
  if (av) await av.screenshot({ path: `${OUT}/detail_avatar.png` });
  // user object incl name
  const uo = await page.$('#content-navbar .circle-progress') && await page.evaluateHandle(() => document.querySelector('#content-navbar .circle-progress').closest('button,a,.navbar-object'));
  try { await uo.asElement().screenshot({ path: `${OUT}/detail_userobj.png` }); } catch (e) {}
  res.userObjHTML = await page.evaluate(() => {
    const el = document.querySelector('#content-navbar .circle-progress');
    const w = el && el.closest('button,a,.navbar-object');
    return w ? w.outerHTML.replace(/\s+/g, ' ').slice(0, 1200) : null;
  });
  // bell detail
  const bell = await page.$('#content-navbar .icon-alert');
  if (bell) await bell.screenshot({ path: `${OUT}/detail_bell.png` });

  // PUBBLICA menu button + fedbar active + obj-label
  await page.goto('http://localhost:8077/__render_home.html', { waitUntil: 'networkidle' }).catch(()=>{});
  await page.waitForTimeout(600);
  res.menu = await page.evaluate(() => {
    const btn = document.querySelector('.navbar-object-mainmenu');
    const icon = btn.querySelector('.icon-round');
    const label = btn.querySelector('.obj-label');
    const svg = btn.querySelector('svg');
    const gi = getComputedStyle(icon), gl = getComputedStyle(label), gs = getComputedStyle(svg);
    return {
      iconBg: gi.backgroundColor, iconPad: gi.padding, iconSize: icon.getBoundingClientRect().width,
      svgSize: { w: svg.getBoundingClientRect().width, h: svg.getBoundingClientRect().height, fill: gs.fill, color: gs.color },
      labelPad: gl.padding, labelMargin: gl.margin, labelColor: gl.color, labelFs: gl.fontSize, labelLh: gl.lineHeight, labelFw: gl.fontWeight,
      labelRect: label.getBoundingClientRect().x, iconRight: icon.getBoundingClientRect().right,
    };
  });
  const mb = await page.$('.navbar-object-mainmenu');
  if (mb) await mb.screenshot({ path: `${OUT}/detail_menu.png` });
  res.fedbarActive = await page.evaluate(() => {
    const links = [...document.querySelectorAll('#content-fedbar a')];
    const act = links.find(a => a.closest('.active')) || links[0];
    const cs = getComputedStyle(act);
    const af = getComputedStyle(act, '::after');
    return { color: cs.color, pad: cs.padding, afterBg: af.backgroundColor, afterH: af.height, afterBr: af.borderRadius, afterBottom: af.bottom, afterContent: af.content, cls: act.className + ' | parent: ' + act.parentElement.className };
  });
  const fa = await page.$('#content-fedbar .nav li.active, #content-fedbar li.active');
  if (fa) await fa.screenshot({ path: `${OUT}/detail_fedbar_active.png` });
  // search circle
  res.search = await page.evaluate(() => {
    const els = [...document.querySelectorAll('#content-navbar .icon-round')];
    return els.map(e => ({ cls: e.className, bg: getComputedStyle(e).backgroundColor, w: e.getBoundingClientRect().width, x: e.getBoundingClientRect().x }));
  });

  // EXTRA bar xs btn
  const ctx2 = await browser.newContext({ viewport: { width: 414, height: 900 }, deviceScaleFactor: 3 });
  const p2 = await ctx2.newPage();
  await p2.goto('http://localhost:8077/__render_scheda.html', { waitUntil: 'networkidle' }).catch(()=>{});
  await p2.waitForTimeout(600);
  await p2.evaluate(() => window.scrollTo(0, 900));
  await p2.waitForTimeout(500);
  res.extraXs = await p2.evaluate(() => {
    const btn = [...document.querySelectorAll('.header-extra-wrap-right .btn')].find(b => getComputedStyle(b).display !== 'none');
    if (!btn) return null;
    const cs = getComputedStyle(btn);
    const r = btn.getBoundingClientRect();
    return { rect: { x: r.x, w: r.width, h: r.height, y: r.y }, pad: cs.padding, fs: cs.fontSize, lh: cs.lineHeight, br: cs.borderRadius, bg: cs.backgroundColor, minH: cs.minHeight, text: btn.textContent.trim() };
  });
  const eb = await p2.$('#content-header-extra');
  if (eb) await eb.screenshot({ path: `${OUT}/detail_extra_xs.png` });

  fs.writeFileSync(`${OUT}/details.json`, JSON.stringify(res, null, 1));
  console.log(JSON.stringify(res, null, 1));
  await browser.close();
})();
