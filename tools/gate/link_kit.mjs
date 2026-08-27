// I `.btn-link` RESI di ogni pagina del kit, in ordine di DOM, per banda.
//
// PERCHE' ESISTE (27/08). La property di testo di `link/default` e' stata rifatta
// dall'utente, e rifare una property AZZERA l'override su ogni istanza: ~130
// etichette tornate al default «Link». La fonte da cui si ripristinano non e'
// la memoria ne' un diario — e' il kit, che e' anche l'unica che rende la
// correzione verificabile.
//
// ANCORA (dalla descrizione del set): `.btn.btn-xs.btn-default.btn-link`,
// core.css:10322 — `.btn-link` azzera padding e raggio di `.btn-xs.btn-default`
// e fissa `height: 1.5rem`. Comprende `.stretched-link`.
// ⚠ NON si filtra per tag: la descrizione del set scrive `a.btn…`, ma il kit usa
// anche `<button>` — `collapsed show-more` (9+5 occorrenze) e `show-details`. E'
// la stessa lezione di `Is Link` (05/08): entrambi i tag sono di produzione, e 22
// combinazioni di classe su 23 rendono identiche. Con `a.` davanti, il censimento
// rispondeva ZERO su vol-01, documentale, glossario e gamma — che un'istanza ce
// l'hanno — senza fallire.
//
// Si legge il testo VISIBILE (niente `.sr-only`, niente scatola nulla), l'ordine
// e' quello del DOM, e si riporta anche se il link ha un'icona e da che lato:
// serve come secondo controllo del join, perche' `Icon Position` in Figma e'
// un'informazione indipendente dall'etichetta.
//
// USO
//   node tools/gate/link_kit.mjs                 # tutte le 50 pagine, 4 bande
//   node tools/gate/link_kit.mjs --pagine=profilo,bacheca
//   node tools/gate/link_kit.mjs --json=scratchpad/link-kit.json
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { execFileSync, spawn } from 'node:child_process';
import { preparaPagina, attendiImmagini } from './eager.mjs';
import { trovaChromium } from './chromium.mjs';

const ROOT = new URL('../..', import.meta.url).pathname;
const KIT = join(ROOT, 'kit_posteit_current');
const arg = (k, d) => (process.argv.find(a => a.startsWith(`--${k}=`)) || `=${d}`).split('=').slice(1).join('=');
const LARG = { xs: 414, sm: 768, md: 1024, lg: 1334 };
const PORTA = Number(arg('porta', 8912));
const JSONOUT = arg('json', '');
const SOLO = arg('pagine', '').split(',').filter(Boolean);

const mappa = readFileSync(join(ROOT, 'scratchpad/pagine.tsv'), 'utf8')
  .split('\n').filter(Boolean)
  .map(r => r.split('\t'))
  .filter(([slug]) => !SOLO.length || SOLO.includes(slug));

const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' });
const risultato = {};
try {
  await new Promise(r => setTimeout(r, 900));
  const { chromium } = await import('playwright-core');
  const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] });
  try {
    for (const [slug, percorso] of mappa) {
      const file = `__link_${slug}.html`;
      execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), percorso.replace(/^\//, ''), file], { cwd: ROOT });
      risultato[slug] = {};
      for (const [banda, w] of Object.entries(LARG)) {
        const pg = await b.newPage({ viewport: { width: w, height: 1000 }, deviceScaleFactor: 1 });
        await preparaPagina(pg);
        await pg.goto(`http://localhost:${PORTA}/${file}`, { waitUntil: 'networkidle' });
        await attendiImmagini(pg);
        risultato[slug][banda] = await pg.evaluate(() => {
          const radice = document.querySelector('main') || document.body;
          const out = [];
          for (const a of radice.querySelectorAll('.btn.btn-xs.btn-default.btn-link')) {
            const r = a.getBoundingClientRect();
            if (r.width === 0 && r.height === 0) continue;      // il kit non lo RENDE
            // ⚠ SOLO IL TESTO RESO. Un `.btn-link` del kit puo' contenere DUE span
            // (`data-obj="collapsed"` e `data-obj="in"`), di cui uno solo si vede, piu'
            // il `<title>` dentro l'<svg>, che non e' testo di pagina. Prendendo
            // `element.textContent` esce la concatenazione di tutti e tre: e' la
            // trappola gia' scritta — «il markup dice quale span esiste, il DOM quale
            // si vede». Si cammina sui nodi di testo e si scarta cio' che non rende.
            let txt = '';
            const it = document.createTreeWalker(a, NodeFilter.SHOW_TEXT);
            let nt;
            while ((nt = it.nextNode())) {
              const p = nt.parentElement;
              if (!p) continue;
              if (p.closest('svg') || p.closest('.sr-only') || p.closest('.icon')) continue;
              // un antenato spento (o a scatola nulla) fino al bottone stesso
              let vivo = true;
              for (let e = p; e && e !== a.parentElement; e = e.parentElement) {
                const s = getComputedStyle(e);
                if (s.display === 'none' || s.visibility === 'hidden') { vivo = false; break; }
                const r = e.getBoundingClientRect();
                if (r.width === 0 && r.height === 0) { vivo = false; break; }
              }
              if (vivo) txt += nt.textContent;
            }
            txt = txt.replace(/\s+/g, ' ').trim();
            const icona = a.querySelector('span.icon');
            let lato = null;
            if (icona) {
              const figli = [...a.childNodes].filter(n => n.nodeType !== 3 || n.textContent.trim());
              lato = figli.indexOf(icona) === 0 ? 'leading' : 'trailing';
            }
            const uso = icona ? (icona.querySelector('use') || {}) : {};
            out.push({ txt, tag: a.tagName.toLowerCase(), lato, icona: icona ? ((uso.getAttribute && uso.getAttribute('href')) || '').split('#')[1] || null : null,
                       x: Math.round(r.x), y: Math.round(r.y + window.scrollY) });
          }
          return out;
        });
        await pg.close();
      }
      const c = Object.entries(risultato[slug]).map(([k, v]) => `${k}:${v.length}`).join(' ');
      console.error(`${slug.padEnd(34)} ${c}`);
    }
  } finally { await b.close(); }
} finally { srv.kill(); }

if (JSONOUT) { writeFileSync(join(ROOT, JSONOUT), JSON.stringify(risultato, null, 1)); console.error('scritto ' + JSONOUT); }
else console.log(JSON.stringify(risultato));
