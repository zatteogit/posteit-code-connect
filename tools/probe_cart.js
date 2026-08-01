// Sonda barra carrello: misura dal DOM renderizzato a piu' larghezze.
// Ground truth per la variante xs (SKILL §0b: il DOM decide, non la lettura del CSS).
const { chromium } = require('playwright-core');
const fs = require('fs');
const os = require('os');
const path = require('path');

// Il binario di Chromium cambia per macchina: PW_CHROME lo forza, altrimenti
// si cercano le due posizioni note (cloud Linux e cache Playwright su macOS).
const CANDIDATES = [
  process.env.PW_CHROME,
  '/opt/pw-browsers/chromium-1194/chrome-linux/chrome',
].filter(Boolean);
const pwCache = path.join(os.homedir(), 'Library/Caches/ms-playwright');
if (fs.existsSync(pwCache)) {
  for (const d of fs.readdirSync(pwCache).filter(n => n.startsWith('chromium-'))) {
    CANDIDATES.push(path.join(pwCache, d, 'chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing'));
    CANDIDATES.push(path.join(pwCache, d, 'chrome-mac-arm64/Chromium.app/Contents/MacOS/Chromium'));
  }
}
const EXE = CANDIDATES.find(p => p && fs.existsSync(p));
if (!EXE) throw new Error('Chromium non trovato: esporta PW_CHROME=/percorso/al/binario');
const URL = process.env.KIT_URL || 'http://localhost:8077/__render_vol01.html';
const WIDTHS = [375, 414, 767, 768, 992, 1200];

const probe = (openState) => {
  const out = { openState };
  const cart = document.querySelector('section.cart.cartbar-cart');
  if (!cart) return { error: 'cartbar-cart non trovata' };

  const r = (el) => { const b = el.getBoundingClientRect(); return { x: +b.x.toFixed(2), y: +b.y.toFixed(2), w: +b.width.toFixed(2), h: +b.height.toFixed(2) }; };
  const cs = (el, props) => { const c = getComputedStyle(el); const o = {}; props.forEach(p => o[p] = c[p]); return o; };

  const panel = cart.querySelector('.panel');
  const heading = cart.querySelector('.panel-heading');
  const toggle = cart.querySelector('a.accordion-toggle');
  const body = cart.querySelector('.panel-body');
  const prices = cart.querySelector('ul.cart-prices');

  out.cart = { rect: r(cart), style: cs(cart, ['padding', 'backgroundColor', 'borderRadius', 'boxSizing']) };
  out.panel = { rect: r(panel), style: cs(panel, ['borderTopWidth', 'borderBottomWidth', 'borderTopStyle', 'borderTopColor', 'marginBottom', 'backgroundColor']) };
  out.heading = { rect: r(heading), style: cs(heading, ['padding']) };
  out.toggle = {
    rect: r(toggle),
    style: cs(toggle, ['padding', 'lineHeight', 'fontSize', 'fontFamily', 'fontWeight', 'display', 'color'])
  };
  const strong = toggle.querySelector('strong');
  if (strong) out.strong = { rect: r(strong), style: cs(strong, ['fontWeight', 'fontFamily']) };

  // --- righe reali: raggruppa ogni carattere per top del suo rect ---
  const walker = document.createTreeWalker(toggle, NodeFilter.SHOW_TEXT);
  const lines = new Map();
  let tn;
  while ((tn = walker.nextNode())) {
    for (let i = 0; i < tn.data.length; i++) {
      const rg = document.createRange();
      rg.setStart(tn, i); rg.setEnd(tn, i + 1);
      const rect = rg.getBoundingClientRect();
      if (rect.width === 0 && rect.height === 0) continue;
      const key = Math.round(rect.top);
      if (!lines.has(key)) lines.set(key, { top: key, chars: [], left: rect.left, right: rect.right, bold: [] });
      const L = lines.get(key);
      L.chars.push(tn.data[i]);
      L.left = Math.min(L.left, rect.left);
      L.right = Math.max(L.right, rect.right);
      L.bold.push(tn.parentElement.tagName === 'STRONG');
    }
  }
  out.lines = Array.from(lines.values()).sort((a, b) => a.top - b.top).map(L => ({
    top: L.top,
    text: L.chars.join(''),
    boldFrom: L.bold.indexOf(true) === -1 ? null : L.bold.indexOf(true),
    width: +(L.right - L.left).toFixed(2),
    left: +L.left.toFixed(2)
  }));
  out.lineCount = out.lines.length;

  // larghezza del testo intero su una riga sola (per capire quando va a capo)
  const rgAll = document.createRange();
  rgAll.selectNodeContents(toggle);
  out.textRects = Array.from(rgAll.getClientRects()).map(b => ({ w: +b.width.toFixed(2), h: +b.height.toFixed(2), top: +b.top.toFixed(2) }));

  // glifo +/-
  const after = getComputedStyle(toggle, '::after');
  out.after = { content: after.content, fontSize: after.fontSize, lineHeight: after.lineHeight, top: after.top, right: after.right, color: after.color, fontWeight: after.fontWeight, float: after.float, position: after.position };

  if (body) out.body = { rect: r(body), style: cs(body, ['padding']) };
  if (prices) {
    out.prices = { rect: r(prices), style: cs(prices, ['display', 'flexWrap', 'marginTop']) };
    out.priceItems = Array.from(prices.children).map(li => ({ text: li.textContent.trim().replace(/\s+/g, ' '), rect: r(li) }));
  }
  return out;
};

