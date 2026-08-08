// Sonda mirata: le 10 pagine del kit che contengono `.mode-dark` (elenco derivato
// con grep sugli HTML inlinati, NON digitato a mano; nessun JS aggiunge la classe).
// Per ogni .btn dentro un antenato .mode-dark misura riposo, :hover reale
// (page.hover + controllo positivo), :active e :focus via CDP forcePseudoState.
// 8 larghezze: due per ogni banda del kit.
const { chromium } = require('playwright-core');
const fs = require('fs');
const path = require('path');
const exec = '/opt/pw-browsers/chromium-1194/chrome-linux/chrome';
const DIR = __dirname;
const mapping = JSON.parse(fs.readFileSync(path.join(DIR, 'pagine.json'), 'utf8'));
const FILES = process.argv.slice(2);
if (!FILES.length) throw new Error('passare i file da misurare');
const WIDTHS = (process.env.W||'375,414,768,900,992,1024,1200,1334').split(',').map(Number);

const CAMPI = `(el) => {
  const cs = getComputedStyle(el);
  const svg = el.querySelector('svg');
  const scs = svg ? getComputedStyle(svg) : null;
  const r = el.getBoundingClientRect();
  return { w:+r.width.toFixed(2), h:+r.height.toFixed(2),
    bg: cs.backgroundColor, bgImg: cs.backgroundImage.slice(0,40), color: cs.color,
    bc: [cs.borderTopColor,cs.borderRightColor,cs.borderBottomColor,cs.borderLeftColor].join('|'),
    bw: [cs.borderTopWidth,cs.borderRightWidth,cs.borderBottomWidth,cs.borderLeftWidth].join('|'),
    bs: cs.borderTopStyle, rad: cs.borderRadius,
    pad: [cs.paddingTop,cs.paddingRight,cs.paddingBottom,cs.paddingLeft].join('/'),
    fs: cs.fontSize, lh: cs.lineHeight, fw: cs.fontWeight,
    td: cs.textDecorationLine, ls: cs.letterSpacing, op: cs.opacity,
    sh: cs.boxShadow, outl: cs.outline, disp: cs.display,
    svgFill: scs ? scs.fill : null, svgColor: scs ? scs.color : null,
    svgW: svg ? +svg.getBoundingClientRect().width.toFixed(2) : null };
}`;

(async () => {
  const b = await chromium.launch({ executablePath: exec, args: ['--no-sandbox'] });
  const res = {}; const errori = []; const controlli = [];
  for (const width of WIDTHS) {
    const ctx = await b.newContext({ viewport: { width, height: 1000 } });
    const p = await ctx.newPage();
    const cdp = await ctx.newCDPSession(p);
    await cdp.send('DOM.enable'); await cdp.send('CSS.enable');
    const W = (res[width] = {});
    for (const f of FILES) {
      let r;
      try { r = await p.goto('http://localhost:8077/' + f, { waitUntil: 'domcontentloaded', timeout: 30000 }); }
      catch (e) { errori.push([width, f, 'goto ' + e.message]); continue; }
      if (!r || r.status() !== 200) { errori.push([width, f, 'status ' + (r && r.status())]); continue; }
      await p.waitForTimeout(500);
      await p.evaluate(async () => {
        const H = document.body.scrollHeight;
        for (let y = 0; y < H; y += 900) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 30)); }
        window.scrollTo(0, 0);
        document.querySelectorAll('*').forEach(n => { n.scrollLeft = 0; n.scrollTop = 0; });
      });
      await p.waitForTimeout(300);
      // marca ogni bottone dark con un indice stabile
      const n = await p.evaluate(() => {
        let i = 0;
        document.querySelectorAll('.btn').forEach(el => { if (el.closest('.mode-dark')) el.setAttribute('data-sonda', 'd' + (i++)); });
        // controllo positivo: un .btn-primary NON dark
        const ctrl = [...document.querySelectorAll('.btn.btn-primary')].find(el => !el.closest('.mode-dark'));
        if (ctrl) ctrl.setAttribute('data-sonda', 'ctrl');
        return i;
      });
      const rows = [];
      for (let i = 0; i < n; i++) {
        const sel = `[data-sonda="d${i}"]`;
        const el = await p.$(sel);
        if (!el) { errori.push([width, f, 'sparito ' + sel]); continue; }
        const meta = await el.evaluate(e => ({
          cls: e.className, tag: e.tagName.toLowerCase(),
          txt: (e.textContent || '').trim().slice(0, 40),
          disabled: e.hasAttribute('disabled') || e.classList.contains('disabled'),
          dark: e.closest('.mode-dark').className.slice(0, 80),
          catena: (() => { const a = []; let x = e.parentElement; while (x && a.length < 6) { a.push(x.className ? String(x.className).split(' ')[0] : x.tagName); x = x.parentElement; } return a.join('<'); })(),
        }));
        const riposo = await el.evaluate(eval('(' + CAMPI + ')'));
        // :hover reale
        let hover = null;
        try { await el.hover({ timeout: 3000 }); await p.waitForTimeout(450); hover = await el.evaluate(eval('(' + CAMPI + ')')); } catch (e) { hover = { err: e.message.slice(0, 60) }; }
        await p.mouse.move(0, 0); await p.waitForTimeout(250);
        // :active e :focus via CDP
        const { root } = await cdp.send('DOM.getDocument');
        const { nodeId } = await cdp.send('DOM.querySelector', { nodeId: root.nodeId, selector: sel });
        const forced = {};
        for (const st of ['active', 'focus']) {
          await cdp.send('CSS.forcePseudoState', { nodeId, forcedPseudoClasses: [st] });
          await p.waitForTimeout(450);
          forced[st] = await el.evaluate(eval('(' + CAMPI + ')'));
          await cdp.send('CSS.forcePseudoState', { nodeId, forcedPseudoClasses: [] });
        }
        rows.push({ i, ...meta, riposo, hover, active: forced.active, focus: forced.focus });
      }
      // controllo positivo dell'hover
      const c = await p.$('[data-sonda="ctrl"]');
      if (c) {
        const pre = await c.evaluate(e => getComputedStyle(e).backgroundColor);
        try { await c.hover({ timeout: 3000 }); await p.waitForTimeout(450); } catch (e) {}
        const post = await c.evaluate(e => getComputedStyle(e).backgroundColor);
        controlli.push({ width, f, pre, post, cambiato: pre !== post });
        await p.mouse.move(0, 0);
      } else controlli.push({ width, f, err: 'nessun .btn-primary chiaro' });
      W[f] = rows;
    }
    await ctx.close();
  }
  await b.close();
  fs.writeFileSync(path.join(DIR, 'dark-buttons'+(process.env.W?'-'+process.env.W:'')+'.json'), JSON.stringify({ res, errori, controlli, mapping }, null, 1));
  console.log('bottoni dark per larghezza:', WIDTHS.map(w => Object.values(res[w]).reduce((a, v) => a + v.length, 0)).join(','));
  console.log('ERRORI', errori.length, JSON.stringify(errori.slice(0, 10)));
  const bad = controlli.filter(c => !c.cambiato);
  console.log('controllo positivo hover: ok', controlli.length - bad.length, '/ fallito', bad.length);
})();
