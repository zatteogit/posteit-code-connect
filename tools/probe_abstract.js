// Sonda famiglia abstract (non-hero): tipografia e geometria del blocco,
// misurate dal DOM renderizzato ai quattro breakpoint del kit.
const { chromium } = require('playwright-core');
const fs = require('fs'), os = require('os'), path = require('path');

const pwCache = path.join(os.homedir(), 'Library/Caches/ms-playwright');
let EXE = process.env.PW_CHROME;
if (!EXE && fs.existsSync(pwCache))
  for (const d of fs.readdirSync(pwCache).filter(n => n.startsWith('chromium-'))) {
    const c = path.join(pwCache, d, 'chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing');
    if (fs.existsSync(c)) { EXE = c; break; }
  }

const URL = process.env.KIT_URL || 'http://localhost:8077/__render_scheda.html';
const WIDTHS = [375, 768, 992, 1200];

const probe = () => {
  const out = {};
  const px = (v) => v == null ? null : Math.round(parseFloat(v) * 100) / 100;
  const cs = (el, props) => { const c = getComputedStyle(el); const o = {}; props.forEach(p => o[p] = c[p]); return o; };
  const box = (el) => { const b = el.getBoundingClientRect(); return { w: px(b.width), h: px(b.height), x: px(b.x), y: px(b.y) }; };

  const sec = document.querySelector('#content-abstract');
  if (!sec) return { errore: '#content-abstract assente' };
  out.sezione = { rect: box(sec), style: cs(sec, ['padding', 'minHeight', 'backgroundColor', 'marginBottom']) };
  out.classi = sec.className;

  const sub = document.querySelector('#content-abstract .abstract-subtitle, .abstract-subtitle');
  out.subtitle = sub ? { testo: sub.textContent.trim().slice(0, 40), rect: box(sub), style: cs(sub, ['fontSize', 'lineHeight', 'letterSpacing', 'fontWeight', 'fontFamily', 'color', 'marginTop', 'marginBottom']) } : 'assente';

  const h1 = document.querySelector('#content-abstract h1, #content-abstract .h1, #content-abstract h2');
  out.heading = h1 ? { tag: h1.tagName + '.' + h1.className, testo: h1.textContent.trim().slice(0, 40), rect: box(h1), style: cs(h1, ['fontSize', 'lineHeight', 'letterSpacing', 'fontWeight', 'marginTop', 'marginBottom']) } : 'assente';

  const adv = document.querySelector('.abstract-advantage-list-item');
  out.advantageItem = adv ? { testo: adv.textContent.trim().slice(0, 40), rect: box(adv), style: cs(adv, ['fontSize', 'lineHeight', 'letterSpacing', 'fontWeight']) } : 'assente';

  const heading = document.querySelector('#content-abstract .abstract-heading');
  out.abstractHeading = heading ? { rect: box(heading), style: cs(heading, ['textAlign', 'padding', 'margin']) } : 'assente';

  const wrap = document.querySelector('#content-abstract .abstract-wrap');
  out.abstractWrap = wrap ? { rect: box(wrap), style: cs(wrap, ['minHeight', 'marginTop', 'padding']) } : 'assente';

  return out;
};

(async () => {
  const b = await chromium.launch({ executablePath: EXE });
  const res = {};
  for (const w of WIDTHS) {
    const p = await b.newPage({ viewport: { width: w, height: 1000 }, deviceScaleFactor: 1 });
    await p.goto(URL, { waitUntil: 'networkidle' });
    await p.evaluate(() => document.fonts.ready);
    await p.waitForTimeout(150);
    res[w] = await p.evaluate(probe);
    await p.close();
  }
  await b.close();
  fs.writeFileSync(path.join(__dirname, 'abstract_measures.json'), JSON.stringify(res, null, 2));

  const sum = {};
  for (const w of WIDTHS) {
    const r = res[w];
    if (r.errore) { sum[w] = r; continue; }
    sum[w] = {
      classi: r.classi,
      sezione_padding: r.sezione.style.padding,
      sezione_minH: r.sezione.style.minHeight,
      subtitle: r.subtitle === 'assente' ? '—' : r.subtitle.style.fontSize + ' / ' + r.subtitle.style.lineHeight + ' / ls ' + r.subtitle.style.letterSpacing + ' / w' + r.subtitle.style.fontWeight,
      heading: r.heading === 'assente' ? '—' : r.heading.tag + ' ' + r.heading.style.fontSize + ' / ' + r.heading.style.lineHeight + ' / ls ' + r.heading.style.letterSpacing,
      advantage: r.advantageItem === 'assente' ? '—' : r.advantageItem.style.fontSize + ' / ' + r.advantageItem.style.lineHeight
    };
  }
  console.log(JSON.stringify(sum, null, 2));
})();
