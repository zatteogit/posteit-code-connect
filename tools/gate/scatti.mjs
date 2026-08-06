// Dove il kit CAMBIA DAVVERO, per famiglia — e quindi quali breakpoint una
// famiglia Figma deve distinguere.
//
// PERCHÉ ESISTE. «Una variante per breakpoint» non è una regola: è un'ipotesi.
// Alcune cose cambiano a ogni scatto (raramente), altre a uno solo, altre mai — e
// una famiglia con `breakpoint = xs | sm-md-lg` è **giusta** se il kit cambia solo
// a `sm`. Fin qui il confronto sapeva scegliere la variante della banda misurata,
// ma non sapeva dire se l'ASSE fosse quello giusto: se una variante manca, o se
// due varianti distinguono qualcosa che nel kit è identico.
//
// Si misura invece di dedurre: quattro fotografie del kit alle quattro larghezze
// (375, 768, 992, 1200), e per ogni famiglia si guarda dove i valori si muovono.
// Bootstrap fa scattare le regole **dal breakpoint minore in su**, quindi la
// partizione naturale si scrive col trattino: `xs` cambia, `sm-md-lg` no → l'asse
// giusto ha due varianti, non quattro.
//
// USO
//   node tools/gate/misura_kit.mjs --larghezza=375   (e 768, 992, 1200)
//   node tools/gate/scatti.mjs
import { readFileSync, readdirSync, existsSync } from 'node:fs'
import { join } from 'node:path'

const ROOT = new URL('..', import.meta.url).pathname.replace(/\/tools\/$/, '/')
const DUMPS = join(ROOT, 'scratchpad', 'gate')
const BANDE = [['xs', 375], ['sm', 768], ['md', 992], ['lg', 1200]]

const misure = new Map()
for (const [banda, w] of BANDE) {
  const f = join(DUMPS, `misure-kit-${w}.json`)
  if (!existsSync(f)) { console.error(`Manca ${f}: esegui tools/gate/misura_kit.mjs --larghezza=${w}`); process.exit(2) }
  for (const m of JSON.parse(readFileSync(f, 'utf8')).misure) {
    if (!misure.has(m.famiglia)) misure.set(m.famiglia, {})
    misure.get(m.famiglia)[banda] = m
  }
}

// LE PROPRIETÀ CHE CONTANO PER LO SCATTO. La larghezza NO: cambia con la finestra
// per definizione, e includerla direbbe «tutto cambia sempre». Si guarda ciò che
// il CSS decide — padding, raggio, bordo, colori, tipografia — più l'altezza, che
// su un controllo è una proprietà e su un contenitore segue il contenuto (e per
// questo si riporta a parte).
const firma = m => m && !m.errore ? JSON.stringify([
  m.padding, m.raggio, m.bordo, m.bordoColore, m.sfondo,
  m.tipo ? [m.tipo.size, m.tipo.peso, m.tipo.interlinea, m.tipo.colore] : null,
]) : null
const firmaConAltezza = m => m && !m.errore ? firma(m) + '|h=' + m.box[1] : null

// ⚠ L'ELEMENTO DEVE ESSERE LO STESSO ALLE QUATTRO LARGHEZZE. Il kit nasconde e
// mostra con `hidden-xs`/`visible-xs`: se la prima occorrenza resa cambia, il
// «cambiamento» che si misura è un altro elemento, non uno scatto. È la stessa
// guardia della fluidità, e serve per la stessa ragione.
const stessoElemento = per => {
  const v = BANDE.map(([b]) => per[b]).filter(m => m && !m.errore)
  if (v.length < 2) return false
  return v.every(m => m.classi === v[0].classi && m.tag === v[0].tag)
}

const righe = []
for (const [nome, per] of misure) {
  const presenti = BANDE.filter(([b]) => per[b] && !per[b].errore).map(([b]) => b)
  if (presenti.length < 2) { righe.push({ nome, nota: `reso solo a ${presenti.join(', ') || 'nessuna'} larghezza` }); continue }
  if (!stessoElemento(per)) { righe.push({ nome, nota: 'elemento diverso fra le larghezze: lo scatto non e\' misurabile' }); continue }

  // La partizione: bande consecutive con la stessa firma stanno insieme.
  const gruppi = []
  for (const b of presenti) {
    const f = firma(per[b])
    if (gruppi.length && gruppi[gruppi.length - 1].f === f) gruppi[gruppi.length - 1].bande.push(b)
    else gruppi.push({ f, bande: [b] })
  }
  const gruppiH = []
  for (const b of presenti) {
    const f = firmaConAltezza(per[b])
    if (gruppiH.length && gruppiH[gruppiH.length - 1].f === f) gruppiH[gruppiH.length - 1].bande.push(b)
    else gruppiH.push({ f, bande: [b] })
  }
  righe.push({
    nome,
    asse: gruppi.map(g => g.bande.join('-')),
    asseConAltezza: gruppiH.map(g => g.bande.join('-')),
    larghezze: BANDE.map(([b]) => per[b] && !per[b].errore ? per[b].box[0] : '-').join(' / '),
  })
}

const misurabili = righe.filter(r => r.asse)
const perScatti = new Map()
for (const r of misurabili) {
  const k = r.asse.join(' | ')
  if (!perScatti.has(k)) perScatti.set(k, [])
  perScatti.get(k).push(r.nome)
}

