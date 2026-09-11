import { chromium } from 'playwright-core';
import { INIT_EAGER, attendiImmagini, preparaPagina } from '/home/user/posteit-code-connect/tools/gate/eager.mjs';
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1194/chrome-linux/chrome' });
const out = {};
for (const name of ['landing']) for (const W of [768, 1024]) {
  const ctx = await b.newContext({ viewport: { width: W, height: 1000 } });
  const p = await ctx.newPage();
  try { await preparaPagina(p); } catch (e) { await p.addInitScript(INIT_EAGER); }
  await p.goto(`http://localhost:8077/__render_${name}.html`, { waitUntil: 'networkidle' });
  await attendiImmagini(p); await p.waitForTimeout(300);
  out[name+W] = await p.evaluate(() => {
    const main = document.querySelector('main');
    const blk = main.children[2];
    const r = [];
    const walk = (el, d) => { if (d > 14) return; const b = el.getBoundingClientRect(), cs = getComputedStyle(el);
      r.push({ d, tag: el.tagName.toLowerCase(), cls: el.className.toString().slice(0,40), y: Math.round(b.y + window.scrollY), h: Math.round(b.height*100)/100, w: Math.round(b.width), mt: cs.marginTop, mb: cs.marginBottom, pt: cs.paddingTop, pb: cs.paddingBottom, fs: cs.fontSize, lh: cs.lineHeight, txt: (el.children.length ? '' : el.textContent.trim().slice(0,40)) });
      for (const c of el.children) walk(c, d + 1); };
    walk(blk, 0);
    return r;
  });
  await ctx.close();
}
await b.close();
console.log(JSON.stringify(out));
