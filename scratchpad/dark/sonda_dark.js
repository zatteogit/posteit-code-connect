// Censimento di OGNI .btn che rende dentro un antenato .mode-dark, su TUTTE le
// pagine del kit (corpus scoperto dal filesystem, non digitato) a 8 larghezze.
// Regola: misurare ogni elemento da solo; niente catch silenziosi.
const { chromium } = require('playwright-core');
const fs = require('fs');
const path = require('path');
const exec = '/opt/pw-browsers/chromium-1194/chrome-linux/chrome';
const DIR = __dirname;
const mapping = JSON.parse(fs.readFileSync(path.join(DIR, 'pagine.json'), 'utf8'));
const FILES = Object.keys(mapping);
const WIDTHS = [375, 414, 768, 900, 992, 1024, 1200, 1334];

(async () => {
  const b = await chromium.launch({ executablePath: exec, args: ['--no-sandbox'] });
  const res = {};
  const errori = [];
  for (const width of WIDTHS) {
    const ctx = await b.newContext({ viewport: { width, height: 1000 } });
    const p = await ctx.newPage();
    const W = (res[width] = {});
    for (const f of FILES) {
      let r;
      try {
        r = await p.goto('http://localhost:8077/' + f, { waitUntil: 'networkidle', timeout: 30000 });
      } catch (e) { errori.push([width, f, 'goto: ' + e.message]); continue; }
      if (!r || r.status() !== 200) { errori.push([width, f, 'status ' + (r && r.status())]); continue; }
      await p.waitForTimeout(400);
      // porta tutto in viewport e riazzera OGNI scroll (trappola nota)
      await p.evaluate(async () => {
        const H = document.body.scrollHeight;
        for (let y = 0; y < H; y += 600) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 40)); }
        window.scrollTo(0, 0);
        document.querySelectorAll('*').forEach(n => { n.scrollLeft = 0; n.scrollTop = 0; });
      });
      await p.waitForTimeout(400);
      try {
        W[f] = await p.evaluate(() => {
          const out = [];
          for (const el of document.querySelectorAll('.btn')) {
            const dark = el.closest('.mode-dark');
            if (!dark) continue;
            const rc = el.getBoundingClientRect();
            const cs = getComputedStyle(el);
            const svg = el.querySelector('svg');
            const scs = svg ? getComputedStyle(svg) : null;
            const sr = svg ? svg.getBoundingClientRect() : null;
            out.push({
              cls: el.className,
              tag: el.tagName.toLowerCase(),
              txt: (el.textContent || '').trim().slice(0, 40),
              disabled: el.hasAttribute('disabled') || el.classList.contains('disabled'),
              darkCls: dark.className.slice(0, 90),
              w: +rc.width.toFixed(2), h: +rc.height.toFixed(2),
              rendered: rc.width > 0 && rc.height > 0,
              bg: cs.backgroundColor, bgImg: cs.backgroundImage,
              color: cs.color,
              bc: [cs.borderTopColor, cs.borderRightColor, cs.borderBottomColor, cs.borderLeftColor].join('|'),
              bw: [cs.borderTopWidth, cs.borderRightWidth, cs.borderBottomWidth, cs.borderLeftWidth].join('|'),
              bs: cs.borderTopStyle,
              rad: cs.borderRadius,
              pad: [cs.paddingTop, cs.paddingRight, cs.paddingBottom, cs.paddingLeft].join('/'),
              mar: [cs.marginTop, cs.marginRight, cs.marginBottom, cs.marginLeft].join('/'),
              fs: cs.fontSize, lh: cs.lineHeight, fw: cs.fontWeight, ff: cs.fontFamily.slice(0, 30),
              td: cs.textDecorationLine, tt: cs.textTransform, ls: cs.letterSpacing,
              disp: cs.display, minW: cs.minWidth, maxW: cs.maxWidth,
              op: cs.opacity, sh: cs.boxShadow, out: cs.outline,
              svg: svg ? { w: +sr.width.toFixed(2), h: +sr.height.toFixed(2), fill: scs.fill, color: scs.color } : null,
            });
          }
          return out;
        });
      } catch (e) { errori.push([width, f, 'eval: ' + e.message]); }
    }
    await ctx.close();
  }
  await b.close();
  fs.writeFileSync(path.join(DIR, 'dark-buttons.json'), JSON.stringify({ res, errori, mapping }, null, 1));
  const tot = Object.values(res).map(W => Object.values(W).reduce((a, v) => a + v.length, 0));
  console.log('larghezze', WIDTHS.join(','), '→ bottoni per larghezza', tot.join(','));
  console.log('ERRORI', errori.length);
  errori.slice(0, 20).forEach(e => console.log('  ', e.join(' | ')));
})();
