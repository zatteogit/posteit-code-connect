import { chromium } from 'playwright-core';
const names = ['login','assistenza-home','assistenza-chiamaci','assistenza-recupero-credenziali'];
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1194/chrome-linux/chrome' });
const out = {};
for (const name of names) {
  const ctx = await b.newContext({ viewport: { width: 1200, height: 1000 } });
  const p = await ctx.newPage();
  await p.goto(`http://localhost:8077/__render_${name}.html`, { waitUntil: 'networkidle' });
  await p.waitForTimeout(500);
  out[name] = await p.evaluate(() => {
    const r = [];
    const main = document.querySelector('main');
    const push = (label, el) => {
      const b = el.getBoundingClientRect(), cs = getComputedStyle(el);
      r.push({ label, cls: el.className, id: el.id, y: Math.round(b.y + window.scrollY), h: Math.round(b.height),
        bg: cs.backgroundColor, bgImg: cs.backgroundImage.slice(0,60), mb: cs.marginBottom, pt: cs.paddingTop, pb: cs.paddingBottom });
    };
    push('header', document.querySelector('header'));
    for (const c of main.children) {
      push('content', c);
      for (const w of c.querySelectorAll(':scope > .content-wrap')) push('  wrap', w);
    }
    push('footer', document.querySelector('footer'));
    for (const c of document.querySelectorAll('footer > .content')) push('  f.content', c);
    r.push({ label: 'doc', h: document.documentElement.scrollHeight });
    return r;
  });
  await ctx.close();
}
await b.close();
console.log(JSON.stringify(out, null, 1));
