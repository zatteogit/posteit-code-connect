import { chromium } from 'playwright-core';
import { INIT_EAGER, attendiImmagini, preparaPagina } from '/home/user/posteit-code-connect/tools/gate/eager.mjs';
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1194/chrome-linux/chrome' });
const out = {};
for (const name of ['landing','premium']) {
  const ctx = await b.newContext({ viewport: { width: 768, height: 1000 } });
  const p = await ctx.newPage();
  try { await preparaPagina(p); } catch (e) { await p.addInitScript(INIT_EAGER); }
  await p.goto(`http://localhost:8077/__render_${name}.html`, { waitUntil: 'networkidle' });
  await p.evaluate(async () => { for (let y = 0; y < document.documentElement.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 60)); } window.scrollTo(0,0); });
  await attendiImmagini(p);
  await p.waitForTimeout(500);
  out[name] = await p.evaluate(() => {
    const r = [];
    const push = (label, el) => { const b = el.getBoundingClientRect(); r.push({ label, cls: el.className.toString().slice(0,50), y: Math.round(b.y + window.scrollY), h: Math.round(b.height*100)/100 }); };
    push('header', document.querySelector('header'));
    const main = document.querySelector('main');
    for (const c of main.children) { push('content', c); for (const w of c.querySelectorAll(':scope > .content-wrap, :scope > .container > .row, :scope .content-wrap > .row')) push('  wrap/row', w); }
    push('footer', document.querySelector('footer'));
    r.push({ label: 'doc', h: document.documentElement.scrollHeight });
    return r;
  });
  await ctx.close();
}
await b.close();
console.log(JSON.stringify(out));
