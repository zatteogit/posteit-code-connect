// L'ULTIMO SETACCIO: il candidato ha la TAGLIA di quello che dice di essere?
//
// PERCHÉ ESISTE. `--dalle-descrizioni` è una fonte più debole dei template, e lo
// dichiara: una descrizione cita anche le classi dei FIGLI e dei parenti. Il
// risultato è che propone selettori che risolvono e discriminano benissimo — e
// puntano all'elemento sbagliato. `header` riceveva `.navbar-brand`, che è il
// **logo**; `.atom/user` riceveva `.navbar-wrap`, che è la barra intera.
//
// `--discrimina` non li può prendere: chiede se il selettore raccoglie UNA cosa,
// non se è LA cosa. La domanda che discrimina è un'altra e si misura: **il box
// del kit e la taglia della famiglia Figma si assomigliano?** Il logo dell'header
// fa 194×50 nel kit e la famiglia `header` in Figma fa 767×96 — non è una
// sfumatura, è un fattore quattro.
//
// SI CONFRONTANO ENTRAMBE LE DIMENSIONI, e la prima versione confrontava solo
// l'altezza. Sembrava la scelta giusta — nel kit la larghezza è quasi sempre
// quella del contenitore (45 famiglie su 62 sono fluide, misurato il 06/08) —
// ed è passata proprio sul caso che il setaccio doveva prendere: `header` con
// `.navbar-brand` ha kit h=50 e Figma h=52, perché **il logo è alto quanto la
// navbar a xs**. A smascherarlo è la larghezza: 194 contro 767.
//
// Confrontare anche la larghezza produce falsi SCARTI sui componenti fluidi —
// ed è il verso giusto dell'errore. Un falso scarto lascia una famiglia senza
// ancora, e si vede; un falso accetto scrive un'ancora sbagliata, che fa
// misurare l'elemento sbagliato per sempre e non si vede più. Si accetta solo
// se **entrambe** le dimensioni stanno nella soglia, e si riportano tutti e due
// i fattori perché i casi al limite restino leggibili.
//
// La soglia è larga di proposito: si cercano gli errori di FATTORE, non di pixel.
import { readFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'

const ROOT = new URL('..', import.meta.url).pathname.replace(/\/tools\/$/, '/')
const DUMPS = join(ROOT, 'scratchpad', 'gate')
const SOGLIA = Number((process.argv.find(a => a.startsWith('--fattore=')) || '').split('=')[1]) || 1.6

const fm = join(DUMPS, 'misure-figma-candidati.json')
if (!existsSync(fm)) { console.error(`Manca ${fm}: va prodotto con una lettura use_figma sulle famiglie candidate.`); process.exit(2) }
const figma = JSON.parse(readFileSync(fm, 'utf8')).misure
const disc = JSON.parse(readFileSync(join(DUMPS, 'discriminazione.json'), 'utf8'))

const dim = s => String(s).split(/[x×]/).map(Number)
const fatt = (a, b) => (a > 0 && b > 0) ? Math.max(a, b) / Math.min(a, b) : Infinity
const righe = []
for (const d of disc) {
  const mis = figma[d.famiglia]
  if (!mis || !d.firme || !d.firme.length) continue
  const [wKit, hKit] = dim(d.firme[0].box)
  // La famiglia puo' avere piu' taglie legittime (asse breakpoint): basta che UNA
  // si avvicini su entrambe le dimensioni. Chiedere che si avvicinino tutte
  // boccerebbe ogni famiglia responsive, che e' il contrario di quel che si vuole.
  const cand = mis.map(m => { const [w, h] = dim(m); return { w, h, fw: fatt(w, wKit), fh: fatt(h, hKit) } })
  const migliore = cand.reduce((a, b) => (Math.max(a.fw, a.fh) <= Math.max(b.fw, b.fh) ? a : b))
  righe.push({
    famiglia: d.famiglia, sel: d.sel,
    kit: `${wKit}×${hKit}`, fig: mis.join(' '),
    fw: Math.round(migliore.fw * 100) / 100, fh: Math.round(migliore.fh * 100) / 100,
    ok: migliore.fw <= SOGLIA && migliore.fh <= SOGLIA,
  })
}
righe.sort((a, b) => Math.max(a.fw, a.fh) - Math.max(b.fw, b.fh))
const ok = righe.filter(r => r.ok)
console.log(`\nTAGLIA — ${righe.length} candidati, soglia fattore ${SOGLIA} su ENTRAMBE le dimensioni\n`)
console.log(`  ${ok.length} plausibili, ${righe.length - ok.length} da scartare o guardare\n`)
for (const r of righe) {
  console.log(`  ${r.ok ? '✓' : '✗'} ${r.famiglia.padEnd(44)} kit ${r.kit.padStart(10)}  figma ${r.fig.padEnd(24)} fattori L${r.fw} A${r.fh}`)
  console.log(`      \`${r.sel}\``)
}
console.log(`\n  ⚠ L'altezza e' un segnale, non una prova: su un contenitore segue il contenuto,`)
console.log(`    e il contenuto dei due sistemi non e' lo stesso. Un ✗ vuol dire "quasi certamente`)
console.log(`    l'elemento sbagliato"; un ✓ vuol dire "non e' escluso", e resta da guardare.\n`)
