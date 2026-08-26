import { spawn, execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs';
import { preparaPagina } from '/home/user/posteit-code-connect/tools/gate/eager.mjs';
const ROOT = '/home/user/posteit-code-connect', KIT = join(ROOT, 'kit_posteit_current');
const PORTA = 8961, slug = '__profilo.html';
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), '/pages/posteit-area/private/myposte/profilo.shtml', slug], { cwd: ROOT });
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' });
await new Promise(r => setTimeout(r, 900));
const { chromium } = await import('playwright-core');
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] });
for (const w of [414, 768, 1024, 1334]) {
  const pg = await b.newPage({ viewport: { width: w, height: 1000 }, deviceScaleFactor: 1 });
  await preparaPagina(pg);
  await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 45000 });
  const r = await pg.evaluate(() => {
    const out = [];
    for (const a of document.querySelectorAll('a.btn-link')) {
      const s = getComputedStyle(a), r = a.getBoundingClientRect();
      const svg = a.querySelector('svg'), use = a.querySelector('use');
      const ss = svg ? getComputedStyle(svg) : null;
      out.push({ t: a.textContent.trim().slice(0,20), x: +r.x.toFixed(2), w: +r.width.toFixed(2), h: +r.height.toFixed(2),
        col: s.color, fs: s.fontSize, lh: s.lineHeight,
        svg: ss ? { fill: ss.fill, w: ss.width, h: ss.height, col: ss.color } : null,
        icona: use ? (use.getAttribute('href') || use.getAttribute('xlink:href') || '').split('#')[1] : null });
      if (out.length >= 4) break;
    }
    const main = document.querySelector('main');
    const mb = main.getBoundingClientRect();
    return { doc: +document.documentElement.getBoundingClientRect().height.toFixed(3),
      mainY: +mb.top.toFixed(2), mainH: +mb.height.toFixed(2),
      blocchi: [...main.children].map(c => { const q = c.getBoundingClientRect(), s = getComputedStyle(c);
        return { cls: String(c.className).slice(0,30), id: c.id, h: +q.height.toFixed(2), y: +(q.top - mb.top).toFixed(2), mt: s.marginTop, mb: s.marginBottom, pt: s.paddingTop, pb: s.paddingBottom }; }),
      link: out };
  });
  console.log('== ' + w + '\n' + JSON.stringify(r, null, 1));
  await pg.close();
}
await b.close(); srv.kill();
