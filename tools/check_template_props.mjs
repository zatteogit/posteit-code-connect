// Confronta le property LETTE dai template Code Connect con quelle DICHIARATE
// dai componenti Figma.
//
// Perché esiste: il 05/08 il template dell'header leggeva `getEnum('state', …)`,
// una property che sul componente non esiste più dal 31/07. `getEnum` restituiva
// `undefined` per ogni variante e mezzo markup non veniva emesso. Né
// `npx figma connect parse` né `npx tsc --noEmit` lo vedono — il primo controlla
// la forma del file, il secondo tratta i nomi di property come stringhe.
// Il difetto è invisibile finché qualcuno non apre il file: questo lo rende un
// controllo.
//
// USO, in due passi (serve Figma per il secondo lato del confronto):
//   1) esegui `tools/dump_component_props.js` con `use_figma` sul file della
//      libreria e salva il risultato in `scratchpad/component-props.json`;
//   2) node tools/check_template_props.mjs scratchpad/component-props.json
//
// Esce 1 se trova property lette e non dichiarate.

import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'

const ROOT = new URL('..', import.meta.url).pathname
const CC = join(ROOT, 'code-connect')

function walk(dir) {
  const out = []
  for (const name of readdirSync(dir)) {
    const p = join(dir, name)
    if (statSync(p).isDirectory()) out.push(...walk(p))
    else if (name.endsWith('.figma.ts')) out.push(p)
  }
  return out
}

