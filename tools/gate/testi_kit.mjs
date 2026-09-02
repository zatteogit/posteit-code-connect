// TUTTI I TESTI RESI di una pagina del kit, in ordine di lettura.
//
// PERCHE' ESISTE. Il ciclo per schermata ha tre misure — le 200 altezze, il diff
// a blocchi, le fasce — e nessuna delle tre vede un CONTENUTO sbagliato che non
// cambia impaginazione. Il conto di questa classe e' alto e cresce: le etichette
// «Saldo totale»/«Linea fibra» accorciate a «Saldo»/«Linea» (una REGRESSIONE, e
// per giunta introdotta da una nota di diario che dichiarava un fatto del kit che
// il kit non dice), i cinque `_01…_05` delle card di `assistenza-home`, le
// virgolette di `<q>` (il kit non le scrive: le mette il rasterizzatore, e in
// italiano sono i caporali «»), le etichette di default `+ Button` rimaste sui
// bottoni di `landing`, i «✓» battuti a mano dentro un TEXT.
//
// Tutte e cinque si vedono in un secondo affiancando QUESTA lista alla stessa
// lista letta dal lato Figma. Il confronto e' fra due sequenze di stringhe: non
// serve nessun join fra nodi ed elementi, che e' la ragione per cui il diff a
// blocchi non basta (accende l'antialiasing di ogni glifo e non dice che cosa
// c'e' scritto).
//
// USO
//   node tools/gate/testi_kit.mjs <percorso della pagina nel kit> [larghezza]
//   node tools/gate/testi_kit.mjs pages/posteit-area/private/myposte/index.shtml 768
// Stampa un array JSON di stringhe.
//
// PROTOCOLLO: e' quello di `sonda_dom.mjs` — `preparaPagina` (loading=eager PRIMA
// del parse + segnaposto esterni serviti in locale) e NIENTE scroll. Si salta cio'
// che il kit non RENDE: `.sr-only`, `display:none`, scatola nulla — cioe' la
// regola dell'ancora applicata agli stati, non alle classi.
import { spawn, execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { trovaChromium } from './chromium.mjs';
import { preparaPagina, attendiImmagini } from './eager.mjs';

const ROOT = new URL('../..', import.meta.url).pathname;
const KIT = join(ROOT, 'kit_posteit_current');
const PAGINA = process.argv[2];
const W = Number(process.argv[3] || 1334);
if (!PAGINA) {
  console.error('uso: node tools/gate/testi_kit.mjs <pagina.shtml> [larghezza]');
  process.exit(2);
}
const PORTA = Number(process.env.PORTA || 8911);
// il file assemblato si chiama `__*`: e' un artefatto di misura, e `.gitignore`
// chiude la classe (tre volte artefatti simili sono finiti in un commit)
const slug = '__testi.html';

execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), PAGINA, slug], { cwd: ROOT });
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' });
try {
  await new Promise(r => setTimeout(r, 900));
  const { chromium } = await import('playwright-core');
  const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] });
  try {
    const pg = await b.newPage({ viewport: { width: W, height: 1000 }, deviceScaleFactor: 1 });
    await preparaPagina(pg);
    await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle' });
    await attendiImmagini(pg);
    const testi = await pg.evaluate(() => {
      const out = [];
      const radice = document.querySelector('main') || document.body;
      const it = document.createTreeWalker(radice, NodeFilter.SHOW_TEXT);
      let n;
      while ((n = it.nextNode())) {
        const s = n.textContent.replace(/\s+/g, ' ').trim();
        if (!s) continue;
        const p = n.parentElement;
        if (!p || p.closest('.sr-only') || getComputedStyle(p).display === 'none') continue;
        const r = p.getBoundingClientRect();
        if (r.width === 0 && r.height === 0) continue;
        out.push(s);
      }
      return out;
    });
    console.log(JSON.stringify(testi));
  } finally {
    await b.close();
  }
} finally {
  srv.kill();
}
