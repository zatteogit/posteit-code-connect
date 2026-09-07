// Confronta i VALORI degli enum letti dai template con le varianti DICHIARATE
// dai componenti Figma — e il metodo di lettura col tipo della property.
//
// PERCHÉ ESISTE, e perché non basta `check_template_props.mjs`. Quello confronta
// i NOMI: dice se il template legge una property che non c'è. Ma un `getEnum`
// sbaglia in altri due modi, che i nomi non vedono:
//
//   1) VARIANTE VIVA NON MAPPATA. `getEnum` su un valore assente dalla mappa
//      restituisce `undefined`, e da lì in poi il markup esce rotto o mutilato
//      *in silenzio*. È il difetto trovato il 14/08 su nove famiglie: le
//      varianti erano state aggiunte in Figma dopo la scrittura del template
//      (`arrow-large` sulle liste, `disabled` sull'item di paginazione,
//      `basic` su main-pills, `mail` sulle social) e nessuno dei due gate le
//      vedeva.
//   2) CHIAVE MORTA. La mappa elenca un valore che il set non ha più: non
//      rompe niente a runtime — quel valore non può arrivare — ma è una
//      dichiarazione falsa sul componente, e chi legge il template conta bande
//      che non esistono. È la traccia del collasso degli assi responsive del
//      06/08 (`md`/`lg` rimasti dove il set fa ora `xs | sm`).
//
// E il metodo: `getBoolean` su una property VARIANT non legge niente. In questo
// file l'`error` dei due toggle è una VARIANT coi valori stringa `true`/`false`,
// e con `getBoolean` la classe `has-error` non veniva emessa mai.
//
// ⚠ SI CONTROLLA SOLO IL RICEVENTE DICHIARATO `= figma.selectedInstance`, per
// la stessa ragione scritta in check_template_props.mjs: le letture sulle
// istanze figlie interrogano ALTRI componenti, e confrontarle con le property
// di questo produce difetti inventati.
//
// USO, in due passi:
//   1) FIGMA_TOKEN=figd_… node tools/dump_component_props_rest.mjs
//   2) node tools/check_template_enums.mjs
//
// Esce 1 se trova drift.

import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'

const ROOT = new URL('..', import.meta.url).pathname
const CC = join(ROOT, 'code-connect')
const DUMP = process.argv[2] ?? join(ROOT, 'scratchpad/component-props-ricco.json')

let ricco
try {
  ricco = JSON.parse(readFileSync(DUMP, 'utf8'))
} catch {
  console.error(`manca ${relative(ROOT, DUMP)} — rigeneralo con tools/dump_component_props_rest.mjs`)
  process.exit(2)
}

function walk(dir) {
  const out = []
  for (const name of readdirSync(dir)) {
    const p = join(dir, name)
    if (statSync(p).isDirectory()) out.push(...walk(p))
    else if (name.endsWith('.figma.ts')) out.push(p)
  }
  return out
}

