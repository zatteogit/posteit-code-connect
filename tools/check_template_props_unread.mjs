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
// ⚠ DUE FALSI POSITIVI NOTI, e vanno tolti prima di leggere l'elenco.
// 1) LETTURA INDIRETTA. Un template può leggere le property con un helper —
//    `function swapName(p) { return instance.getInstanceSwap(p) }` in
//    `pattern-card-appointment-office` — e allora l'argomento non è una
//    stringa letterale e la regex non lo vede. Accusava tre `Icon N Type` già
//    lette. Rimedio: se il file contiene un getter sul ricevente con argomento
//    NON letterale, il file si dichiara «a lettura indiretta» e non si accusa —
//    meglio un silenzio dichiarato che tre righe false.
// 2) LETTURA SUL FIGLIO. `card-trendy-stretch` non legge il proprio `theme`:
//    lo prende dai `metadata.props` dell'istanza figlia, che è la fonte unica.
//    Questo il controllo non lo distingue, e resta da leggere a mano.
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
const indiretti = []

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

  // lettura indiretta: getter sul ricevente con argomento non letterale
  const reIndiretta = new RegExp(
    `\\b${self}\\.get(?:String|Boolean|Enum|InstanceSwap|Slot|PropertyValue)\\s*\\(\\s*[^'"\\s)]`,
  )
  if (reIndiretta.test(src)) {
    indiretti.push(relative(ROOT, file))
    continue
  }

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
if (indiretti.length)
  console.log(`saltati per lettura indiretta (helper con argomento variabile): ${indiretti.length} — ${indiretti.join(', ')}`)
console.log('Censimento, non cancello: va letto a mano. Vedi la nota in testa al file.')
