import { chromium } from 'playwright-core';
const nicks = ['pag','spe','hubi','hubs','app','land','prem','pid','mico'];
const W = Number(process.argv[2] || 1334);
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1194/chrome-linux/chrome' });
const out = {};
for (const nick of nicks) {
  const ctx = await b.newContext({ viewport: { width: W, height: 1000 } });
  const p = await ctx.newPage();
  await p.goto(`http://localhost:8077/__r_${nick}.html`, { waitUntil: 'networkidle' });
  await p.waitForTimeout(700);
  out[nick] = await p.evaluate(() => {
    const r = [];
    const R = el => { const b = el.getBoundingClientRect(), cs = getComputedStyle(el);
      return { y: Math.round(b.y + window.scrollY), h: Math.round(b.height*100)/100, w: Math.round(b.width*100)/100,
        bg: cs.backgroundColor, mb: cs.marginBottom, pt: cs.paddingTop, pb: cs.paddingBottom }; };
    const main = document.querySelector('main');
    r.push({ label: 'header', ...R(document.querySelector('header')) });
    let i = 0;
    for (const c of main.children) {
      r.push({ label: `content[${i}]`, cls: c.className, id: c.id, ...R(c) });
      let j = 0;
      for (const w of c.querySelectorAll(':scope > .content-wrap')) {
        r.push({ label: `  wrap[${i}.${j}]`, cls: w.className, ...R(w) });
        const cont = w.querySelector(':scope > .container');
        if (cont) r.push({ label: `    container`, ...R(cont) });
        // primo livello di righe/colonne
        for (const row of w.querySelectorAll(':scope > .container > .row')) {
          r.push({ label: '    row', cls: row.className, ...R(row) });
          for (const col of row.children) r.push({ label: '      col', cls: col.className, ...R(col) });
        }
        j++;
      }
      i++;
    }
    r.push({ label: 'footer', ...R(document.querySelector('footer')) });
    for (const c of document.querySelectorAll('footer > .content')) r.push({ label: '  f.content', cls: c.className, ...R(c) });
    r.push({ label: 'doc', h: document.documentElement.scrollHeight });
    return r;
  });
  await p.screenshot({ path: `scratchpad/kit-${nick}-${W}.png`, fullPage: true });
  await ctx.close();
}
await b.close();
console.log(JSON.stringify(out));