// ⚠ I COMMENTI VANNO TOLTI PRIMA DI CERCARE: in questi template le note citano
// spesso il difetto che descrivono. Stessa ragione, stesso filtro dell'altro
// controllo — è il primo falso positivo che entrambi hanno prodotto.
function senzaCommenti(src) {
  return src
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .split('\n')
    .filter((r) => !/^\s*\/\//.test(r))
    .join('\n')
}

// Le chiavi di PRIMO livello dell'oggetto letterale che segue una posizione.
// Non è una regex sulle righe: le mappe contengono oggetti e template annidati,
// e contare le virgole a profondità zero è l'unico modo di non prendere le
// chiavi di un oggetto interno.
function chiaviOggetto(src, da) {
  const apre = src.indexOf('{', da)
  if (apre < 0) return null
  let prof = 0
  let corpo = ''
  for (let i = apre; i < src.length; i++) {
    const c = src[i]
    if (c === '{') prof++
    else if (c === '}') { prof--; if (!prof) break }
    corpo += c
  }
  corpo = corpo.slice(1)
  const chiavi = []
  let liv = 0
  let cur = ''
  let str = null
  for (const c of corpo) {
    if (str) { if (c === str) str = null; cur += c; continue }
    if (c === '"' || c === "'" || c === '`') { str = c; cur += c; continue }
    if ('{[('.includes(c)) liv++
    if ('}])'.includes(c)) liv--
    if (c === ',' && liv === 0) { chiavi.push(cur); cur = '' } else cur += c
  }
  chiavi.push(cur)
  return chiavi.map((k) => k.split(':')[0].trim().replace(/^['"`]|['"`]$/g, '')).filter(Boolean)
}

const ATTESO = {
  Enum: 'VARIANT',
  Boolean: 'BOOLEAN',
  String: 'TEXT',
  InstanceSwap: 'INSTANCE_SWAP',
  Slot: 'SLOT',
}

const problemi = []
const dichiaratiValore = []
let controllati = 0

// ⚠ Legge la stessa dichiarazione di `check_template_variants.mjs`. I due gate
// rispondono alla stessa domanda da due fotografie diverse (questo dal dump REST,
// l'altro dal Plugin API): una dichiarazione letta da uno solo dei due lascia
// l'altro rosso, e un rosso permanente e' rumore in cui il prossimo drift vero
// passa inosservato — la stessa ragione per cui il marcatore esiste.
//   // cc-gate: valore-non-mappato-dichiarato: <Asse>=<valore>[,<valore>]
function valoriDichiarati(raw) {
  const out = {}
  for (const d of raw.matchAll(/\/\/\s*cc-gate:\s*valore-non-mappato-dichiarato:\s*([^\n]+)/g)) {
    for (const coppia of d[1].split(/\s+/)) {
      const j = coppia.indexOf('=')
      if (j < 0) continue
      const a = coppia.slice(0, j).trim()
      ;(out[a] = out[a] || new Set())
      for (const val of coppia.slice(j + 1).split(',')) out[a].add(val.trim())
    }
  }
  return out
}

for (const file of walk(CC)) {
  const raw = readFileSync(file, 'utf8')
  const src = senzaCommenti(raw)
  const senzaAncora = valoriDichiarati(raw)
  const url = raw.match(/^\/\/\s*url=(\S+)/m)?.[1]
  if (!url) continue
  const fileKey = url.match(/\/(?:design|file)\/([A-Za-z0-9]+)\//)?.[1]
  const nid = url.match(/node-id=(\d+)[-:](\d+)/)
  if (!fileKey || !nid) continue
  const nodo = ricco[fileKey]?.[`${nid[1]}:${nid[2]}`]
  if (!nodo) continue // nodo assente dal dump: lo nomina l'altro controllo
  const self = src.match(/(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=\s*figma\.selectedInstance\b/)?.[1]
  if (!self) continue
  controllati++

  // le chiavi Figma sono "Nome#12:34": il template scrive il nome
  const perNome = {}
  for (const [k, v] of Object.entries(nodo.props)) perNome[k.split('#')[0]] = v

  const re = new RegExp(`\\b${self}\\.get(Enum|Boolean|String|InstanceSwap|Slot)\\s*\\(\\s*['"]([^'"]+)['"]`, 'g')
  let m
  while ((m = re.exec(src))) {
    const [, metodo, prop] = m
    const d = perNome[prop]
    if (!d) continue // property inesistente: la nomina check_template_props.mjs
    if (d.type !== ATTESO[metodo])
      problemi.push({ file, prop, tipo: 'METODO SBAGLIATO', msg: `get${metodo} su una property ${d.type}` })
    if (metodo === 'Enum' && d.type === 'VARIANT') {
      const chiavi = chiaviOggetto(src, m.index + m[0].length) ?? []
      const opzioni = d.options ?? []
      const dich = senzaAncora[prop] ?? new Set()
      const nonMappateTutte = opzioni.filter((o) => !chiavi.includes(o))
      const nonMappate = nonMappateTutte.filter((o) => !dich.has(o))
      for (const o of nonMappateTutte) if (dich.has(o)) dichiaratiValore.push(`${file}  [${prop}] ${o}`)
      const morte = chiavi.filter((k) => !opzioni.includes(k))
      if (nonMappate.length || morte.length)
        problemi.push({ file, prop, tipo: 'ENUM', nonMappate, morte, opzioni })
    }
  }
}

console.log(`template confrontati: ${controllati}`)
if (dichiaratiValore.length) {
  console.log(`valori d'asse senza ancora DICHIARATI (marcatore «cc-gate: valore-non-mappato-dichiarato»): ${dichiaratiValore.length}`)
  for (const x of dichiaratiValore) console.log(`    ${relative(ROOT, x.split('  [')[0])}  [${x.split('  [')[1]}`)
}
if (!problemi.length) {
  console.log('nessun drift fra enum del codice e varianti di Figma.')
  process.exit(0)
}
console.log(`\nPROBLEMI: ${problemi.length}`)
for (const p of problemi) {
  console.log(`\n  ${relative(ROOT, p.file)}  [${p.prop}]  ${p.tipo}`)
  if (p.msg) console.log(`    ${p.msg}`)
  if (p.nonMappate?.length) console.log(`    VARIANTI VIVE NON MAPPATE (rendono undefined): ${p.nonMappate.join(', ')}`)
  if (p.morte?.length) console.log(`    CHIAVI MORTE (il set non le ha piu'): ${p.morte.join(', ')}`)
  if (p.opzioni) console.log(`    varianti vive: ${p.opzioni.join(', ')}`)
}
process.exit(1)
