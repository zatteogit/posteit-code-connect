// Copertura Code Connect: quali COMPONENT/COMPONENT_SET vivi nel file Figma
// NON hanno un template, e quali template puntano a un nodo che non e' (piu')
// un componente.
//
// PERCHE' ESISTE. `dump_component_props_rest.mjs` legge solo i bersagli che il
// codice cita: per costruzione non puo' accorgersi di un componente NUOVO, che
// e' esattamente il modo in cui la copertura si perde. Il censimento del 14/08
// era stato fatto a mano; questo lo rende un comando.
//
// USO:
//   FIGMA_TOKEN=figd_… node tools/copertura_cc.mjs [fileKey]
//
// METODO (e la trappola che lo governa): le pagine si leggono con
// `/v1/files/:key/nodes?ids=<pageId>` **senza `depth`**. Con `depth=6` il
// censimento del 14/08 perdeva nove componenti annidati piu' a fondo, e non
// falliva: rispondeva un numero plausibile.
//
// ⚠ Una fotografia di un file che qualcun altro sta scrivendo non e' un
// censimento: l'esito porta l'ora, e va riletto se nel frattempo si e'
// disegnato.

import { readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const TOKEN = process.env.FIGMA_TOKEN
if (!TOKEN) {
  console.error("serve FIGMA_TOKEN nell'ambiente (token REST di Figma, sola lettura)")
  process.exit(2)
}

const FILE_KEY = process.argv[2] || 'h5vaYJomRGgEPKXR1LsfYu'
const ROOT = new URL('..', import.meta.url).pathname
const CC = join(ROOT, 'code-connect')

function walkDir(dir) {
  const out = []
  for (const name of readdirSync(dir)) {
    const p = join(dir, name)
    if (statSync(p).isDirectory()) out.push(...walkDir(p))
    else if (name.endsWith('.figma.ts')) out.push(p)
  }
  return out
}

// ── bersagli citati dal codice ──────────────────────────────────────────────
const citati = new Map() // "id" -> percorso del template
for (const file of walkDir(CC)) {
  const raw = readFileSync(file, 'utf8')
  const url = raw.match(/^\/\/\s*url=(\S+)/m)?.[1]
  if (!url) continue
  const fileKey = url.match(/\/(?:design|file)\/([A-Za-z0-9]+)\//)?.[1]
  const nid = url.match(/node-id=(\d+)[-:](\d+)/)
  if (fileKey !== FILE_KEY || !nid) continue
  citati.set(`${nid[1]}:${nid[2]}`, file.slice(ROOT.length))
}

async function api(path) {
  const res = await fetch(`https://api.figma.com/v1${path}`, { headers: { 'X-Figma-Token': TOKEN } })
  if (!res.ok) {
    console.error(`HTTP ${res.status} su ${path}: ${(await res.text()).slice(0, 300)}`)
    process.exit(1)
  }
  return res.json()
}

// ── le pagine ───────────────────────────────────────────────────────────────
const testa = await api(`/files/${FILE_KEY}?depth=1`)
const pagine = (testa.document?.children ?? []).filter((n) => n.type === 'CANVAS')
if (!pagine.length) {
  console.error('nessuna pagina letta: il censimento si rifiuta invece di riportare zero')
  process.exit(1)
}

// ── camminata, una pagina alla volta, SENZA depth ───────────────────────────
const vivi = [] // {id, name, type, page}
let lette = 0
for (const p of pagine) {
  const j = await api(`/files/${FILE_KEY}/nodes?ids=${p.id}`)
  const doc = j.nodes?.[p.id]?.document
  if (!doc) {
    console.error(`pagina non letta: ${p.name} (${p.id}) — il totale sarebbe falso`)
    process.exit(1)
  }
  lette++
  const scendi = (n, dentroSet) => {
    if (n.type === 'COMPONENT_SET') {
      vivi.push({ id: n.id, name: n.name, type: n.type, page: p.name })
      for (const c of n.children ?? []) scendi(c, true)
      return
    }
    if (n.type === 'COMPONENT' && !dentroSet) {
      vivi.push({ id: n.id, name: n.name, type: n.type, page: p.name })
    }
    for (const c of n.children ?? []) scendi(c, false)
  }
  for (const c of doc.children ?? []) scendi(c, false)
  process.stderr.write('.')
}
process.stderr.write('\n')
if (lette !== pagine.length) {
  console.error(`lette ${lette} pagine su ${pagine.length}: mi rifiuto`)
  process.exit(1)
}

const idVivi = new Set(vivi.map((v) => v.id))
const scoperti = vivi.filter((v) => !citati.has(v.id))
const isArchivio = (v) => /^(?:\.|archive\b|archivio\b|backup\b)/i.test(v.page.trim())
// ⚠ LO STESSO PRINCIPIO DEL MARCATORE, DAL LATO FIGMA (12/09). Un set marcato
// «⛔ DEPRECATO» nel NOME e' un componente che sta per essere cancellato
// dall'interfaccia — `remove()` via script lascerebbe un ghost — e scrivergli un
// template Code Connect sarebbe il lavoro sbagliato. Contarlo fra gli scoperti
// produttivi mette nel gate un rosso su cui nessuno puo' agire, che e'
// esattamente cio' che la voce sotto dice di non fare. Restano STAMPATI, come
// gli archiviati: esclusi dal verdetto, non dalla vista.
const isDeprecato = (v) => /⛔|\bDEPRECAT[OAIE]\b/i.test(v.name || '')
const scopertiDeprecati = scoperti.filter((v) => !isArchivio(v) && isDeprecato(v))
const scopertiProduttivi = scoperti.filter((v) => !isArchivio(v) && !isDeprecato(v))
const scopertiArchivio = scoperti.filter(isArchivio)
const orfaniTutti = [...citati].filter(([id]) => !idVivi.has(id))
// ⚠ UN PROBLEMA DICHIARATO CHE IL GATE NON SA LEGGERE DEGRADA IL GATE (12/09).
// Tutti e sei gli orfani portavano gia' `// cc-gate: nodo-assente-dichiarato` —
// lo stesso marcatore che `check_template_props.mjs` legge dal 09/09 — e questo
// gate li contava lo stesso: un rosso permanente su cui nessuno puo' agire
// nasconde il prossimo orfano vero quanto un verde. I dichiarati restano
// STAMPATI, come gli scoperti in archivio: esclusi dal verdetto, non dalla vista.
const haMarcatore = (file) => {
  try {
    return /\/\/\s*cc-gate:\s*nodo-assente-dichiarato/.test(readFileSync(join(ROOT, file), 'utf8'))
  } catch {
    return false
  }
}
const orfaniDichiarati = orfaniTutti.filter(([, file]) => haMarcatore(file))
const orfani = orfaniTutti.filter(([, file]) => !haMarcatore(file))

const esito = {
  _nota:
    'Copertura Code Connect prodotta da tools/copertura_cc.mjs. «scopertiProduttivi» = componenti vivi ' +
    'senza template fuori dalle pagine di archivio; «scopertiArchivio» = componenti non mappati conservati ' +
    'solo in pagine il cui nome inizia con punto, archive, archivio o backup; «scopertiDeprecati» = set marcati ' +
    '⛔ nel nome, in attesa di cancellazione dall\'interfaccia, esclusi dal verdetto e non dalla vista; «orfani» = template che ' +
    'puntano a un nodo che non e\' piu\' un componente vivo sul fileKey, SENZA il marcatore ' +
    '«cc-gate: nodo-assente-dichiarato»; «orfaniDichiarati» = gli stessi, ma dichiarati nel template ' +
    'con la ragione, quindi esclusi dal verdetto e non dalla vista. Fotografia: se qualcuno sta ' +
    'disegnando nel file, va riletta.',
  fileKey: FILE_KEY,
  quando: new Date().toISOString(),
  pagine: pagine.length,
  vivi: vivi.length,
  citati: citati.size,
  coperturaProduttivaCompleta: scopertiProduttivi.length === 0 && orfani.length === 0,
  scoperti,
  scopertiProduttivi,
  scopertiArchivio,
  scopertiDeprecati,
  orfani: orfani.map(([id, file]) => ({ id, file })),
  orfaniDichiarati: orfaniDichiarati.map(([id, file]) => ({ id, file })),
}
writeFileSync(join(ROOT, 'scratchpad/copertura-cc.json'), JSON.stringify(esito, null, 1) + '\n')

console.log(`pagine: ${pagine.length} — componenti e set vivi: ${vivi.length} — citati dal codice: ${citati.size}`)
console.log(`SCOPERTI PRODUTTIVI (vivi senza template): ${scopertiProduttivi.length}`)
for (const s of scopertiProduttivi) console.log(`  ${s.page.padEnd(22)} ${s.id.padEnd(14)} ${s.name}`)
console.log(`SCOPERTI DEPRECATI (marcati ⛔ in Figma, da cancellare dall'interfaccia): ${scopertiDeprecati.length}`)
for (const s of scopertiDeprecati) console.log(`  ${s.page.padEnd(22)} ${s.id.padEnd(14)} ${s.name}`)
console.log(`SCOPERTI IN ARCHIVIO (censiti, esclusi dal gate produttivo): ${scopertiArchivio.length}`)
for (const s of scopertiArchivio) console.log(`  ${s.page.padEnd(22)} ${s.id.padEnd(14)} ${s.name}`)
console.log(`ORFANI DICHIARATI (marcatore «cc-gate: nodo-assente-dichiarato»): ${orfaniDichiarati.length}`)
for (const [id, file] of orfaniDichiarati) console.log(`  ${id.padEnd(14)} ${file}`)
console.log(`ORFANI (template senza componente vivo, NON dichiarati): ${orfani.length}`)
for (const [id, file] of orfani) console.log(`  ${id.padEnd(14)} ${file}`)
