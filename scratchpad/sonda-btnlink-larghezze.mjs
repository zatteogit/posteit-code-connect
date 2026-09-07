// Censimento kit-side dei `.btn-link` resi, per chiudere RESIDUI §61 e §62.
//
// §62 chiede il join kit <-> Figma delle larghezze rese: nel kit `.btn-link`
// e' un `<a>` INLINE, largo quanto il proprio contenuto. La chiave del join
// sono le COORDINATE relative al documento, che coincidono con quelle
// relative al frame di banda in Figma (i frame sono renderizzati alle
// larghezze del kit).
//
// §61 chiede in piu' se il CONTENITORE ha spazio per assorbire i 4px del
// `ms-1`: misuro quindi anche il genitore e lo spazio libero a destra.
import { chromium } from 'playwright-core';
import { readFileSync, writeFileSync } from 'fs';
import { trovaChromium } from '../tools/gate/chromium.mjs';
import { preparaPagina, attendiImmagini } from '../tools/gate/eager.mjs';
import { spawn, execSync } from 'child_process';

const RADICE = 'kit_posteit_current';
const SLUG = (process.env.SLUG || 'bacheca,myposte-index,documentale,glossario,login').split(',');
const BANDE = [414, 768, 1024, 1334];
const tutte = readFileSync('scratchpad/pagine.tsv', 'utf8').trim().split('\n')
  .slice(1).map(r => r.split('\t')).map(([slug, percorso]) => ({ slug, percorso }));
const PAGINE = tutte.filter(p => SLUG.includes(p.slug));
if (PAGINE.length !== SLUG.length) throw new Error(`slug non risolti: attesi ${SLUG.length}, trovati ${PAGINE.length}`);

const srv = spawn('python3', ['-m', 'http.server', '8099'], { cwd: RADICE, stdio: 'ignore' });
await new Promise(r => setTimeout(r, 900));

const artefatti = [];
const browser = await chromium.launch({ executablePath: trovaChromium() });
const out = [];
try {
  for (const { slug, percorso } of PAGINE) {
    const dest = `__bl_${slug.replace(/[^a-z0-9]/gi, '_')}.html`;
    execSync(`python3 tools/ssi_inline.py ${percorso} ${dest}`);
    artefatti.push(`${RADICE}/${dest}`);
    for (const w of BANDE) {
      const pg = await browser.newPage({ viewport: { width: w, height: 1000 } });
      await preparaPagina(pg);
      await pg.goto(`http://localhost:8099/${dest}`, { waitUntil: 'networkidle' });
      await attendiImmagini(pg);
      const v = await pg.evaluate(() => {
        const r2 = n => Math.round(n * 100) / 100;
        // testo RESO: solo i nodi di testo i cui antenati rendono
        const testoReso = el => {
          let s = '';
          const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
          let n;
          while ((n = w.nextNode())) {
            if (!n.textContent.trim()) continue;
            let p = n.parentElement, ok = true;
            while (p && p !== el.parentElement) {
              const cs = getComputedStyle(p);
              if (cs.display === 'none' || cs.visibility === 'hidden' || p.tagName.toLowerCase() === 'title') { ok = false; break; }
              p = p.parentElement;
            }
            if (ok) s += n.textContent.replace(/\s+/g, ' ');
          }
          return s.trim();
        };
        const res = [];
        for (const a of document.querySelectorAll('.btn.btn-link')) {
          const rb = a.getBoundingClientRect();
          if (!rb.width && !rb.height) continue;
          const ic = a.querySelector(':scope > span.icon, :scope > .icon');
          const cs = getComputedStyle(a);
          const par = a.parentElement;
          const rp = par ? par.getBoundingClientRect() : null;
          const csp = par ? getComputedStyle(par) : null;
          res.push({
            tag: a.tagName.toLowerCase(),
            classe: a.className,
            testo: testoReso(a),
            x: r2(rb.left + scrollX), y: r2(rb.top + scrollY),
            w: r2(rb.width), h: r2(rb.height),
            padL: cs.paddingLeft, padR: cs.paddingRight, display: cs.display,
            icona: ic ? ic.className : null,
            iconaMl: ic ? getComputedStyle(ic).marginLeft : null,
            iconaMr: ic ? getComputedStyle(ic).marginRight : null,
            genitore: par ? par.className || par.tagName.toLowerCase() : null,
            genW: rp ? r2(rp.width) : null,
            // spazio libero a destra dentro il padding-box del genitore
            liberoDx: rp && csp ? r2(rp.right - parseFloat(csp.paddingRight) - rb.right) : null,
          });
        }
        return res;
      });
      for (const r of v) out.push({ slug, banda: w, ...r });
      await pg.close();
    }
  }
} finally {
  await browser.close(); srv.kill();
  for (const a of artefatti) { try { execSync(`rm -f ${a}`); } catch {} }
}
writeFileSync('scratchpad/btnlink-larghezze.json', JSON.stringify(out, null, 1));
console.log('record:', out.length, '| per slug:', JSON.stringify(
  out.reduce((a, r) => (a[r.slug] = (a[r.slug] || 0) + 1, a), {})));
