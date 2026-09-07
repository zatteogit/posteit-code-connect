// Censimento kit-side: dove sta il `margin-right: .25rem` di `.btn .icon`
// (core.css:9998) a seconda che l'icona sia IN TESTA o IN CODA al testo.
//
// PERCHE'. `RESIDUI.md` §57 chiede «un censimento di quante icone in coda
// portano davvero quel margin-right: se e' l'utility ms-1/me-1 e' per
// consumatore, se e' una regola della classe e' del componente». Il grep dice
// regola di classe — ma leggere il CSS dice cosa e' POSSIBILE, non cosa il kit
// RENDE: la stessa dichiarazione, applicata a un'icona in coda invece che in
// testa, produce un padding destro e non un gap.
//
// Misura, per ogni `.btn` che contiene uno `span.icon`:
//   posizione   leading | trailing   (l'icona precede o segue il nodo di testo)
//   gap         distanza fra il bordo interno del testo e quello dell'icona
//   coda        distanza fra il bordo destro dell'icona e il bordo destro del .btn
// e le tiene separate, perche' sono le due quantita' che in Figma hanno due
// carrier diversi (itemSpacing contro paddingRight).

import { chromium } from 'playwright-core';
import { readFileSync, writeFileSync } from 'fs';
import { trovaChromium } from '../tools/gate/chromium.mjs';
import { preparaPagina, attendiImmagini } from '../tools/gate/eager.mjs';
import { spawn } from 'child_process';
import { execSync } from 'child_process';

const RADICE = 'kit_posteit_current';
const PAGINE = readFileSync('scratchpad/pagine.tsv', 'utf8').trim().split('\n')
  .slice(1).map(r => r.split('\t')).map(([slug, percorso]) => ({ slug, percorso }));

const srv = spawn('python3', ['-m', 'http.server', '8099'], { cwd: RADICE, stdio: 'ignore' });
await new Promise(r => setTimeout(r, 900));

const artefatti = [];
const browser = await chromium.launch({ executablePath: trovaChromium() });
const out = [];
try {
  for (const { slug, percorso } of PAGINE) {
    const dest = `__bi_${slug.replace(/[^a-z0-9]/gi, '_')}.html`;
    execSync(`python3 tools/ssi_inline.py ${percorso} ${dest}`);
    artefatti.push(`${RADICE}/${dest}`);
    for (const w of [414, 1334]) {
      const pg = await browser.newPage({ viewport: { width: w, height: 1000 } });
      await preparaPagina(pg);
      await pg.goto(`http://localhost:8099/${dest}`, { waitUntil: 'networkidle' });
      await attendiImmagini(pg);
      const v = await pg.evaluate(() => {
        const res = [];
        for (const b of document.querySelectorAll('.btn')) {
          const ic = b.querySelector(':scope > span.icon, :scope > .icon');
          if (!ic) continue;
          const rb = b.getBoundingClientRect(), ri = ic.getBoundingClientRect();
          if (!rb.width || !ri.width) continue;
          // il nodo di testo: il primo nodo testuale non vuoto del bottone
          let txt = null;
          for (const n of b.childNodes)
            if (n.nodeType === 3 && n.textContent.trim()) { txt = n; break; }
          let rt = null;
          if (txt) { const r = document.createRange(); r.selectNode(txt); rt = r.getBoundingClientRect(); }
          const cs = getComputedStyle(ic);
          res.push({
            classe: b.className,
            posizione: rt ? (ri.left < rt.left ? 'leading' : 'trailing') : 'solo-icona',
            mr: cs.marginRight, ml: cs.marginLeft,
            iconaClasse: ic.className,
            gap: rt ? Math.round((ri.left < rt.left ? rt.left - ri.right : ri.left - rt.right) * 100) / 100 : null,
            coda: Math.round((rb.right - ri.right) * 100) / 100,
            testa: rt ? Math.round((rt.left - rb.left) * 100) / 100 : null,
            w: Math.round(rb.width * 100) / 100,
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
writeFileSync('scratchpad/btn-icona-pos.json', JSON.stringify(out, null, 1));
console.log('record:', out.length);
