// Rigenera `scratchpad/component-props.json` — il secondo termine del confronto
// di `check_template_props.mjs` — leggendolo dalla REST di Figma invece che
// incollando `tools/dump_component_props.js` dentro `use_figma`.
//
// PERCHÉ ESISTE. Il dump è una fotografia, e una fotografia invecchia: il 14/08
// quello in repo era dell'8 e nel frattempo erano cambiati un asse enum su
// diciotto famiglie, una property di bottone e sei component set. Finché
// rigenerarlo richiedeva Figma aperto, un plugin e un copia-incolla, il modo
// più comodo di eseguire il controllo era eseguirlo sui numeri di ieri — che è
// esattamente il difetto contro cui il controllo esiste. Con la REST è un
// comando, e un comando si mette in fondo al giro.
//
// La REST dà `componentPropertyDefinitions` su COMPONENT_SET e COMPONENT: gli
// stessi dati del Plugin API, in sola lettura e senza il file aperto.
//
// USO:
//   FIGMA_TOKEN=figd_… node tools/dump_component_props_rest.mjs
//
// Scrive due file:
//   scratchpad/component-props.json        nomi soltanto — il formato che
//                                          check_template_props.mjs si aspetta
//   scratchpad/component-props-ricco.json  + tipo, opzioni di variante e nome
//                                          del componente: è ciò che serve a
//                                          check_template_enums.mjs, che sui
//                                          soli nomi non potrebbe lavorare.
//
// I bersagli non sono un elenco scritto a mano: si leggono dai `// url=` dei
// template, quindi il dump copre per costruzione tutto ciò che il codice cita,
// su TUTTI i fileKey (la libreria e quella delle icone). Gli id che non
// risolvono non compaiono: sono i template senza componente, e li nomina
// `check_template_props.mjs` con «NODO ASSENTE DAL DUMP».

import { readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const TOKEN = process.env.FIGMA_TOKEN
if (!TOKEN) {
  console.error('serve FIGMA_TOKEN nell\'ambiente (token REST di Figma, sola lettura)')
  process.exit(2)
}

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

// I bersagli, letti dall'intestazione dei template.
const perFileKey = {}
for (const file of walk(CC)) {
  const raw = readFileSync(file, 'utf8')
  const url = raw.match(/^\/\/\s*url=(\S+)/m)?.[1]
  if (!url) continue
  const fileKey = url.match(/\/(?:design|file)\/([A-Za-z0-9]+)\//)?.[1]
  const nid = url.match(/node-id=(\d+)[-:](\d+)/)
  if (!fileKey || !nid) continue
  ;(perFileKey[fileKey] ??= new Set()).add(`${nid[1]}:${nid[2]}`)
}

const props = {}
const ricco = {}
let risolti = 0
let mancanti = 0

for (const [fileKey, set] of Object.entries(perFileKey)) {
  const ids = [...set]
  props[fileKey] = {}
  ricco[fileKey] = {}
  // a lotti: la query sta in un URL, e un lotto grande lo fa scoppiare
  for (let i = 0; i < ids.length; i += 40) {
    const lotto = ids.slice(i, i + 40)
    const res = await fetch(
      `https://api.figma.com/v1/files/${fileKey}/nodes?ids=${lotto.join(',')}&depth=1`,
      { headers: { 'X-Figma-Token': TOKEN } },
    )
    if (!res.ok) {
      console.error(`HTTP ${res.status} su ${fileKey}: ${(await res.text()).slice(0, 300)}`)
      process.exit(1)
    }
    const j = await res.json()
    for (const id of lotto) {
      const doc = j.nodes?.[id]?.document
      if (!doc) { mancanti++; continue }
      risolti++
      const defs = doc.componentPropertyDefinitions ?? {}
      props[fileKey][id] = Object.keys(defs)
      ricco[fileKey][id] = {
        name: doc.name,
        type: doc.type,
        props: Object.fromEntries(
          Object.entries(defs).map(([k, v]) => [k, { type: v.type, options: v.variantOptions ?? null }]),
        ),
      }
    }
    process.stderr.write('.')
  }
}
process.stderr.write('\n')

const nota =
  'Dump delle property DICHIARATE dai componenti citati dai template Code Connect. ' +
  'Prodotto da tools/dump_component_props_rest.mjs sui fileKey letti dalle intestazioni `// url=`. ' +
  'Rigenerare NELLO STESSO COMMIT di ogni cambio di property in Figma: un controllo che confronta ' +
  'il codice con una fotografia invecchia con la fotografia. Gli id che non compaiono qui sono ' +
  'quelli che Figma non risolve piu\', e li nomina check_template_props.mjs.'

writeFileSync(join(ROOT, 'scratchpad/component-props.json'), JSON.stringify({ _nota: nota, props }, null, 1) + '\n')
writeFileSync(join(ROOT, 'scratchpad/component-props-ricco.json'), JSON.stringify(ricco, null, 1) + '\n')

console.log(`bersagli risolti: ${risolti} — non risolti: ${mancanti}`)
for (const [k, v] of Object.entries(props)) console.log(`  ${k}: ${Object.keys(v).length}`)
