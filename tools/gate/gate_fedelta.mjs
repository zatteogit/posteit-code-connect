// Il cancello di fedeltà: dà un verdetto RIGENERABILE a ogni famiglia della
// libreria, e esce 1 se qualcosa è rosso.
//
// PERCHÉ ESISTE. Lo stato «i componenti sono a posto» viveva in un TSV compilato
// a mano (`scratchpad/fedelta-*.tsv`, 05/08: 142 famiglie, 121 «difforme»). Un
// rapporto non è un cancello — invecchia, e nessuno se ne accorge. Nella sola
// giornata del 05/08 **cinque voci di backlog su sei** descrivevano un difetto
// che il file non aveva più, o non aveva mai avuto, e ognuna era stata scritta
// da qualcuno che l'aveva misurata davvero. La differenza fra questo file e
// quel TSV non è la precisione: è che questo si può **rieseguire**.
//
// USO, in due passi (il lato Figma non è raggiungibile da Node):
//   1) per ogni page: `tools/gate/dump_figma.js` dentro `use_figma`, salvando in
//      `scratchpad/gate/figma-<page>.json`;
//   2) node tools/gate/gate_fedelta.mjs [--tsv]
//
// COSA CONTROLLA, e cosa no. Ogni riga qui sotto è un controllo che può
// fallire; quello che NON c'è è dichiarato in fondo, nella sezione «copertura
// del cancello», perché un cancello che tace su ciò che non guarda è peggio di
// nessun cancello.
//
//   A. ancora dichiarata      la descrizione cita una classe del kit o un file:riga
//   B. ancora misurabile      la descrizione porta un'ancora STRUTTURATA (@ancora),
//                             cioè il gate può confrontare la resa col kit
//   C. forza dell'ancora      il markup che la rende è di produzione / solo-vetrina / morto
//   D. Code Connect           esiste un template che punta a questo node-id
//   E. salti di tier          legami diretti a `.Primitives` nel sottoalbero
//   F. ghost                  main senza page (parent null AND non remoto AND non rimosso)
//   G. igiene della tavola    margini, sovrapposizioni, gutter, materiale sciolto
//
// Il confronto geometrico contro il kit (la misura vera) è possibile solo dove
// B passa: è il **ratchet** di questo cancello. Oggi B è quasi ovunque falso, e
// il numero che conta per il prossimo giro è quante famiglie lo fanno passare.

import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs'
import { join, basename, relative } from 'node:path'

const ROOT = new URL('..', import.meta.url).pathname.replace(/\/tools\/$/, '/')
const KIT = join(ROOT, 'kit_posteit_current')
const DUMPS = join(ROOT, 'scratchpad', 'gate')
const CC = join(ROOT, 'code-connect')
const TSV = process.argv.includes('--tsv')

// ─────────────────────────────────────────────────────────────────────────────
// 1. Il kit: quali file di markup RENDONO davvero
//
// Non si legge da un inventario salvato: si ricalcola. Un inventario è una
// fotografia, ed è esattamente ciò che questo strumento esiste per non essere.
// ─────────────────────────────────────────────────────────────────────────────
function camminaKit(dir, filtro) {
  const out = []
  if (!existsSync(dir)) return out
  for (const nome of readdirSync(dir)) {
    if (nome.startsWith('__')) continue // artefatti delle sonde di misura
    const p = join(dir, nome)
    if (statSync(p).isDirectory()) out.push(...camminaKit(p, filtro))
    else if (filtro(nome)) out.push(p)
  }
  return out
}

const pagine = camminaKit(join(KIT, 'pages'), n => n.endsWith('.shtml'))
const vetrina = new Set(pagine.filter(p => basename(p).startsWith('ui-elements')))
const produzione = pagine.filter(p => !vetrina.has(p))