console.log(`\nDOVE IL KIT CAMBIA — ${misurabili.length} famiglie misurate alle quattro larghezze\n`)
console.log(`  L'asse e' la partizione delle bande in cui le proprieta' del kit restano identiche.`)
console.log(`  \`xs | sm-md-lg\` vuol dire: due varianti bastano, e la seconda copre tre bande.\n`)
for (const [k, nomi] of [...perScatti].sort((a, b) => b[1].length - a[1].length)) {
  console.log(`  ${k.padEnd(28)} ${String(nomi.length).padStart(3)} famiglie`)
  if (k !== 'xs-sm-md-lg') for (const n of nomi) console.log(`      ${n}`)
}
// ─────────────────────────────────────────────────────────────────────────────
// IL CONFRONTO CON L'ASSE CHE FIGMA HA DAVVERO.
//
// Qui la misura diventa una domanda sul modello: la famiglia distingue esattamente
// i breakpoint in cui il kit cambia? Tre esiti, e sono tre lavori diversi:
//   · l'asse c'e' e non serve  → varianti di troppo, che vanno tenute allineate a
//     mano per sempre e non dicono niente di diverso;
//   · l'asse manca e servirebbe → il componente non sa rendere uno degli scatti;
//   · l'asse c'e' ma partiziona diversamente → o la partizione o la misura sbaglia,
//     e si guarda quale.
// ─────────────────────────────────────────────────────────────────────────────
const geo = new Map()
for (const f of readdirSync(DUMPS).filter(x => x.startsWith('geometria-') && x.endsWith('.json'))) {
  const d = JSON.parse(readFileSync(join(DUMPS, f), 'utf8'))
  if (!d.campi) continue
  const i = d.campi.indexOf('unNome')
  for (const rec of d.famiglie) {
    if (!Array.isArray(rec[3])) continue
    const bande = new Set()
    let haAsse = false
    for (const g of rec[3]) {
      const m = /breakpoint\s*=\s*([^,]+)/.exec(g[i] || '')
      if (!m) continue
      haAsse = true
      bande.add(m[1].trim())
    }
    geo.set(rec[0], { haAsse, gruppi: [...bande] })
  }
}
const ordina = a => a.slice().sort((x, y) => BANDE.findIndex(b => b[0] === x.split('-')[0]) - BANDE.findIndex(b => b[0] === y.split('-')[0]))
const disallineate = []
for (const r of misurabili) {
  const g = geo.get(r.nome)
  if (!g) continue
  const kitCambia = r.asse.length > 1
  if (!g.haAsse && kitCambia) disallineate.push([r.nome, 'MANCA', `il kit cambia (${r.asse.join(' | ')}) e la famiglia non ha un asse breakpoint`])
  else if (g.haAsse && !kitCambia) disallineate.push([r.nome, 'DI TROPPO', `${g.gruppi.length} varianti di breakpoint (${ordina(g.gruppi).join(', ')}) ma il kit non cambia mai sulle proprieta' misurate`])
  else if (g.haAsse && kitCambia && ordina(g.gruppi).join(' | ') !== r.asse.join(' | ')) {
    disallineate.push([r.nome, 'DIVERSO', `Figma ${ordina(g.gruppi).join(' | ')}  ·  kit ${r.asse.join(' | ')}`])
  }
}
if (disallineate.length) {
  console.log(`\nASSE BREAKPOINT: FIGMA ⇄ KIT — ${disallineate.length} famiglie disallineate\n`)
  for (const cl of ['MANCA', 'DI TROPPO', 'DIVERSO']) {
    const q = disallineate.filter(d => d[1] === cl)
    if (!q.length) continue
    console.log(`  ${cl}  (${q.length})`)
    for (const d of q) console.log(`      ${d[0].padEnd(46)} ${d[2]}`)
  }
  console.log(`\n  ⚠ «Il kit non cambia» vale sulle PROPRIETA' MISURATE dell'elemento ancorato:`)
  console.log(`    padding, raggio, bordo, colori, tipografia. Una famiglia puo' cambiare dentro`)
  console.log(`    — riflusso, posizione dell'immagine, colonne — senza che nessuna di queste si`)
  console.log(`    muova. "Di troppo" e' quindi una DOMANDA, non un verdetto.`)
}

const nonMisurabili = righe.filter(r => r.nota)
if (nonMisurabili.length) {
  console.log(`\nNON MISURABILI — ${nonMisurabili.length}\n`)
  for (const r of nonMisurabili) console.log(`  ${r.nome.padEnd(46)} ${r.nota}`)
}
console.log(`\n  L'altezza e' tenuta FUORI dalla firma: su un contenitore segue il contenuto,`)
console.log(`  e includerla farebbe risultare "cambiato" ogni riflusso di testo. Con l'altezza`)
console.log(`  dentro, le partizioni sarebbero:`)
const conH = new Map()
for (const r of misurabili) {
  const k = r.asseConAltezza.join(' | ')
  conH.set(k, (conH.get(k) || 0) + 1)
}
for (const [k, n] of [...conH].sort((a, b) => b[1] - a[1]).slice(0, 6)) console.log(`      ${k.padEnd(28)} ${n}`)
console.log('')
