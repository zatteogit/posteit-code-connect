// Censimento fan-in: chi consuma ciascun COMPONENT_SET / COMPONENT locale, e
// quanto spesso dentro lo stesso genitore.
//
// PERCHÉ ESISTE. «Quante istanze ha X» confonde tre popolazioni diverse:
//   1. istanze totali (population grezza, comprende le sciolte su page);
//   2. genitori DISTINTI — l'arco del grafo componente→componente. Un'istanza
//      posata direttamente su una page non è un arco: non ha proprietario;
//   3. ripetizione dentro un solo genitore — un genitore con 8 istanze dentro
//      è una lista, un genitore con 1 istanza è un dettaglio implementativo.
// Confondere (2) con (3) è esattamente l'errore descritto nel CLAUDE.md di
// questo progetto («64 binding di una variabile non sono 64 istanze di un
// componente»): qui si separano per costruzione, non a posteriori.
//
// INPUT: scratchpad/gate/fanin-<slug-page>.json (uno per page, dump grezzo di
// use_figma) — e, se una page ha sforato il tetto di 20kb, le sue parti
// scratchpad/gate/fanin-<slug-page>.parteKdiN.json, fuse PRIMA di leggere,
// con la stessa guardia di unisci_geometria.mjs: un insieme di parti
// incompleto non produce un fuso silenzioso, fa fallire lo script.
//
// USO
//   node tools/gate/unisci_fanin.mjs
//     fonde le parti (se ce ne sono), scrive scratchpad/gate/fanin.txt
import { readFileSync, readdirSync, writeFileSync, unlinkSync, existsSync } from 'node:fs'
import { join } from 'node:path'

const ROOT = new URL('..', import.meta.url).pathname.replace(/\/tools\/$/, '/')
const DUMPS = join(ROOT, 'scratchpad', 'gate')

// ── 1. Fondere le parti, se presenti ────────────────────────────────────────
// Stessa logica di unisci_geometria.mjs: un fondiore che accetta un insieme
// incompleto è peggio di niente, perché produce l'identico artefatto
// plausibile-ma-corto che ha causato il problema (dump troncato letto come
// buono). Qui manca una parte → errore, il vecchio fuso (se c'è) resta.
{
  const RE = /^fanin-(.+)\.parte(\d+)di(\d+)\.json$/
  const perPage = new Map()
  for (const f of readdirSync(DUMPS)) {
    const m = RE.exec(f)
    if (!m) continue
    const [, page, quale, quante] = m
    if (!perPage.has(page)) perPage.set(page, [])
    perPage.get(page).push({ f, quale: Number(quale), quante: Number(quante) })
  }
  let erroriFusione = 0
  for (const [page, parti] of perPage) {
    const quante = parti[0].quante
    if (parti.some(p => p.quante !== quante)) {
      console.error(`✗ ${page}: parti da tagli diversi — non fondo`)
      erroriFusione++; continue
    }
    const trovate = new Set(parti.map(p => p.quale))
    const mancanti = []
    for (let k = 1; k <= quante; k++) if (!trovate.has(k)) mancanti.push(k)
    if (mancanti.length) {
      console.error(`✗ ${page}: mancano le parti ${mancanti.join(', ')} di ${quante} — NON fondo`)
      erroriFusione++; continue
    }
    const letti = parti.sort((a, b) => a.quale - b.quale).map(p => JSON.parse(readFileSync(join(DUMPS, p.f), 'utf8')))
    const base = letti[0]
    for (const d of letti.slice(1)) {
      if (d.pageId !== base.pageId) { console.error(`✗ ${page}: parti di page diverse`); erroriFusione++; continue }
    }
    // famiglie: solo la parte 1 le porta (per risparmiare byte); le istanze
    // si concatenano nell'ordine delle parti.
    const famiglie = base.famiglie || []
    const istanze = letti.flatMap(d => d.istanze)
    const attesiTotali = letti.reduce((s, d) => s + (d.attesi ?? d.istanze.length), 0)
    if (istanze.length !== attesiTotali) {
      console.error(`✗ ${page}: fuse ${istanze.length} istanze ma le parti ne dichiarano ${attesiTotali} — troncamento non rilevato`)
      erroriFusione++; continue
    }
    const fuso = {
      page: base.page, pageId: base.pageId,
      campiFamiglie: base.campiFamiglie || ['nome', 'id', 'tipo', 'nVarianti', 'ghost'],
      famiglie,
      campiIstanze: base.campiIstanze,
      istanze,
      totaleIstanzeTop: base.totaleIstanzeTop,
    }
    const dest = join(DUMPS, `fanin-${page}.json`)
    writeFileSync(dest, JSON.stringify(fuso))
    for (const p of parti) unlinkSync(join(DUMPS, p.f))
    console.log(`✓ ${page}: ${quante} parti fuse → ${istanze.length} istanze in fanin-${page}.json`)
  }
  if (erroriFusione) { console.error(`\n${erroriFusione} page con parti incomplete: fermo qui.`); process.exit(1) }
}

