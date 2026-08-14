// Elenca le property DICHIARATE dai componenti Figma che nessun template legge.
//
// PERCHÉ ESISTE. `check_template_props.mjs` guarda in una direzione sola —
// property lette e non dichiarate — e quella direzione trova i template rimasti
// indietro *rompendosi*. Questa trova quelli rimasti indietro *tacendo*: una
// property aggiunta in Figma e mai letta non produce nessun errore, nessun
// markup rotto e nessuna riga rossa. Semplicemente il codice emesso ignora una
// capacità del componente, e nessuno se ne accorge finché non apre entrambi.
// Il 14/08 ha trovato così il `separator` di `main-pills` (una classe vera del
// kit, `core.css:6677`) e i tre `content-pattern` degli abstract, che sono la
// sagoma azzurra segnalata dall'utente il 13/08.
//
// ⚠ NON OGNI RIGA È UN DIFETTO, e questo controllo non può deciderlo. Ci sono
// property che un template HTML non ha modo di rendere — `Focus Ring` è la
// pseudo-classe `:focus`, non una classe — e vanno lasciate stare. Per questo
// esce sempre 0: è un censimento, non un cancello. La riga da guardare è quella
// in cui la property ha una CLASSE nel kit.
//
// USO:
//   FIGMA_TOKEN=figd_… node tools/dump_component_props_rest.mjs
//   node tools/check_template_props_unread.mjs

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

function senzaCommenti(src) {
  return src
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .split('\n')
    .filter((r) => !/^\s*\/\//.test(r))
    .join('\n')
}

let totale = 0
const righe = []

for (const file of walk(CC)) {
  const raw = readFileSync(file, 'utf8')
  const src = senzaCommenti(raw)
  const url = raw.match(/^\/\/\s*url=(\S+)/m)?.[1]
  if (!url) continue
  const fileKey = url.match(/\/(?:design|file)\/([A-Za-z0-9]+)\//)?.[1]
  const nid = url.match(/node-id=(\d+)[-:](\d+)/)
  if (!fileKey || !nid) continue
  const nodo = ricco[fileKey]?.[`${nid[1]}:${nid[2]}`]
  if (!nodo) continue
  const self = src.match(/(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=\s*figma\.selectedInstance\b/)?.[1]
  if (!self) continue

  const lette = new Set()
  const re = new RegExp(
    `\\b${self}\\.get(?:String|Boolean|Enum|InstanceSwap|Slot|PropertyValue)\\s*\\(\\s*['"]([^'"]+)['"]`,
    'g',
  )
  let m
  while ((m = re.exec(src))) lette.add(m[1])

  // le property omonime con id diversi si contano una volta sola: la
  // duplicazione e' un difetto del set, non del template, e ha un suo rigo
  const nomi = [...new Set(Object.keys(nodo.props).map((k) => k.split('#')[0]))]
  const nonLette = nomi.filter((n) => !lette.has(n))
  if (nonLette.length) {
    totale += nonLette.length
    righe.push({ file: relative(ROOT, file), nome: nodo.name, nonLette })
  }
}

for (const r of righe) {
  console.log(`${r.file}\n    ${r.nome} — non lette: ${r.nonLette.join(', ')}`)
}
console.log(`\nproperty dichiarate e mai lette: ${totale}, su ${righe.length} template.`)
console.log('Censimento, non cancello: va letto a mano. Vedi la nota in testa al file.')