// `instance.getString('Label Text')`, `.getEnum('Size', {…})`, `getBoolean`,
// `getInstanceSwap`, `getSlot`. Il nome è sempre il primo argomento, stringa
// letterale.
//
// ⚠ IL RICEVENTE CONTA. Un template legge le property del PROPRIO componente su
// `figma.selectedInstance`, ma legge anche quelle dei figli sulle istanze
// risolte con `findConnectedInstance` — `link.getString('Label Text')` in
// `card-simple-icon` chiede a `link/default`, che quella property ce l'ha.
// Confrontare tutte le letture con le property del componente esterno produce
// difetti inventati: è stato il secondo falso positivo di questo strumento, e
// il più insidioso, perché la riga incriminata *sembra* giusta fuori contesto.
// Quindi: si controllano solo le letture sul ricevente dichiarato
// `= figma.selectedInstance`; quelle sui figli si contano a parte, perché per
// verificarle servirebbe risolvere di quale componente sono istanza.
const RE_SELF = /(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=\s*figma\.selectedInstance\b/
const reGet = (self) =>
  new RegExp(`\\b${self}\\.get(String|Boolean|Enum|InstanceSwap|Slot)\\s*\\(\\s*['"]([^'"]+)['"]`, 'g')
const RE_GET_ANY = /\b([A-Za-z_$][\w$]*)\.get(String|Boolean|Enum|InstanceSwap|Slot)\s*\(\s*['"]([^'"]+)['"]/g
const RE_URL = /^\/\/\s*url=.*?[?&]node-id=([\w-]+)/m
const RE_FILEKEY = /figma\.com\/design\/([A-Za-z0-9]+)\//

// ⚠ I COMMENTI VANNO TOLTI PRIMA DI CERCARE. In questi template le note
// spiegano spesso il difetto *citandolo* — `header.figma.ts` racconta di aver
// letto `getEnum('state', …)` prima della riscrittura — e senza questo filtro
// lo strumento riporta come difetto la prosa che lo descrive. È il primo falso
// positivo che ha prodotto, trovato mutando l'ingresso: un controllo va provato
// su un caso che DEVE risultare pulito, non solo su uno che deve fallire.
// Tolgo le righe che iniziano con `//` (lo stile di questo repo) e i blocchi
// `/* */`; i commenti in coda a una riga di codice restano, e non fanno danno
// perché per produrre un falso positivo dovrebbero contenere una chiamata
// completa.
function senzaCommenti(src) {
  return src
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .split('\n')
    .filter((r) => !/^\s*\/\//.test(r))
    .join('\n')
}
const dumpPath = process.argv[2]
if (!dumpPath) {
  console.error('uso: node tools/check_template_props.mjs <component-props.json>')
  process.exit(2)
}
const dump = JSON.parse(readFileSync(dumpPath, 'utf8'))
// il dump è { fileKey: { "1:2": ["Prop", …] } } oppure { "1:2": [...] } per un solo file
const perFile = dump.props ? dump.props : dump

const problemi = []
const dichiarati = []   // nodo assente MA dichiarato in testa al template
const senzaDump = []
let controllati = 0
let suFigli = 0

for (const file of walk(CC)) {
  const raw = readFileSync(file, 'utf8')
  const src = senzaCommenti(raw)
  // l'intestazione `// url=` e' un commento: si legge dal sorgente grezzo
  const mUrl = raw.match(RE_URL)
  const mKey = raw.match(RE_FILEKEY)
  if (!mUrl || !mKey) continue
  const nodeId = mUrl[1].replace('-', ':')
  const fileKey = mKey[1]
  const tabella = perFile[fileKey]
  if (!tabella) {
    // un id che non risolve puo' essere semplicemente di un altro file: la
    // chiave del censimento e' il fileKey, non il node-id da solo.
    senzaDump.push({ file: relative(ROOT, file), fileKey })
    continue
  }
  const dichiarate = tabella[nodeId]
  if (!dichiarate) {
    // UN PROBLEMA DICHIARATO NASCONDE QUELLI VERI (04/09). Quattro template
    // puntano a un id morto per una ragione scritta in testa al file — il
    // carosello `slick-h-scroll` non e' un componente ma una ricetta di
    // composizione — e finche' il gate li conta come problemi, «PROBLEMI: 4» e'
    // rumore permanente in cui il prossimo drift vero passa inosservato. Il
    // marcatore rende la dichiarazione LEGGIBILE DALLO STRUMENTO: e' la stessa
    // regola gia' pagata sul grigio «Crescere sostenibili», dove un valore
    // deliberato senza dichiarazione era stato ripristinato dal primo cancello
    // che passava.
    if (/\/\/\s*cc-gate:\s*nodo-assente-dichiarato/.test(raw)) {
      dichiarati.push({ file: relative(ROOT, file), nodeId })
      continue
    }
    problemi.push({ file: relative(ROOT, file), nodeId, tipo: 'NODO ASSENTE DAL DUMP' })
    continue
  }
  controllati++
  // le chiavi Figma sono "Nome#12:34": confronto sul nome, che e' cio' che il
  // template scrive
  const nomi = new Set(dichiarate.map((k) => k.split('#')[0]))
  const mSelf = src.match(RE_SELF)
  if (!mSelf) continue
  const self = mSelf[1]
  const lette = new Set()
  let m
  const re = reGet(self)
  while ((m = re.exec(src))) lette.add(m[2])
  // letture su istanze figlie: contate, non confrontate (v. nota sul ricevente)
  RE_GET_ANY.lastIndex = 0
  while ((m = RE_GET_ANY.exec(src))) if (m[1] !== self) suFigli++
  for (const p of lette) {
    if (!nomi.has(p)) {
      problemi.push({
        file: relative(ROOT, file),
        nodeId,
        tipo: 'PROPERTY LETTA MA NON DICHIARATA',
        property: p,
        dichiarate: [...nomi].sort(),
      })
    }
  }
}

console.log(`template confrontati: ${controllati} — letture su istanze figlie, non confrontate: ${suFigli}`)
if (senzaDump.length) {
  const keys = [...new Set(senzaDump.map((s) => s.fileKey))]
  console.log(`saltati (fileKey non nel dump): ${senzaDump.length} — ${keys.join(', ')}`)
}
if (dichiarati.length) {
  console.log(`nodi assenti DICHIARATI (marcatore «cc-gate: nodo-assente-dichiarato»): ${dichiarati.length}`)
  for (const d of dichiarati) console.log(`    ${d.file}  (node ${d.nodeId})`)
}
if (!problemi.length) {
  console.log('nessuna property letta e non dichiarata.')
  process.exit(0)
}
console.log(`\nPROBLEMI: ${problemi.length}`)
for (const p of problemi) {
  console.log(`\n  ${p.file}  (node ${p.nodeId})`)
  console.log(`    ${p.tipo}${p.property ? ': ' + JSON.stringify(p.property) : ''}`)
  if (p.dichiarate) console.log(`    dichiarate: ${p.dichiarate.join(', ') || '(nessuna)'}`)
}
process.exit(1)
