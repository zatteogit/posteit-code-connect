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
import { readFileSync, writeFileSync, readdirSync, existsSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { utility, STATO } from './utility.mjs'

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

const cand = readFileSync(file, 'utf8').split('\n').map(r => r.split('\n')[0]).filter(Boolean)
  .map(r => { const [famiglia, sel, source] = r.split('\t'); return { famiglia, sel: (sel || '').trim(), source: (source || '').trim() } })
  .filter(c => c.famiglia && c.sel)

// ─────────────────────────────────────────────────────────────────────────────
// DOVE VIVE UNA FAMIGLIA. Il `// source=` del template nomina il file di markup
// che la famiglia modella; la chiusura degli `#include` dice quali pagine di
// PRODUZIONE lo tirano dentro, direttamente o per catena. È il secondo campo
// dell'ancora, e senza di esso trentuno famiglie sembrano ambigue quando non lo
// sono. La direttiva SSI dev'essere nella forma esatta: il kit ne ha una scritta
// `< !-- #include … -- >`, che il server stampa verbatim e non include niente.
// ─────────────────────────────────────────────────────────────────────────────
const KIT = join(ROOT, 'kit_posteit_current')
const RE_INCLUDE = /<!--\s*#include\s+virtual="([^"]+)"\s*-->/g
const cammina = (d, f) => readdirSync(d).flatMap(n => {
  const p = join(d, n)
  return statSync(p).isDirectory() ? cammina(p, f) : (f(n) ? [p] : [])
})
const pagine = cammina(join(KIT, 'pages'), n => n.endsWith('.shtml') && !n.startsWith('ui-elements') && !n.startsWith('__'))
function chiusura(radice) {
  const visti = new Set(), coda = [radice]
  while (coda.length) {
    const f = coda.pop()
    if (visti.has(f) || !existsSync(f)) { visti.add(f); continue }
    visti.add(f)
    const testo = readFileSync(f, 'utf8')
    let m; RE_INCLUDE.lastIndex = 0
    while ((m = RE_INCLUDE.exec(testo)) !== null) {
      const p = join(KIT, m[1].replace(/^\//, ''))
      if (!visti.has(p)) coda.push(p)
    }
  }
  return visti
}
const chiusure = new Map(pagine.map(p => [p, chiusura(p)]))
const rel = p => '/' + p.slice(KIT.length + 1)
function pagineDi(source) {
  if (!source) return null
  const abs = join(KIT, source.replace(/^kit_posteit_current\//, '').replace(/^\//, ''))
  const out = pagine.filter(p => chiusure.get(p).has(abs)).map(rel)
  return out.length ? out : null
}
for (const c of cand) c.pagine = pagineDi(c.source)

// Un selettore proposto da PIÙ famiglie non discrimina fra loro DA SOLO. Ma
// l'ancora è la coppia (selettore, pagina): se le famiglie che se lo contendono
// vivono su pagine diverse, l'ambiguità si scioglie invece di bocciarle tutte.
// Resta un difetto vero solo quando due famiglie hanno lo stesso selettore E lo
// stesso insieme di pagine: lì o sono un doppione o sono una gerarchia, e in
// nessuno dei due casi la risposta è farle misurare lo stesso elemento.
const quante = new Map()
for (const c of cand) quante.set(c.sel, (quante.get(c.sel) || 0) + 1)
const impronta = c => c.sel + '||' + (c.pagine ? c.pagine.join(',') : '∅')
const collisioni = new Map()
for (const c of cand) collisioni.set(impronta(c), (collisioni.get(impronta(c)) || 0) + 1)

// Un selettore che è SOTTOINSIEME di un altro prende anche gli elementi
// dell'altro: `.panel.panel-cards` prende pure i `.panel.panel-cards.panel-cards-bg`.
// Il più corto è quello che va guardato a mano, non il più lungo.
//
// Ma vale la stessa correzione del selettore condiviso, e per la stessa ragione:
// prende anche gli elementi dell'altro **dove entrambi ci sono**. Se
// `.content.display-pop` vive su `myposte/index` e `.content.display-pop.concept-a`
// su `scheda-prodotto`, non si contendono niente. Senza questo vincolo il test
// bocciava sette famiglie `abstract/*` per un annidamento che nel kit non si
// verifica mai su una pagina sola.
const insiemi = cand.map(c => ({ c, set: new Set(classi(c.sel)) }))
const siIncontrano = (a, b) => !a.pagine || !b.pagine || a.pagine.some(p => b.pagine.includes(p))
const sottoinsieme = new Map()
for (const a of insiemi) for (const b of insiemi) {
  if (a.c.famiglia === b.c.famiglia || a.set.size >= b.set.size) continue
  if (!siIncontrano(a.c, b.c)) continue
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
  // Uno STATO da solo è ancora meno di un'utilità: `.active` è il selettore
  // proposto per `.atom/list/content-item` e prende ogni elemento attivo della
  // pagina, di qualunque famiglia; `.sr-only` esiste apposta per non essere reso.
  else if (cl.every(x => utility(x) || STATO.has(x))) motivo = `solo stati o utilita (${cl.join(', ')}): identifica una condizione, non un componente`
  else if (quante.get(c.sel) > 1 && !c.pagine) motivo = `stesso selettore di altre ${quante.get(c.sel) - 1} famiglie, e senza source non si sa dove vive`
  else if (collisioni.get(impronta(c)) > 1) motivo = `stesso selettore E stesse pagine di altre ${collisioni.get(impronta(c)) - 1} famiglie`
  // ⚠ UN SOTTOINSIEME NON E' UNO SCARTO: E' LA VARIANTE BASE, E SI SCRIVE COL `:not()`.
  // `Card/simple/default` emette `.panel.panel-cards.panel-cards-default`, che
  // prende anche le card `-news`, `-call`, `-icon`. Non e' ambiguo il componente:
  // e' incompleto il selettore. La forma giusta e' «la classe base senza i
  // modificatori dei fratelli», ed e' la stessa gia' scritta a mano per
  // `button/text/on-white` (`.btn.btn-default:not(.btn-cta):not(.btn-link)`).
  // Si costruisce: per ogni sopra-insieme, si escludono le classi che aggiunge.
  // Il risultato passa comunque da `--proponi` e `--discrimina`, che sono i
  // giudici — qui si propone soltanto.
  else if (sottoinsieme.has(c.famiglia)) {
    const mie = new Set(cl)
    const escludi = new Set()
    for (const b of insiemi) {
      if (b.c.famiglia === c.famiglia || !siIncontrano(c, b.c)) continue
      if (![...mie].every(x => b.set.has(x))) continue
      for (const x of b.set) if (!mie.has(x)) escludi.add(x)
    }
    if (escludi.size && escludi.size <= 6) c.sel = c.sel + [...escludi].map(x => `:not(.${x})`).join('')
    else motivo = `sottoinsieme di ${sottoinsieme.get(c.famiglia)}` + (escludi.size ? ` e di altri: ${escludi.size} classi da escludere, troppe per un :not()` : '')
  }
  if (motivo) scarti.push([c.famiglia, c.sel, motivo])
  else tenuti.push(c)
}

// Terza colonna: le pagine in cui la famiglia può stare. `--proponi` la usa per
// restringere la ricerca invece di scegliere «quella che ne rende di più», che
// su un selettore condiviso è il modo più veloce di dare a due famiglie la stessa
// pagina. Vuota = nessun vincolo.
// ⚠ IL `:not()` PUO' PRODURRE SELETTORI DIVERSI MA NON DISGIUNTI. Due fratelli
// con la STESSA base — `Card/picture/default` e `.pattern/card/picture/mosaic`,
// entrambi `.panel.panel-cards.panel-cards-picture` — ricevono le esclusioni di
// sopra-insiemi diversi, e i due selettori che ne escono possono ancora prendere
// lo stesso elemento. Li' a discriminare resta solo la PAGINA, e va detto: se
// anche le pagine coincidono, non e' un'ancora, e' un doppione.
const perBase = new Map()
for (const c of tenuti) {
  const base = classi(c.sel.replace(/:not\([^)]*\)/g, '')).sort().join('.')
  if (!perBase.has(base)) perBase.set(base, [])
  perBase.get(base).push(c)
}
const nonDisgiunti = []
for (const [base, gruppo] of perBase) {
  if (gruppo.length < 2) continue
  for (let i = 0; i < gruppo.length; i++) for (let j = i + 1; j < gruppo.length; j++) {
    const a = gruppo[i], b = gruppo[j]
    const stessePagine = a.pagine && b.pagine && a.pagine.join(',') === b.pagine.join(',')
    nonDisgiunti.push([a.famiglia, b.famiglia, base, stessePagine])
  }
}
if (nonDisgiunti.length) {
  console.log(`\n⚠ SELETTORI NON DISGIUNTI — ${nonDisgiunti.length} coppie con la stessa base\n`)
  console.log(`  Il :not() li rende diversi ma non necessariamente disgiunti: a discriminare`)
  console.log(`  resta la pagina. Dove anche quella coincide, non sono due ancore.\n`)
  for (const [a, b, base, stesse] of nonDisgiunti) {
    console.log(`  ${stesse ? '✗' : '·'} ${a}  ⇄  ${b}   base .${base}${stesse ? '   E LE STESSE PAGINE' : '   (pagine diverse: ok)'}`)
  }
}

writeFileSync(join(DUMPS, 'vagliati.tsv'),
  tenuti.map(c => [c.famiglia, c.sel, c.pagine ? c.pagine.join(',') : ''].join('\t')).join('\n') + '\n')
const perMotivo = new Map()
for (const s of scarti) { const k = s[2].replace(/[:(].*$/, '').trim(); perMotivo.set(k, (perMotivo.get(k) || 0) + 1) }
console.log(`\nVAGLIO — ${cand.length} candidati, ${inFigma.size} famiglie nei dump Figma\n`)
for (const s of scarti.sort((a, b) => a[2].localeCompare(b[2]))) console.log(`  ✗ ${s[0]}  \`${s[1]}\`\n      ${s[2]}`)
console.log(`\n  ${tenuti.length} tenuti, ${scarti.length} scartati:`)
for (const [k, n] of [...perMotivo].sort((a, b) => b[1] - a[1])) console.log(`      ${String(n).padStart(3)}  ${k}`)
console.log('')
