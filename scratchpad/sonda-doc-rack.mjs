import { spawn, execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs';
import { preparaPagina } from '/home/user/posteit-code-connect/tools/gate/eager.mjs';
const ROOT = '/home/user/posteit-code-connect', KIT = join(ROOT, 'kit_posteit_current');
const PORTA = 8955, slug = '__docrack.html';
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), '/pages/posteit/documentale.shtml', slug], { cwd: ROOT });
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' });
await new Promise(r => setTimeout(r, 900));
const { chromium } = await import('playwright-core');
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] });
for (const w of [414, 768, 1024, 1200]) {
  const pg = await b.newPage({ viewport: { width: w, height: 1000 }, deviceScaleFactor: 1 });
  await preparaPagina(pg);
  await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 45000 });
  const r = await pg.evaluate(() => {
    const out = [];
    const ul = document.querySelector('.panel-collapse.in .equalize-wrap-1 ul');
    for (const li of ul.querySelectorAll('li')) {
      const rack = li.querySelector('.box-rack'), body = li.querySelector('.box-body'), a = li.querySelector('a');
      const cs = getComputedStyle(rack), cb = getComputedStyle(body), ca = getComputedStyle(a), cl = getComputedStyle(li);
      const bf = getComputedStyle(rack, '::before');
      out.push({
        li: { h: +li.getBoundingClientRect().height.toFixed(2), w: +li.getBoundingClientRect().width.toFixed(2),
              pad: [cl.paddingTop, cl.paddingRight, cl.paddingBottom, cl.paddingLeft].join('/'), mb: cl.marginBottom, minH: cl.minHeight },
        rack: { h: +rack.getBoundingClientRect().height.toFixed(2), w: +rack.getBoundingClientRect().width.toFixed(2),
                pad: [cs.paddingTop, cs.paddingRight, cs.paddingBottom, cs.paddingLeft].join('/'),
                bg: cs.backgroundColor, r: cs.borderRadius, bw: cs.borderTopWidth, minH: cs.minHeight, disp: cs.display },
        before: { c: bf.content, w: bf.width, h: bf.height, bg: bf.backgroundColor, pos: bf.position, l: bf.left, t: bf.top },
        body: { h: +body.getBoundingClientRect().height.toFixed(2), w: +body.getBoundingClientRect().width.toFixed(2),
                pad: [cb.paddingTop, cb.paddingRight, cb.paddingBottom, cb.paddingLeft].join('/'), disp: cb.display },
        a: { h: +a.getBoundingClientRect().height.toFixed(2), w: +a.getBoundingClientRect().width.toFixed(2),
             fs: ca.fontSize, lh: ca.lineHeight, col: ca.color, td: ca.textDecorationLine, fw: ca.fontWeight,
             pad: [ca.paddingTop, ca.paddingRight, ca.paddingBottom, ca.paddingLeft].join('/') }
      });
    }
    return out;
  });
  console.log('== ' + w); for (const o of r) console.log('  ' + JSON.stringify(o));
  await pg.close();
}
await b.close(); srv.kill();