// ── 2. Leggere tutti i dump per-page ────────────────────────────────────────
const dumpFiles = readdirSync(DUMPS).filter(f => /^fanin-.+\.json$/.test(f) && !/\.parte\d+di\d+\.json$/.test(f))
if (!dumpFiles.length) { console.error('nessun dump fanin-*.json trovato'); process.exit(1) }

const pagine = dumpFiles.map(f => JSON.parse(readFileSync(join(DUMPS, f), 'utf8')))

// Guardia di completezza: ogni dump per-page dichiara `totaleIstanzeTop`,
// calcolato DENTRO lo script Figma dal vivo — indipendente da come poi il
// dump è stato trascritto su disco. Se il numero di record letti non torna,
// non è un errore del file Figma: è un errore di trascrizione (il rischio
// che questo stesso progetto chiama "ricucire a mano"), e va fermato qui,
// non propagato silenziosamente in un rapporto con meno istanze del vero.
let erroriCompletezza = 0
for (const p of pagine) {
  const n = (p.istanze || []).length
  if (p.totaleIstanzeTop !== undefined && n !== p.totaleIstanzeTop) {
    console.error(`✗ ${p.page}: ${n} istanze nel dump ma totaleIstanzeTop dichiara ${p.totaleIstanzeTop} — trascrizione incompleta, non fondo il rapporto`)
    erroriCompletezza++
  }
}
if (erroriCompletezza) { console.error(`\n${erroriCompletezza} page incomplete: rigenerare il dump, non correggerlo a mano.`); process.exit(1) }

// ── 3. Unire il grafo su TUTTE le page prima di contare ────────────────────
// Node: id → { nome, page (dove è DEFINITO), tipo, nVarianti, ghost,
//              genitori: Map(genitoreId -> {nome, count}), sciolte: Map(pageNome -> count) }
const nodi = new Map()
for (const p of pagine) {
  for (const [nome, id, tipo, nVarianti, ghost] of p.famiglie || []) {
    if (!nodi.has(id)) nodi.set(id, { nome, page: p.page, tipo, nVarianti, ghost: !!ghost, genitori: new Map(), sciolte: new Map(), remoti: false })
  }
}

// I remoti (icone/illustrazioni della library esterna) non sono componenti
// locali: si marcano a parte e non entrano nel censimento fan-in — sarebbe
// un fan-in del file sbagliato.
const remoti = new Map() // id -> {nome, count totale istanze}

for (const p of pagine) {
  for (const [childId, childName, childRemote, ownerKind, ownerId, ownerName] of p.istanze || []) {
    if (childId === null) continue // main non risolvibile (istanza rotta)
    if (childRemote) {
      if (!remoti.has(childId)) remoti.set(childId, { nome: childName, count: 0 })
      remoti.get(childId).count++
      continue
    }
    // Il figlio deve essere un nodo locale noto (definito su QUALCHE page).
    if (!nodi.has(childId)) {
      // Non dovrebbe succedere se le famiglie sono state censite ovunque:
      // si registra come nodo "fantasma" per non perdere il dato, con page
      // sconosciuta — segnala un buco nel censimento delle famiglie, non
      // un bug di questo script.
      nodi.set(childId, { nome: childName, page: '?', tipo: '?', nVarianti: '?', ghost: false, genitori: new Map(), sciolte: new Map(), remoti: false })
    }
    const nodo = nodi.get(childId)
    if (ownerKind === 'F') {
      if (!nodo.genitori.has(ownerId)) nodo.genitori.set(ownerId, { nome: ownerName, count: 0 })
      nodo.genitori.get(ownerId).count++
    } else if (ownerKind === 'P') {
      nodo.sciolte.set(ownerName, (nodo.sciolte.get(ownerName) || 0) + 1)
    }
    // 'U' (parent irraggiungibile) e 'D' (tetto di profondità) non sono né
    // un arco né una posa su page: si scartano dal conteggio ma si potrebbero
    // segnalare a parte se il numero fosse alto (vedi sotto).
  }
}

// ── 4. Classificare ──────────────────────────────────────────────────────
const righe = []
for (const [id, n] of nodi) {
  const nGenitori = n.genitori.size
  const totIstanzeGenitori = [...n.genitori.values()].reduce((s, g) => s + g.count, 0)
  const totSciolte = [...n.sciolte.values()].reduce((s, c) => s + c, 0)
  const totale = totIstanzeGenitori + totSciolte
  righe.push({ id, nome: n.nome, page: n.page, tipo: n.tipo, nVarianti: n.nVarianti, ghost: n.ghost,
    nGenitori, totale, totSciolte, genitori: n.genitori, sciolte: n.sciolte })
}

const fanin0 = righe.filter(r => r.nGenitori === 0 && r.totSciolte === 0)
const fanin1solo = righe.filter(r => r.nGenitori === 1 && [...r.genitori.values()][0].count === 1)
const fanin1ripetuto = righe.filter(r => r.nGenitori === 1 && [...r.genitori.values()][0].count > 1)
const faninAlto = righe.filter(r => r.nGenitori >= 2).sort((a, b) => b.nGenitori - a.nGenitori || b.totale - a.totale)