(async () => {
  const browser = await chromium.launch({ executablePath: EXE });
  const results = {};
  for (const w of WIDTHS) {
    const page = await browser.newPage({ viewport: { width: w, height: 900 }, deviceScaleFactor: 2 });
    await page.goto(URL, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    // lo stato esiste nel kit ma parte nascosto: si toglie .hide come per gli sticky
    await page.evaluate(() => { const c = document.querySelector('#content-cart'); if (c) c.classList.remove('hide'); });
    await page.waitForTimeout(150);

    const closed = await page.evaluate(probe, 'closed');
    // stato aperto: Bootstrap 3 collapse
    await page.evaluate(() => {
      const c = document.querySelector('#collapse01');
      c.classList.remove('collapse'); c.classList.add('collapse', 'in');
      c.style.height = 'auto';
      const a = document.querySelector('a.accordion-toggle');
      a.classList.remove('collapsed'); a.setAttribute('aria-expanded', 'true');
    });
    await page.waitForTimeout(150);
    const open = await page.evaluate(probe, 'open');

    results[w] = { closed, open };
    await page.screenshot({ path: path.join(__dirname, `cart_${w}.png`), clip: { x: 0, y: Math.max(0, closed.cart.rect.y - 10), width: w, height: 160 } });
    await page.close();
  }
  await browser.close();
  fs.writeFileSync(path.join(__dirname, 'cart_measures.json'), JSON.stringify(results, null, 2));

  // riassunto leggibile
  const sum = {};
  for (const w of WIDTHS) {
    const c = results[w].closed, o = results[w].open;
    sum[w] = {
      font: c.toggle.style.fontFamily.split(',')[0],
      chiusa_h: c.cart.rect.h, chiusa_w: c.cart.rect.w, righe: c.lineCount,
      righe_testo: c.lines.map(l => JSON.stringify(l.text)),
      panel_borderTop: c.panel.style.borderTopWidth + ' ' + c.panel.style.borderTopStyle,
      aperta_h: o.cart.rect.h,
      prezzi_display: o.prices ? o.prices.style.display : null,
      prezzi_righe: o.priceItems ? o.priceItems.map(p => p.rect.y) : null
    };
  }
  console.log(JSON.stringify(sum, null, 2));
})();
