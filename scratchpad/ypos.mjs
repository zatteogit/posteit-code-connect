import { chromium } from 'playwright-core';
const nicks = ['pag','spe','hubi','hubs','app','land','prem','pid','mico'];
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1194/chrome-linux/chrome' });
const out = {};
for (const nick of nicks) {
  const ctx = await b.newContext({ viewport: { width: 1334, height: 1000 } });
  const p = await ctx.newPage();
  await p.goto(`http://localhost:8077/__r_${nick}.html`, { waitUntil: 'networkidle' });
  await p.waitForTimeout(600);
  out[nick] = await p.evaluate(() => {
    const res = [];
    const main = document.querySelector('main');
    let i = 0;
    for (const c of main.children) {
      if (!c.classList.contains('content')) { i++; continue; }
      const cb = c.getBoundingClientRect();
      res.push(`content[${i}] «${c.className}» y=${Math.round(cb.y+scrollY)} h=${Math.round(cb.height)}`);
      // descend to container children
      for (const w of c.querySelectorAll(':scope > .content-wrap')) {
        const cont = w.querySelector(':scope > .container, :scope > .container-fluid');
        if (!cont) { res.push(`   wrap (no container) h=${Math.round(w.getBoundingClientRect().height)}`); continue; }
        const walk = (el, d) => {
          for (const ch of el.children) {
            const r = ch.getBoundingClientRect(), cs = getComputedStyle(ch);
            if (r.height === 0) continue;
            res.push('   '.repeat(d) + `   <${ch.tagName.toLowerCase()}.${ch.className.split(' ').slice(0,3).join('.')}> y=${Math.round(r.y+scrollY)} h=${Math.round(r.height*10)/10} w=${Math.round(r.width*10)/10} m=${cs.marginTop}/${cs.marginBottom}`);
            if (d < 3) walk(ch, d+1);
          }
        };
        walk(cont, 0);
      }
      i++;
    }
    return res;
  });
  await ctx.close();
}
await b.close();
console.log(JSON.stringify(out, null, 1));
