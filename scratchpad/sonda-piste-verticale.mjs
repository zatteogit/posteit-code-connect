// Il VERTICALE delle piste dei caroselli: dove finisce il padding 8/15 della
// .slick-list e i suoi due margini -8, e chi porta il resto.
//
// Il netto in FLUSSO e' 0 sopra / 7 sotto; il BORDER BOX (cioe' il rettangolo che
// ritaglia) e' traccia + 23, da 8 sopra a 15 sotto. In Figma un nodo solo non puo'
// essere tutti e due: questa sonda misura quale delle due quantita' ogni
// consumatore ha in pancia, e dove ha messo la differenza.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { execFileSync, spawn } from 'node:child_process';
import { preparaPagina, attendiImmagini } from '../tools/gate/eager.mjs';
import { trovaChromium } from '../tools/gate/chromium.mjs';
const ROOT = '/home/user/posteit-code-connect';
const PAGINE = process.argv.slice(2).length ? process.argv.slice(2)
  : ['home', 'brand', 'a02', 'scheda-default', 'myposte-index'];
const LARG = [414, 768, 1024, 1334];
const tsv = readFileSync(join(ROOT, 'scratchpad', 'pagine.tsv'), 'utf8').trim().split('\n').map(r => r.split('\t'));
const { chromium } = await import('playwright-core');
const srv = spawn('python3', ['-m', 'http.server', '8193'], { cwd: join(ROOT, 'kit_posteit_current'), stdio: 'ignore' });
await new Promise(r => setTimeout(r, 800));
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] });
const out = {};
for (const slug of PAGINE) {
  const riga = tsv.find(([n]) => n === slug);
  if (!riga) { out[slug] = 'assente da pagine.tsv'; continue; }
  const file = `__pv_${slug.replace(/[^a-z0-9]/gi, '_')}.html`;
  execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), riga[1], file], { cwd: ROOT });
  out[slug] = {};
  for (const L of LARG) {
    const pg = await b.newPage({ viewport: { width: L, height: 1000 }, deviceScaleFactor: 1 });
    await preparaPagina(pg);
    await pg.goto(`http://localhost:8193/${file}`, { waitUntil: 'networkidle', timeout: 45000 });
    await attendiImmagini(pg);
    out[slug][L] = await pg.evaluate(() => {
      const n = v => Math.round(v * 100) / 100;
      const box = e => { const r = e.getBoundingClientRect(); return { y: n(r.y), h: n(r.height) }; };
      const q = (cs, p) => cs[p];
      const r = [];
      for (const list of document.querySelectorAll('.slick-list')) {
        const cl = getComputedStyle(list);
        const slider = list.closest('.slick-slider');
        const track = list.querySelector('.slick-track');
        const slide = track && track.querySelector('.slick-slide');
        const card = slide && slide.firstElementChild;
        const cs = slider ? getComputedStyle(slider) : null;
        r.push({
          antenato: (slider ? slider.className : '(nessuno)').slice(0, 46),
          slider: slider ? { ...box(slider), mt: q(cs,'marginTop'), mb: q(cs,'marginBottom'),
                             pt: q(cs,'paddingTop'), pb: q(cs,'paddingBottom') } : null,
          list: { ...box(list), pt: q(cl,'paddingTop'), pb: q(cl,'paddingBottom'),
                  mt: q(cl,'marginTop'), mb: q(cl,'marginBottom') },
          track: track ? box(track) : null,
          card: card ? { ...box(card), cl: card.className.slice(0, 34) } : null,
          dots: (() => { const d = slider && slider.querySelector('.slick-dots');
                         return d ? box(d) : null; })(),
        });
      }
      return r;
    });
    await pg.close();
  }
}
console.log(JSON.stringify(out, null, 1));
await b.close(); srv.kill();
