// CONTROLLO DI ACCORDO FRA I `getEnum` DEI TEMPLATE E GLI ASSI VARIANTE VIVI.
//
// PERCHE' ESISTE. `check_template_enums.mjs` fa la stessa domanda leggendo
// `scratchpad/component-props-ricco.json`, che si rigenera solo con
// `FIGMA_TOKEN` in ambiente. Senza il token quel gate NON tace: si tinge di
// rosso su ogni rinomina gia' recepita dai template, e uno che si legge come
// «hai rotto qualcosa» quando dice «la fotografia e' vecchia» e' inutile
// quanto uno verde. Questo controllo legge invece uno SNAPSHOT DEGLI ASSI
// (`scratchpad/cc/varianti-vive.txt`), che si rigenera dal Plugin API — cioe'
// dagli stessi strumenti con cui si lavora il file.
//
// FORMATO DELLO SNAPSHOT, una riga per component set:
//     <nodeId>=<asse>:<valore>,<valore>;<asse>:<valore>,...
// Si rigenera camminando le page e leggendo `componentPropertyDefinitions`
// dei COMPONENT_SET (v. la testa di `dump_component_props.js`).
//
// CHE COSA TROVA, e perche' ognuna e' un difetto silenzioso:
//   • CHIAVE MORTA  — il template mappa un valore che il set non ha piu':
//     `getEnum` restituisce `undefined`, e la classe non viene emessa MAI.
//     E' la firma gia' pagata con `Full Width At Xs` (27/08) e con `Is Link`
//     (28/08): il markup resta valido, quindi nessun `tsc` e nessun `parse`
//     se ne accorge.
//   • VALORE NON MAPPATO — il set ha un valore che il template non conosce:
//     stesso `undefined`, ma solo per le istanze che lo usano.
//   • ASSE ASSENTE — il template legge un `getEnum` su una property che nel
//     set non e' (piu') un asse variante.
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'

const SNAP = process.argv[2] || 'scratchpad/cc/varianti-vive.txt'
const vivi = {}
for (const riga of readFileSync(SNAP, 'utf8').trim().split('\n')) {
  if (!riga || riga.startsWith('#')) continue
  const i = riga.indexOf('=')
  const assi = {}
  for (const a of riga.slice(i + 1).split(';')) {
    const j = a.indexOf(':')
    assi[a.slice(0, j)] = a.slice(j + 1).split(',')
  }
  vivi[riga.slice(0, i)] = assi
}

const file = []
;(function w(d) { for (const e of readdirSync(d)) { const p = join(d, e)
  if (statSync(p).isDirectory()) w(p); else if (p.endsWith('.figma.ts')) file.push(p) } })('code-connect')

const problemi = [], senzaSnapshot = []
let suFigli = 0
for (const f of file.sort()) {
  const s = readFileSync(f, 'utf8')
  const m = s.match(/^\/\/ url=.*node-id=([0-9]+)-([0-9]+)/m)
  if (!m) continue
  const id = `${m[1]}:${m[2]}`
  const assi = vivi[id]
  // ⚠ Il RICEVENTE fa parte del predicato. `link.getEnum('Icon Position', …)` legge
  // la property di un'ISTANZA FIGLIA, non del set che il `// url=` indica:
  // confrontarla con gli assi del padre da' un «ASSE ASSENTE» che non esiste — sei
  // falsi positivi su quattordici alla prima corsa, e li ha smentiti il gate REST,
  // che quelle letture le dichiara saltate («letture su istanze figlie, non
  // confrontate»). Si confronta solo cio' che si legge su `instance`, e le altre si
  // contano e si dichiarano invece di sparire in silenzio.
  const re = /(\w+)\.getEnum\(\s*'([^']+)'\s*,\s*\{([\s\S]*?)\}\s*\)/g
  let g, letti = 0
  while ((g = re.exec(s))) {
    if (g[1] !== 'instance') { suFigli++; continue }
    letti++
    const prop = g[2]
    // ⚠ le chiavi si leggono dopo `{` o `,`, NON a inizio riga: un oggetto scritto
    // su una riga sola (`{ lg: 'lg', md: 'md' }`) darebbe una chiave mappata su
    // quattro, e il gate riporterebbe tre «valori non mappati» che non esistono.
    // ⚠ E i COMMENTI dentro la mappa vanno tolti prima: una chiave preceduta da
    // una riga `// …` non e' ne' a inizio stringa ne' subito dopo `,`/`{`, quindi
    // il predicato non la vede e la dichiara «non mappata» — due falsi positivi su
    // `atoms-social-icons`, dove `instagram` e `mail` sono mappate e commentate.
    // Terza calibrazione di questo stesso estrattore: le prime due erano l'inizio
    // riga e il ricevente.
    const corpo = g[3].replace(/^[ \t]*\/\/.*$/gm, '')
    const chiavi = [...corpo.matchAll(/(?:^|[,{])\s*'?([A-Za-z0-9_ %+.-]+?)'?\s*:/g)].map(x => x[1].trim())
    if (!assi) continue
    const opts = assi[prop]
    if (!opts) { problemi.push(`${f}  [${prop}]  ASSE ASSENTE nel set ${id} — assi vivi: ${Object.keys(assi).join(', ')}`); continue }
    const morte = chiavi.filter(k => !opts.includes(k))
    const nonMappati = opts.filter(o => !chiavi.includes(o))
    if (morte.length) problemi.push(`${f}  [${prop}]  CHIAVI MORTE: ${morte.join(', ')} — vivi: ${opts.join(', ')}`)
    if (nonMappati.length) problemi.push(`${f}  [${prop}]  VALORI NON MAPPATI: ${nonMappati.join(', ')} — mappati: ${chiavi.join(', ')}`)
  }
  if (letti && !assi) senzaSnapshot.push(`${f}  (nodo ${id}: nessun asse variante nello snapshot — o non e' un set, o non risolve piu')`)
}

console.log(`template con url: ${file.length}, set nello snapshot: ${Object.keys(vivi).length} — letture su istanze figlie, non confrontate: ${suFigli}`)
if (senzaSnapshot.length) { console.log(`\nSENZA ASSI NELLO SNAPSHOT: ${senzaSnapshot.length}`); for (const x of senzaSnapshot) console.log('  ' + x) }
console.log(`\nPROBLEMI: ${problemi.length}`)
for (const p of problemi) console.log('  ' + p)
process.exit(problemi.length ? 1 : 0)
