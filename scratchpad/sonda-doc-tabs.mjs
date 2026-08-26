import { spawn, execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs';
import { preparaPagina } from '/home/user/posteit-code-connect/tools/gate/eager.mjs';
const ROOT = '/home/user/posteit-code-connect', KIT = join(ROOT, 'kit_posteit_current');
const PORTA = 8957, slug = '__doctabs.html';
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), '/pages/posteit/documentale.shtml', slug], { cwd: ROOT });
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' });
await new Promise(r => setTimeout(r, 900));
const { chromium } = await import('playwright-core');
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] });
for (const w of [414, 1200]) {
  const pg = await b.newPage({ viewport: { width: w, height: 1000 }, deviceScaleFactor: 1 });
  await preparaPagina(pg);
  await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 45000 });
  const r = await pg.evaluate(() => {
    const q = (sel, root = document) => { const e = root.querySelector(sel); if (!e) return null;
      const s = getComputedStyle(e), r = e.getBoundingClientRect();
      return { h: +r.height.toFixed(3), w: +r.width.toFixed(2), pad: [s.paddingTop,s.paddingRight,s.paddingBottom,s.paddingLeft].join('/'),
        mb: s.marginBottom, mt: s.marginTop, disp: s.display, fs: s.fontSize, lh: s.lineHeight, bb: s.borderBottomWidth, bbc: s.borderBottomColor }; };
    const cont = document.querySelector('.default-nav-tabs-container');
    const ul = document.querySelector('ul.default-nav-tabs');
    const li = ul.querySelector('li'); const act = ul.querySelector('li.active') || li;
    const a = act.querySelector('a');
    const af = a ? getComputedStyle(a, '::after') : null;
    return { row: q('main > .content:nth-child(3) .row .row'), col: q('main > .content:nth-child(3) .row .row > .col-sm-12'),
      cont: q('.default-nav-tabs-container'), ul: q('ul.default-nav-tabs'),
      li: q('li', ul), liAct: q('li.active', ul) , a: q('a', act),
      after: af ? { c: af.content, h: af.height, w: af.width, bg: af.backgroundColor, pos: af.position, b: af.bottom } : null };
  });
  console.log('== ' + w + '\n' + JSON.stringify(r, null, 1));
  await pg.close();
}
await b.close(); srv.kill();
