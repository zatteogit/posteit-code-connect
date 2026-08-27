import { spawn, execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs';
import { preparaPagina } from '/home/user/posteit-code-connect/tools/gate/eager.mjs';
const ROOT = '/home/user/posteit-code-connect', KIT = join(ROOT, 'kit_posteit_current');
const PORTA = 8963, slug = '__homeserv.html';
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), '/pages/posteit/home.shtml', slug], { cwd: ROOT });
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' });
await new Promise(r => setTimeout(r, 900));
const { chromium } = await import('playwright-core');
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] });
for (const w of [414, 768, 1024, 1334]) {
  const pg = await b.newPage({ viewport: { width: w, height: 1000 }, deviceScaleFactor: 1 });
  await preparaPagina(pg);
  await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 60000 });
  const r = await pg.evaluate(() => {
    const out = [];
    for (const a of document.querySelectorAll('a.keybtn')) {
      const wrap = a.querySelector('.keybtn-wrap');
      const cs = getComputedStyle(a), cw = getComputedStyle(wrap);
      const ra = a.getBoundingClientRect(), rw = wrap.getBoundingClientRect();
      out.push({t: a.textContent.trim().replace(/\s+/g,' ').slice(0,26),
        a: {x:+ra.x.toFixed(2), w:+ra.width.toFixed(2), h:+ra.height.toFixed(2), fw: cs.fontWeight, fs: cs.fontSize, lh: cs.lineHeight, col: cs.color, ta: cs.textAlign, pad:[cs.paddingTop,cs.paddingBottom].join('/'), m: cs.margin},
        wrap: {w:+rw.width.toFixed(2), h:+rw.height.toFixed(2), pad:[cw.paddingTop,cw.paddingRight,cw.paddingBottom,cw.paddingLeft].join('/'), bs: cw.backgroundSize, bp: cw.backgroundPosition, br: cw.backgroundRepeat, img: (cw.backgroundImage.match(/[^/]+\.png/)||[''])[0], fw: cw.fontWeight}});
      if (out.length >= 8) break;
    }
    const primo = document.querySelector('a.keybtn');
    const pista = primo ? primo.closest('.slick-list') : null;
    const track = primo ? primo.closest('.slick-track') : null;
    const cont = document.querySelector('#content-main .container') || document.querySelector('.container');
    const g = (e) => { if (!e) return null; const r = e.getBoundingClientRect(), s = getComputedStyle(e);
      return {x:+r.x.toFixed(2), w:+r.width.toFixed(2), pad:[s.paddingTop,s.paddingRight,s.paddingBottom,s.paddingLeft].join('/'), m:s.margin, of:s.overflow}; };
    out.push({PISTA: g(pista), TRACK: g(track), CONT: g(cont), SLIDE: g(document.querySelector('.slick-slide'))});
    return out;
  });
  const k = r.filter(x => x.a).slice(0,3).map(x => `${x.t.slice(0,14)} x=${x.a.x} w=${x.a.w}`);
  const p = r[r.length-1];
  console.log(w + '  ' + k.join(' | ') + '  PISTA ' + JSON.stringify(p.PISTA));
  await pg.close();
}
await b.close(); srv.kill();