// Righe con genitori==0 ma sciolte>0: nessun arco, ma non sono "senza
// consumatori" — sono sciolte su page. Si contano a parte, non in fanin0.
const soloSciolte = righe.filter(r => r.nGenitori === 0 && r.totSciolte > 0)

// ── 5. Report ────────────────────────────────────────────────────────────
const L = []
const fam = r => `${r.nome}  [${r.page}, ${r.tipo}${r.tipo === 'S' ? `×${r.nVarianti}` : ''}${r.ghost ? ', GHOST' : ''}]`

L.push('CENSIMENTO FAN-IN — UI Library Poste.it (h5vaYJomRGgEPKXR1LsfYu)')
L.push('generato da tools/gate/unisci_fanin.mjs, ' + new Date().toISOString())
L.push('')
L.push(`Page censite: ${pagine.map(p => p.page).sort().join(', ')}`)
L.push(`Componenti locali (COMPONENT_SET/COMPONENT non-variante): ${nodi.size}`)
L.push(`Componenti remoti referenziati (library esterna, non censiti come nodi): ${remoti.size}, istanze totali remote: ${[...remoti.values()].reduce((s, r) => s + r.count, 0)}`)
L.push('')
L.push('Le quattro classi del mandato (fan-in = numero di GENITORI DISTINTI, cioè')
L.push('archi componente→componente; un\'istanza sciolta su page non è un arco):')
L.push(`  fan-in 0 (nessun consumatore, né componente né page)........ ${fanin0.length}`)
L.push(`  fan-in 1, 1 sola istanza nel genitore (candidati)............ ${fanin1solo.length}`)
L.push(`  fan-in 1, ripetuto N volte nel genitore (liste)............... ${fanin1ripetuto.length}`)
L.push(`  fan-in alto (2+ genitori distinti)............................. ${faninAlto.length}`)
L.push(`  totale (deve fare ${nodi.size}).................................. ${fanin0.length + fanin1solo.length + fanin1ripetuto.length + faninAlto.length + soloSciolte.length}`)
L.push('')
L.push('Popolazione fuori dalle quattro classi (0 archi ma NON "nessun consumatore":')
L.push('ha istanze sciolte direttamente su una page — non è un candidato al ritiro):')
L.push(`  0 genitori-arco, con istanze sciolte su page.................. ${soloSciolte.length}`)
L.push('')

L.push('═'.repeat(78))
L.push(`FAN-IN ALTO — 2+ genitori distinti, ordinati per numero di genitori (${faninAlto.length})`)
L.push('═'.repeat(78))
for (const r of faninAlto) {
  L.push('')
  L.push(fam(r))
  L.push(`  genitori distinti: ${r.nGenitori}   istanze totali: ${r.totale}${r.totSciolte ? `  (di cui ${r.totSciolte} sciolte su page)` : ''}`)
  const gs = [...r.genitori.entries()].sort((a, b) => b[1].count - a[1].count)
  for (const [gid, g] of gs) L.push(`    ← ${g.nome}  ×${g.count}`)
  if (r.sciolte.size) for (const [pg, c] of r.sciolte) L.push(`    ← (sciolta su page) ${pg}  ×${c}`)
}

L.push('')
L.push('═'.repeat(78))
L.push(`FAN-IN 1, RIPETUTO — un genitore solo, N istanze dentro (liste, non candidati) (${fanin1ripetuto.length})`)
L.push('═'.repeat(78))
for (const r of fanin1ripetuto.sort((a, b) => b.totale - a.totale)) {
  const [gid, g] = [...r.genitori.entries()][0]
  L.push(`  ${fam(r)}`)
  L.push(`      ← ${g.nome}  ×${g.count}`)
}

L.push('')
L.push('═'.repeat(78))
L.push(`FAN-IN 1, 1 SOLA ISTANZA — un genitore, una volta: i candidati (${fanin1solo.length})`)
L.push('═'.repeat(78))
for (const r of fanin1solo.sort((a, b) => a.nome.localeCompare(b.nome))) {
  const [gid, g] = [...r.genitori.entries()][0]
  L.push(`  ${fam(r)}`)
  L.push(`      ← ${g.nome}`)
}

L.push('')
L.push('═'.repeat(78))
L.push(`0 GENITORI-ARCO MA CON ISTANZE SCIOLTE SU PAGE — non "nessun consumatore" (${soloSciolte.length})`)
L.push('═'.repeat(78))
for (const r of soloSciolte.sort((a, b) => a.nome.localeCompare(b.nome))) {
  const pg = [...r.sciolte.entries()].map(([pg, c]) => `${pg}×${c}`).join(', ')
  L.push(`  ${fam(r)}   — sciolta su page: ${pg}`)
}

L.push('')
L.push('═'.repeat(78))
L.push(`FAN-IN 0 — nessun consumatore, né componente né page (${fanin0.length})`)
L.push('═'.repeat(78))
for (const r of fanin0.sort((a, b) => a.nome.localeCompare(b.nome))) {
  L.push(`  ${fam(r)}`)
}

const out = L.join('\n') + '\n'
writeFileSync(join(DUMPS, 'fanin.txt'), out)
console.log(out)
