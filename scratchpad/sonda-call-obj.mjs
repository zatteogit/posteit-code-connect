import { spawn } from 'node:child_process';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs';
import { preparaPagina } from '/home/user/posteit-code-connect/tools/gate/eager.mjs';

const ROOT = '/home/user/posteit-code-connect';
const KIT = join(ROOT, 'kit_posteit_current');
const PORTA = 8901;
const slug = '__sonda_call.html';
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'),
  '/pages/posteit-area/assistenza/assistenza-chiamaci.shtml', slug], { cwd: ROOT });

const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' });
await new Promise(r => setTimeout(r, 900));
const { chromium } = await import('playwright-core');
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] });
const out = [];
for (const w of [414, 768, 1024, 1334]) {
  const pg = await b.newPage({ viewport: { width: w, height: 1000 }, deviceScaleFactor: 1 });
  await preparaPagina(pg);
  await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 45000 });
  const r = await pg.evaluate(() => {
    const res = [];
    for (const img of document.querySelectorAll('.obj-wrap img.img-responsive')) {
      const wrap = img.closest('.obj-wrap');
      const col = wrap.parentElement;
      const rb = img.getBoundingClientRect(), rw = wrap.getBoundingClientRect(), rc = col.getBoundingClientRect();
      const row = col.parentElement;
      const testo = [...row.children].find(c => c !== col);
      const rb2 = row.getBoundingClientRect(), tb = testo.getBoundingClientRect();
      res.push({ src: img.getAttribute('src').split('/').pop(),
        row: [+rb2.width.toFixed(2), +rb2.height.toFixed(2)],
        testo: [+tb.width.toFixed(2), +tb.height.toFixed(2)],
        colCls: col.className, testoCls: testo.className,
        sub: (function(){ const acc=[]; for (const r of testo.querySelectorAll('.panel-body > .row')) { const cs=[...r.children].map(c=>{const b=c.getBoundingClientRect(); const st=getComputedStyle(c); return {cls:c.className.slice(0,40), x:+b.left.toFixed(2), w:+b.width.toFixed(2), pl:st.paddingLeft, pr:st.paddingRight, bl:st.borderLeftWidth, blc:st.borderLeftColor};}); const rb=r.getBoundingClientRect(); acc.push({rowX:+rb.left.toFixed(2), rowW:+rb.width.toFixed(2), cs}); } return acc; })(),
        figliTesto: (function(){ const acc=[]; (function w(el,d){ for (const c of el.children){ const r=c.getBoundingClientRect(); const cs=getComputedStyle(c);
          acc.push({ d, cls: (c.className||c.tagName).toString().slice(0,44), h: +r.height.toFixed(2), mt: cs.marginTop, mb: cs.marginBottom, pt: cs.paddingTop, pb: cs.paddingBottom });
          if (d<4) w(c,d+1); } })(testo,0); return acc; })(),
        img: [+rb.width.toFixed(2), +rb.height.toFixed(2)],
        nat: [img.naturalWidth, img.naturalHeight],
        wrap: [+rw.width.toFixed(2), +rw.height.toFixed(2)],
        col: [+rc.width.toFixed(2), +rc.height.toFixed(2)],
        dxSx: +(rb.left - rc.left).toFixed(2), dySu: +(rb.top - rc.top).toFixed(2) });
    }
    return res;
  });
  out.push({ w, r });
  await pg.close();
}
await b.close(); srv.kill();
console.log(JSON.stringify(out, null, 1));
