// Vaglia i selettori estratti dai template Code Connect e tiene solo quelli che
// possono fare da ANCORA a una famiglia.
//
// PERCHÉ ESISTE. `--dai-template` estrae, `--proponi` verifica che il selettore
// renda in produzione, `--discrimina` che prenda una cosa sola. In mezzo serve
// un passo che nessuno dei tre fa: decidere se quel selettore IDENTIFICA la
// famiglia. Il 05/08 questo passo è stato fatto a mano, e il fatto che non
// esistesse come script è la ragione per cui non si è accorto di nulla quando
// l'estrattore ha cominciato a restituire i figli al posto delle radici.
// Un criterio applicato a mano non è un criterio: è un'opinione ripetuta.
//
// USO
//   node tools/gate/vaglia.mjs scratchpad/gate/candidati-v2.tsv
//     → scrive `scratchpad/gate/vagliati.tsv` (famiglia⇥selettore) e stampa gli scarti.
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { utility } from './utility.mjs'

const ROOT = new URL('..', import.meta.url).pathname.replace(/\/tools\/$/, '/')
const DUMPS = join(ROOT, 'scratchpad', 'gate')

const file = process.argv[2]
if (!file || !existsSync(file)) { console.error('Uso: node tools/gate/vaglia.mjs <candidati.tsv>'); process.exit(2) }

// ─────────────────────────────────────────────────────────────────────────────
// Chi c'è in Figma, e chi ha già un'ancora.
// Il join si fa sul NOME della famiglia, che è la chiave che i template
// dichiarano in `// component=`. Una proposta per una famiglia che in Figma non
// esiste non è un'ancora da scrivere: è un template che punta a un fantasma —
// e quella è un'altra voce di backlog, non questa.
// ─────────────────────────────────────────────────────────────────────────────
const inFigma = new Map()   // nome → {id, page, haAncora}
for (const f of readdirSync(DUMPS)) {
  if (!f.startsWith('figma-') || !f.endsWith('.json')) continue
  const d = JSON.parse(readFileSync(join(DUMPS, f), 'utf8'))
  const iNome = d.campi.indexOf('nome'), iId = d.campi.indexOf('id'), iSel = d.campi.indexOf('sel')
  for (const r of d.famiglie) inFigma.set(r[iNome], { id: r[iId], page: d.page, pageId: d.pageId, haAncora: !!r[iSel], sel: r[iSel] })
}

// Un selettore fatto SOLO di utility non identifica niente: `.mb-2` è la radice
// vera del template di `stepper` e rende su 23 pagine di produzione — cioè
// supera `--proponi` — ma misurarlo vuol dire misurare un margine a caso.
const classi = sel => sel.split('.').filter(Boolean)

const cand = readFileSync(file, 'utf8').split('\n').map(r => r.trim()).filter(Boolean)
  .map(r => { const [famiglia, sel] = r.split('\t'); return { famiglia, sel } })
  .filter(c => c.famiglia && c.sel)

// Un selettore proposto da PIÙ famiglie non discrimina fra loro, per
// definizione: due componenti Figma diversi che emettono la stessa radice sono
// o un doppione o una gerarchia — in entrambi i casi la risposta non è
// scriverlo due volte e far misurare a tutti e due lo stesso elemento.
const quante = new Map()
for (const c of cand) quante.set(c.sel, (quante.get(c.sel) || 0) + 1)

// Un selettore che è SOTTOINSIEME di un altro prende anche gli elementi
// dell'altro: `.panel.panel-cards` prende pure i `.panel.panel-cards.panel-cards-bg`.
// Il più corto è quello che va guardato a mano, non il più lungo.
const insiemi = cand.map(c => ({ c, set: new Set(classi(c.sel)) }))
const sottoinsieme = new Map()
for (const a of insiemi) for (const b of insiemi) {
  if (a.c.famiglia === b.c.famiglia || a.set.size >= b.set.size) continue
  if ([...a.set].every(x => b.set.has(x))) sottoinsieme.set(a.c.famiglia, b.c.famiglia)
}

const tenuti = [], scarti = []
for (const c of cand) {
  const f = inFigma.get(c.famiglia)
  const cl = classi(c.sel)
  let motivo = null
  if (!f) motivo = 'la famiglia non esiste in Figma (template fantasma)'
  else if (f.haAncora) motivo = `ha gia un'ancora: ${f.sel}`
  else if (!cl.length) motivo = 'selettore vuoto'
  else if (cl.every(utility)) motivo = `solo classi di utilita (${cl.join(', ')}): non identifica niente`
  else if (quante.get(c.sel) > 1) motivo = `stesso selettore di altre ${quante.get(c.sel) - 1} famiglie`
  else if (sottoinsieme.has(c.famiglia)) motivo = `sottoinsieme di ${sottoinsieme.get(c.famiglia)}`
  if (motivo) scarti.push([c.famiglia, c.sel, motivo])
  else tenuti.push(c)
}

writeFileSync(join(DUMPS, 'vagliati.tsv'), tenuti.map(c => c.famiglia + '\t' + c.sel).join('\n') + '\n')
const perMotivo = new Map()
for (const s of scarti) { const k = s[2].replace(/[:(].*$/, '').trim(); perMotivo.set(k, (perMotivo.get(k) || 0) + 1) }
console.log(`\nVAGLIO — ${cand.length} candidati, ${inFigma.size} famiglie nei dump Figma\n`)
for (const s of scarti.sort((a, b) => a[2].localeCompare(b[2]))) console.log(`  ✗ ${s[0]}  \`${s[1]}\`\n      ${s[2]}`)
console.log(`\n  ${tenuti.length} tenuti, ${scarti.length} scartati:`)
for (const [k, n] of [...perMotivo].sort((a, b) => b[1] - a[1])) console.log(`      ${String(n).padStart(3)}  ${k}`)
console.log('')
