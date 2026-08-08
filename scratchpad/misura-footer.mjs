// Misura il footer del kit dal DOM renderizzato.
// Pagine: home (info+extra), myposte (main+extra), vol-01 (main+extra), login (extra sola).
// Larghezze: 375 768 992 1200.
import { chromium } from 'playwright-core';
import fs from 'fs';

const EXEC = '/opt/pw-browsers/chromium-1194/chrome-linux/chrome';
const WIDTHS = [375, 768, 992, 1200];
const PAGES = {
  home: '__render_home.html',
  myposte: '__render_myposte.html',
  vol01: '__render_vol01.html',
  login: '__render_login.html',
};

const BOX = ['padding-top','padding-right','padding-bottom','padding-left',
             'margin-top','margin-right','margin-bottom','margin-left',
             'background-color','border-radius','display','float','text-align',
             'width','height','gap','list-style-type','align-items','justify-content'];
const FONT = ['font-size','font-weight','line-height','color','font-family','text-decoration-line'];

const SELECTORS = {
  footer:        '#footer',
  cInfo:         '.content-footer-info',
  cMain:         '.content-footer-main',
  cExtra:        '.content-footer-extra',
  mainWrap:      '.content-footer-main .content-wrap',
  mainContainer: '.content-footer-main .container',
  mainRowOuter:  '.content-footer-main .container > .row',
  mainCol:       '.content-footer-main .container > .row > .col-sm-12',
  mainRowMy:     '.content-footer-main .row.my-3',
  mainClearfix:  '.content-footer-main .col-sm-12.clearfix',
  wrapLogo:      '.content-footer-main .wrap-logo',
  wrapLogoImg:   '.content-footer-main .wrap-logo img',
  socialCont:    '.content-footer-main .social-bar-container',
  socialBar:     '.content-footer-main .social-bar',
  socialLi:      '.content-footer-main .social-bar li',
  socialLi2:     '.content-footer-main .social-bar li:nth-child(2)',
  socialIcon:    '.content-footer-main .social-bar li .icon-round-blue',
  socialA:       '.content-footer-main .social-bar li a',
  socialSvg:     '.content-footer-main .social-bar li svg',
  srOnly:        '.content-footer-main h2.sr-only',

  extraWrap:     '.content-footer-extra .content-wrap',
  extraContainer:'.content-footer-extra .container',
  extraRowOuter: '.content-footer-extra .container > .row',
  extraCol:      '.content-footer-extra .container > .row > .col-sm-12',
  extraRowMy:    '.content-footer-extra .row.my-4',
  extraColL:     '.content-footer-extra .row.my-4 > .col-sm-4',
  extraColLInner:'.content-footer-extra .row.my-4 > .col-sm-4 > div',
  sostA:         '.content-footer-extra .col-sm-4 a',
  sostImg:       '.content-footer-extra .col-sm-4 img',
  extraColR:     '.content-footer-extra .row.my-4 > .col-sm-8',
  baseFooter:    '.content-footer-extra .base-footer',
  baseUl:        '.content-footer-extra .base-footer ul',
  baseLi1:       '.content-footer-extra .base-footer li:nth-child(1)',
  baseLi2:       '.content-footer-extra .base-footer li:nth-child(2)',
  baseSpan:      '.content-footer-extra .base-footer li:nth-child(1) span',
  baseLink:      '.content-footer-extra .base-footer li:nth-child(2) a',
  backToTop:     '.content-footer-extra .back-to-top',
  backToTopIcon: '.content-footer-extra .back-to-top .icon',
  backToTopSvg:  '.content-footer-extra .back-to-top svg',
};

async function measureAll(page) {
  return page.evaluate(([sels, box, font]) => {
    const out = {};
    for (const [k, sel] of Object.entries(sels)) {
      const els = document.querySelectorAll(sel);
      if (!els.length) { out[k] = null; continue; }
      const el = els[0];
      const r = el.getBoundingClientRect();
      const cs = getComputedStyle(el);
      const o = {
        n: els.length,
        rect: { x: +r.x.toFixed(2), y: +r.y.toFixed(2), w: +r.width.toFixed(2), h: +r.height.toFixed(2) },
      };
      for (const p of [...box, ...font]) {
        const v = cs.getPropertyValue(p);
        if (v && v !== 'none' && v !== 'normal' && v !== '0px' && v !== 'auto') o[p] = v;
      }
      // per liste multiple: rect di ognuno
      if (els.length > 1 && els.length <= 8) {
        o.rects = [...els].map(e => { const b = e.getBoundingClientRect();
          return { x: +b.x.toFixed(2), y: +b.y.toFixed(2), w: +b.width.toFixed(2), h: +b.height.toFixed(2) }; });
      }
      out[k] = o;
    }
    return out;
  }, [SELECTORS, BOX, FONT]);
}

const browser = await chromium.launch({ executablePath: EXEC, args: ['--no-sandbox'] });
const results = {};
let failures = 0;
for (const [name, file] of Object.entries(PAGES)) {
  results[name] = {};
  for (const w of WIDTHS) {
    const ctx = await browser.newContext({ viewport: { width: w, height: 900 }, deviceScaleFactor: 1 });
    const page = await ctx.newPage();
    const resp = await page.goto(`http://localhost:8077/${file}`, { waitUntil: 'networkidle', timeout: 30000 });
    if (!resp || !resp.ok()) { failures++; console.error('FALLITA', name, w, resp && resp.status()); await ctx.close(); continue; }
    await page.waitForTimeout(600);
    // Le immagini loading="lazy" del footer non caricano sulle pagine lunghe:
    // il logo «Crescere sostenibili» misurava 0x0 su home e myposte e 152x49 su
    // login. Forzare il caricamento, poi riazzerare OGNI scroll (CLAUDE.md:
    // scrollIntoView scorre ogni antenato scrollabile e falsa x/y).
    await page.evaluate(async () => {
      document.querySelectorAll('img[loading="lazy"]').forEach(i => { i.loading = 'eager'; i.src = i.src; });
      window.scrollTo(0, document.body.scrollHeight);
    });
    await page.waitForTimeout(1200);
    await page.evaluate(async () => {
      await Promise.all([...document.querySelectorAll('img')].map(i => i.decode().catch(() => {})));
      document.querySelectorAll('*').forEach(n => { n.scrollLeft = 0; n.scrollTop = 0; });
      window.scrollTo(0, 0);
    });
    await page.waitForTimeout(300);
    const lazy = await page.evaluate(() => [...document.querySelectorAll('.content-footer-extra img')].map(i => i.naturalWidth + 'x' + i.naturalHeight));
    if (lazy.some(s => s === '0x0')) console.error('IMG NON CARICATA', name, w, lazy);
    results[name][w] = await measureAll(page);
    await ctx.close();
  }
}
await browser.close();
if (failures) console.error('PAGINE FALLITE:', failures);
fs.writeFileSync(process.argv[2] || '/home/user/posteit-code-connect/scratchpad/footer-kit.json', JSON.stringify(results, null, 1));
console.log('ok — fallite:', failures);