// Un include è «vivo» se una pagina di PRODUZIONE lo include, direttamente o
// per catena. La direttiva SSI può essere malformata — il 05/08 se n'è trovata
// una scritta `< !-- #include … -- >`, che il server stampa verbatim: quella
// NON conta, ed è la ragione per cui il regex vuole la forma esatta.
const RE_INCLUDE = /<!--\s*#include\s+virtual="([^"]+)"\s*-->/g
function includeDi(file) {
  const testo = readFileSync(file, 'utf8')
  const out = []
  let m
  while ((m = RE_INCLUDE.exec(testo)) !== null) out.push(m[1].replace(/^\//, ''))
  return out
}
function chiusuraInclude(radici) {
  const visti = new Set()
  const coda = [...radici]
  while (coda.length) {
    const f = coda.pop()
    if (visti.has(f)) continue
    visti.add(f)
    if (!existsSync(f)) continue
    for (const rel of includeDi(f)) {
      const p = join(KIT, rel)
      if (!visti.has(p)) coda.push(p)
    }
  }
  return visti
}
const markupVivo = chiusuraInclude(produzione)
const markupVetrina = chiusuraInclude([...vetrina])

// PROVA A RISPOSTA NOTA, eseguita a ogni giro. Un camminamento che sbaglia non
// dà errore: dà un numero più piccolo e plausibile. Questi tre valori sono stati
// verificati contro il censimento del 01/08 (50 pagine di produzione, 4 di
// vetrina, ~146 include) e contro un difetto già noto del kit: `milano-cortina`
// include un file che non esiste. Se il camminamento si rompe, il primo a
// cambiare è uno di questi.
const citatiInesistenti = [...markupVivo, ...markupVetrina].filter(f => !existsSync(f))
if (produzione.length < 40 || vetrina.size < 1) {
  console.error(`Il camminamento del kit ha trovato ${produzione.length} pagine di produzione e ${vetrina.size} di vetrina: troppo poche, il filtro è rotto.`)
  process.exit(2)
}

const testoVivo = [...markupVivo].filter(existsSync).map(p => readFileSync(p, 'utf8')).join('\n')
const testoVetrina = [...markupVetrina].filter(f => !markupVivo.has(f)).filter(existsSync).map(p => readFileSync(p, 'utf8')).join('\n')
const css = camminaKit(join(KIT, 'assets-da'), n => n.endsWith('.css')).map(p => readFileSync(p, 'utf8')).join('\n')

// ─────────────────────────────────────────────────────────────────────────────
// 2. I template Code Connect: quale node-id serve chi
// ─────────────────────────────────────────────────────────────────────────────
function camminaCC(dir) {
  const out = []
  if (!existsSync(dir)) return out
  for (const n of readdirSync(dir)) {
    const p = join(dir, n)
    if (statSync(p).isDirectory()) out.push(...camminaCC(p))
    else if (n.endsWith('.figma.ts')) out.push(p)
  }
  return out
}
const RE_NODE = /node-id=(\d+)[-:](\d+)/g
const templatePerNodo = new Map()
for (const f of camminaCC(CC)) {
  const t = readFileSync(f, 'utf8')
  let m
  while ((m = RE_NODE.exec(t)) !== null) {
    const id = `${m[1]}:${m[2]}`
    if (!templatePerNodo.has(id)) templatePerNodo.set(id, [])
    templatePerNodo.get(id).push(relative(ROOT, f))
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// 3. L'ancora
// ─────────────────────────────────────────────────────────────────────────────
// Arriva già estratta dal dump (`fam.ancora`), e non per eleganza: le
// descrizioni di questo file arrivano a migliaia di caratteri, e restituirle
// intere tronca il risultato di `use_figma` a metà page. Qui si giudica soltanto.
//
// Forza: dove vive il markup che rende questa classe.
// ⚠ La domanda NON è «la classe esiste nel CSS»: il kit ha regole complete che
// non rendono mai (`.btn-md`, `-xs-trim-a`, `ctrl-btn-*`). La domanda è quale
// markup la porta, e se quel markup è raggiunto da una pagina.
function forzaAncora(classi) {
  if (!classi.length) return 'senza-classe'
  let vivo = false, demo = false, inCss = false
  for (const c of classi) {
    const attr = new RegExp(`class="[^"]*\\b${c}\\b`)
    if (attr.test(testoVivo)) vivo = true
    else if (attr.test(testoVetrina)) demo = true
    if (new RegExp(`\\.${c}\\b`).test(css)) inCss = true
  }
  if (vivo) return 'produzione'
  if (demo) return 'solo-vetrina'
  if (inCss) return 'classe-senza-markup'
  return 'non-trovata'
}

// ─────────────────────────────────────────────────────────────────────────────
// 4. Il giudizio
// ─────────────────────────────────────────────────────────────────────────────
if (!existsSync(DUMPS)) {
  console.error(`Manca ${relative(ROOT, DUMPS)}: esegui prima tools/gate/dump_figma.js in use_figma, una chiamata per page.`)
  process.exit(2)
}
const dump = readdirSync(DUMPS).filter(f => f.startsWith('figma-') && f.endsWith('.json'))
if (!dump.length) { console.error('Nessun dump in ' + relative(ROOT, DUMPS)); process.exit(2) }

const righe = []
const problemiTavola = []
const eta = []
for (const f of dump) {
  const d = JSON.parse(readFileSync(join(DUMPS, f), 'utf8'))
  // L'ETÀ DEL DUMP va detta. Un dump è una fotografia presa a un certo istante:
  // se correggi il file Figma dopo averla presa, il cancello continua a
  // riportare il difetto corretto — ed è successo al primo giro, con
  // `Action › Button groups` segnalata come storta mezz'ora dopo che era stata
  // raddrizzata. Il cancello non può saperlo da sé; può però dire quando ha
  // guardato, e lasciare che sia chi legge a diffidare.
  eta.push({ page: d.page, quando: statSync(join(DUMPS, f)).mtime })
  // Il dump arriva in RECORD POSIZIONALI con intestazione `campi`: vedi il
  // commento in `dump_figma.js` — con gli oggetti, Containment sfondava il tetto
  // di 20 kb della risposta di `use_figma` e andava ricucito a mano.
  if (!d.campi) { console.error(`${f}: dump nel formato vecchio (senza \`campi\`) — rifallo con la versione corrente di dump_figma.js`); process.exit(2) }
  const idx = Object.fromEntries(d.campi.map((c, i) => [c, i]))
  for (const rec of d.famiglie) {
    const fam = {
      nome: rec[idx.nome], id: rec[idx.id],
      tipo: rec[idx.tipo] === 'S' ? 'COMPONENT_SET' : 'COMPONENT',
      ghost: Boolean(rec[idx.ghost]),
      varianti: rec[idx.nVarianti],
      legamiPrimitivi: rec[idx.legamiPrimitivi]
    }
    const a = {
      sel: rec[idx.sel], pagina: rec[idx.pagina],
      classi: (rec[idx.classi] || '').split(' ').filter(Boolean),
      riferimenti: (rec[idx.riferimenti] || '').split(' ').filter(Boolean),
      lunghezza: rec[idx.lunghezzaDescrizione]
    }
    a.misurabile = Boolean(a.sel && a.pagina)
    const forza = forzaAncora(a.classi)
    const template = templatePerNodo.get(fam.id) || []
    const rossi = [], gialli = []

    if (!a.lunghezza) rossi.push('senza descrizione')
    else if (!a.classi.length && !a.riferimenti.length) rossi.push('descrizione senza ancora')
    if (forza === 'non-trovata') rossi.push('ancora non trovata nel kit')
    if (fam.legamiPrimitivi > 0) rossi.push(`${fam.legamiPrimitivi} salti di tier`)
    if (fam.ghost) rossi.push('ghost')

    if (!a.misurabile) gialli.push('ancora non misurabile (manca @ancora)')
    if (forza === 'solo-vetrina') gialli.push('ancora solo-vetrina')
    if (forza === 'classe-senza-markup') gialli.push('classe senza markup')
    if (!template.length) gialli.push('nessun template Code Connect')

    righe.push({
      page: d.page, famiglia: fam.nome, id: fam.id, tipo: fam.tipo,
      varianti: fam.varianti, forza, misurabile: a.misurabile,
      template: template.length, verdetto: rossi.length ? 'rosso' : (gialli.length ? 'giallo' : 'verde'),
      motivi: [...rossi, ...gialli].join('; ')
    })
  }
  for (const s of d.tavola.sezioni) {
    if (s.vuota) { problemiTavola.push(`${d.page} › ${s.sezione}: sezione vuota`); continue }
    if (s.y !== 0) problemiTavola.push(`${d.page} › ${s.sezione}: fuori fila (y=${s.y})`)
    if (s.sovrapposti) problemiTavola.push(`${d.page} › ${s.sezione}: ${s.sovrapposti} coppie sovrapposte`)
    // Tolleranza di 1px sul margine, e non è indulgenza: il contenuto ha
    // larghezze frazionarie VERE — `link/lever` rende 29.25 perché il kit gli dà
    // `line-height: 1.813rem` = 29.008 — quindi una sezione rifilata a numeri
    // interi ha margini come 80.5. Pretendere l'uguaglianza esatta produrrebbe
    // un rosso permanente e insopprimibile, che è il modo più rapido per
    // insegnare a ignorare un cancello. Il margine NEGATIVO resta un difetto a
    // qualunque frazione: lì non è arrotondamento, è contenuto fuori dai bordi.
    const neg = s.margini.filter(v => v < 0)
    if (neg.length) problemiTavola.push(`${d.page} › ${s.sezione}: margine negativo ${s.margini.join('/')} — qualcosa esce dalla sezione`)
    else if (s.margini.some(v => Math.abs(v - 80) > 1)) problemiTavola.push(`${d.page} › ${s.sezione}: margini ${s.margini.join('/')} invece di 80`)
  }
  for (const g of d.tavola.gutter) if (g.valore !== 200) problemiTavola.push(`${d.page}: gutter ${g.valore} fra ${g.tra}`)
  for (const s of d.tavola.sciolto) problemiTavola.push(`${d.page}: materiale sciolto al primo livello — ${s}`)
}

// ─────────────────────────────────────────────────────────────────────────────
// 5. Il rapporto
// ─────────────────────────────────────────────────────────────────────────────
if (TSV) {
  console.log(['page', 'famiglia', 'id', 'tipo', 'varianti', 'forza_ancora', 'misurabile', 'template', 'verdetto', 'motivi'].join('\t'))
  for (const r of righe.sort((a, b) => (a.page + a.famiglia).localeCompare(b.page + b.famiglia)))
    console.log([r.page, r.famiglia, r.id, r.tipo, r.varianti, r.forza, r.misurabile, r.template, r.verdetto, r.motivi].join('\t'))
  process.exit(righe.some(r => r.verdetto === 'rosso') || problemiTavola.length ? 1 : 0)
}

const per = v => righe.filter(r => r.verdetto === v).length
console.log(`\nCANCELLO DI FEDELTÀ — ${righe.length} famiglie su ${dump.length} page\n`)
console.log(`  verde  ${per('verde')}`)
console.log(`  giallo ${per('giallo')}`)
console.log(`  rosso  ${per('rosso')}`)

const conta = {}
for (const r of righe) for (const m of r.motivi.split('; ').filter(Boolean)) {
  const k = m.replace(/^\d+ /, 'N ')
  conta[k] = (conta[k] || 0) + 1
}
console.log('\nMOTIVI, per frequenza:')
for (const [k, v] of Object.entries(conta).sort((a, b) => b[1] - a[1])) console.log(`  ${String(v).padStart(4)}  ${k}`)

const rossi = righe.filter(r => r.verdetto === 'rosso')
if (rossi.length) {
  console.log('\nROSSI:')
  for (const r of rossi) console.log(`  ${r.page.padEnd(14)} ${r.famiglia.padEnd(44)} ${r.motivi}`)
}
if (problemiTavola.length) {
  console.log('\nTAVOLA:')
  for (const p of problemiTavola) console.log('  ' + p)
}

// La copertura del cancello: quello che NON guarda, detto ad alta voce.
const misurabili = righe.filter(r => r.misurabile).length
eta.sort((a, b) => a.quando - b.quando)
const spread = (eta[eta.length - 1].quando - eta[0].quando) / 60000
console.log(`\nETÀ DEI DUMP — il più vecchio ${eta[0].page}, il più recente ${eta[eta.length - 1].page}, ${Math.round(spread)} minuti di scarto`)
if (spread > 30) console.log(`  ⚠ più di mezz'ora fra la prima e l'ultima fotografia: un difetto corretto dopo la sua fotografia viene ancora riportato, e uno introdotto dopo non si vede.`)
console.log(`\nCOPERTURA DEL CANCELLO`)
console.log(`  famiglie confrontabili con la resa del kit: ${misurabili}/${righe.length} (serve @ancora sel="…" pagina="…")`)
console.log(`  NON coperto: la resa vera (geometria, colori, tipografia) di ${righe.length - misurabili} famiglie;`)
console.log(`               gli stati che il kit rende e la libreria non modella; i consumatori sulle page;`)
console.log(`               le istanze dentro i ghost — ${relative(ROOT, DUMPS)} vede solo ciò che sta su una page.`)
console.log(`  kit letto ora: ${produzione.length} pagine di produzione, ${vetrina.size} di vetrina, ${markupVivo.size} file di markup vivi.`)
if (citatiInesistenti.length) {
  console.log(`\nDIFETTI DEL KIT (non della libreria): ${citatiInesistenti.length} include citati che NON esistono`)
  for (const f of citatiInesistenti) console.log('  ' + relative(KIT, f))
}
console.log('')

process.exit(rossi.length || problemiTavola.length ? 1 : 0)
