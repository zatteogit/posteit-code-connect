// Misura, per ogni famiglia con `@ancora`, l'elemento del kit RENDERIZZATO.
//
// PERCHÉ ESISTE. Le ancore sono il mezzo, non il fine: servono a poter dire
// «questa famiglia rende come il kit» invece di «questa famiglia ha una
// descrizione con dentro una classe». Fin qui il cancello contava quante
// famiglie sono CONFRONTABILI; questo file fa il confronto possibile, misurando
// il lato kit una volta e scrivendolo su disco perché il lato Figma lo raggiunga.
//
// USO
//   node tools/gate/misura_kit.mjs [--larghezza=1200]
//     → scrive `scratchpad/gate/misure-kit-<larghezza>.json`
//
// LIMITE DICHIARATO. Misura a UNA larghezza per volta, e la larghezza è una
// scelta: il kit è responsive e una famiglia Figma può modellare un breakpoint
// diverso da quello misurato. Il confronto che ne esce è valido a quella
// larghezza e non altrove — dirlo è parte del risultato, non una nota a piè di
// pagina. Le larghezze utili sono i quattro breakpoint del kit: 375, 768, 992, 1200.
import { readFileSync, readdirSync, existsSync, writeFileSync, unlinkSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'

const ROOT = new URL('..', import.meta.url).pathname.replace(/\/tools\/$/, '/')
const KIT = join(ROOT, 'kit_posteit_current')
const DUMPS = join(ROOT, 'scratchpad', 'gate')
const PORTA = 8091
const LARGHEZZA = Number((process.argv.find(a => a.startsWith('--larghezza=')) || '').split('=')[1]) || 1200

function trovaChromium() {
  for (const d of readdirSync('/opt/pw-browsers')) {
    for (const c of [join('/opt/pw-browsers', d, 'chrome-linux', 'chrome'), join('/opt/pw-browsers', d, 'chrome-linux', 'headless_shell')]) {
      if (existsSync(c)) return c
    }
  }
  throw new Error('Chromium di Playwright non trovato sotto /opt/pw-browsers')
}

const slug = p => '__gate_' + relative(join(KIT, 'pages'), p).replace(/[/\\]/g, '_').replace(/\.shtml$/, '') + '.html'

// ─────────────────────────────────────────────────────────────────────────────
// LE PROPRIETÀ SI SCELGONO, e la scelta è il contenuto del confronto.
//
// Si misura ciò che in Figma ha un corrispondente NON AMBIGUO:
//   · padding    → paddingTop/Right/Bottom/Left dell'auto-layout;
//   · raggio     → cornerRadius (quattro angoli, perché Figma li tiene separati);
//   · sfondo     → il fill del frame;
//   · bordo      → stroke: spessore, colore, e su quali lati;
//   · altezza    → il box RESO. Va letta sapendo che una card fluida alta 240 a 1200
//                  non dice niente su una card Figma alta 200: la larghezza è
//                  imposta dal contenitore, e l'altezza discende dal contenuto.
//   · tipografia della prima riga di testo → font-size/weight/line-height.
// Si NON misura la larghezza: nel kit è quasi sempre quella del `.container`,
// cioè una proprietà della pagina e non del componente.
//
// `gap` c'è ma quasi mai: il 01/08 la famiglia card è stata misurata su 14
// pagine e `gap` NON ESISTE — gli spazi sono margini dei figli. Si registra
// perché la sua ASSENZA è un dato: un `itemSpacing` in Figma dove il kit non ha
// gap è una differenza vera, e va vista.
// ─────────────────────────────────────────────────────────────────────────────
const SONDA = (sel) => {
  const n = Array.from(document.querySelectorAll(sel)).find(x => {
    const b = x.getBoundingClientRect()
    return b.width > 0 && b.height > 0
  })
  if (!n) return { errore: 'nessun elemento reso' }
  const s = getComputedStyle(n)
  const b = n.getBoundingClientRect()
  const px = v => Math.round(parseFloat(v) * 100) / 100 || 0
  // ⚠ NON C'È MODO, da `getComputedStyle`, DI SAPERE SE L'ALTEZZA È DICHIARATA.
  // Il valore calcolato è sempre un numero risolto e non dice mai `auto`: la
  // prima versione di questa sonda credeva di distinguere «altezza fissata dal
  // CSS» da «altezza conseguenza del contenuto» e in realtà guardava lo stile
  // INLINE — su 66 famiglie ne trovava UNA, quella con un `style="height:188px"`.
  // Un numero plausibile per la cosa sbagliata, che è il modo in cui una sonda
  // rotta sopravvive. Saperlo davvero richiede CDP
  // (`CSS.getMatchedStylesForNode`) e non serve al confronto, che usa l'altezza
  // RESA: si registra quindi solo l'inline, col suo nome vero.
  const lati = ['Top', 'Right', 'Bottom', 'Left']
  // ⚠ IL PRIMO ELEMENTO NON È IL PRIMO TESTO. `querySelector('p, span, …, div')`
  // su una card restituisce il `div` di involucro, che non contiene testo
  // proprio: `getComputedStyle` gli dà il font EREDITATO — 16/24/400, il default
  // del body. Dall'altro lato la sonda Figma prende il primo nodo TEXT, cioè il
  // TITOLO della card. Il confronto metteva quindi il titolo contro il default
  // ereditato, e produceva `peso 600 vs kit 400` su quasi ogni famiglia: una
  // differenza vera fra due misure di cose diverse.
  // Si cerca il primo NODO DI TESTO non vuoto e se ne prende il genitore.
  const cam = document.createTreeWalker(n, NodeFilter.SHOW_TEXT, {
    acceptNode: t => (t.nodeValue && t.nodeValue.trim().length > 1) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT,
  })
  let testo = null
  while (cam.nextNode()) {
    const e = cam.currentNode.parentElement
    if (!e) continue
    const r = e.getBoundingClientRect()
    if (r.width > 0 && r.height > 0) { testo = e; break }
  }
  const st = testo ? getComputedStyle(testo) : null
  return {
    tag: n.tagName.toLowerCase(),
    classi: (n.getAttribute('class') || '').trim(),
    box: [Math.round(b.width * 100) / 100, Math.round(b.height * 100) / 100],
    padding: lati.map(l => px(s['padding' + l])),
    // ⚠ UN RAGGIO IN PERCENTUALE NON E' UN RAGGIO IN PIXEL. `getComputedStyle`
    // restituisce `border-radius: 20%` come la stringa `20%`, e `parseFloat` ne
    // ricava 20 — un numero plausibile, in un'unita' sbagliata. Su
    // `.icon.icon-small-square` (32x32, raggio 20% = 6,4px) il confronto leggeva
    // 20, il clamp a meta' altezza lo portava a 16, e ne usciva "raggio 4 vs kit
    // 16" su un componente che ha la forma GIUSTA. Le percentuali si risolvono
    // contro il lato: orizzontale per gli assi x, verticale per gli y — qui si
    // usa il lato corrispondente del box.
    raggio: ['TopLeft', 'TopRight', 'BottomRight', 'BottomLeft'].map(a => {
      const v = s['border' + a + 'Radius']
      if (typeof v === 'string' && v.includes('%')) return Math.round(parseFloat(v) / 100 * b.width * 100) / 100
      return px(v)
    }),
    bordo: lati.map(l => px(s['border' + l + 'Width'])),
    bordoColore: lati.map(l => s['border' + l + 'Color']),
    sfondo: s.backgroundColor,
    // Lo sfondo EFFETTIVO: che colore si vede, li' dove l'elemento e'
    // trasparente. Un frame Figma dipinto di bianco su una pagina bianca rende
    // come un elemento trasparente, e chiamarlo difetto e' un falso — ma per
    // dirlo bisogna sapere che cosa c'e' sotto, e "sotto" e' il primo antenato
    // con un fondo non trasparente, non il genitore.
    sfondoEffettivo: (() => {
      let x = n
      while (x) {
        const c = getComputedStyle(x).backgroundColor
        if (c && c !== 'rgba(0, 0, 0, 0)' && c !== 'transparent') return c
        x = x.parentElement
      }
      return 'rgb(255, 255, 255)'
    })(),
    gap: s.rowGap === 'normal' ? null : px(s.rowGap),
    display: s.display,
    altezzaInline: n.style.height ? px(n.style.height) : null,
    tipo: st ? { sel: testo.tagName.toLowerCase(), size: px(st.fontSize), peso: st.fontWeight, interlinea: px(st.lineHeight), colore: st.color } : null,
  }
}

// ─────────────────────────────────────────────────────────────────────────────
const ancore = []
for (const f of readdirSync(DUMPS).filter(x => x.startsWith('figma-') && x.endsWith('.json'))) {
  const d = JSON.parse(readFileSync(join(DUMPS, f), 'utf8'))
  if (!d.campi) continue
  const i = Object.fromEntries(d.campi.map((c, k) => [c, k]))
  for (const r of d.famiglie) {
    if (r[i.sel] && r[i.pagina]) ancore.push({ page: d.page, pageId: d.pageId, famiglia: r[i.nome], id: r[i.id], sel: r[i.sel], pagina: r[i.pagina] })
  }
}
if (!ancore.length) { console.error('Nessuna ancora nei dump.'); process.exit(2) }

const perPagina = new Map()
for (const a of ancore) { if (!perPagina.has(a.pagina)) perPagina.set(a.pagina, []); perPagina.get(a.pagina).push(a) }

const fatte = []
for (const p of perPagina.keys()) {
  const abs = join(KIT, p.replace(/^\//, ''))
  if (!existsSync(abs)) { console.error(`pagina inesistente: ${p}`); continue }
  const out = slug(abs)
  execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), p, out], { cwd: ROOT })
  fatte.push({ sorgente: p, file: out })
}

const { chromium } = await import('playwright-core')
const server = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 700))
const browser = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
const misure = []
try {
  const page = await browser.newPage({ viewport: { width: LARGHEZZA, height: 900 } })
  for (const f of fatte) {
    await page.goto(`http://localhost:${PORTA}/${f.file}`, { waitUntil: 'domcontentloaded' })
    for (const a of perPagina.get(f.sorgente)) {
      const m = await page.evaluate(SONDA, a.sel)
      misure.push({ ...a, ...m })
    }
  }
} finally {
  await browser.close()
  server.kill()
  for (const f of fatte) { const p = join(KIT, f.file); if (existsSync(p)) unlinkSync(p) }
}

const fuori = join(DUMPS, `misure-kit-${LARGHEZZA}.json`)
writeFileSync(fuori, JSON.stringify({ larghezza: LARGHEZZA, misure }, null, 1))
const rotte = misure.filter(m => m.errore)
console.log(`\nMISURA DEL KIT — ${misure.length} famiglie ancorate, larghezza ${LARGHEZZA}\n`)
for (const m of misure.slice(0, 8)) {
  if (m.errore) continue
  console.log(`  ${m.famiglia.padEnd(42)} ${String(m.box[0]).padStart(7)}×${String(m.box[1]).padEnd(7)} pad ${m.padding.join('/')}  raggio ${m.raggio.join('/')}  ${m.sfondo}`)
}
console.log(`  …e altre ${Math.max(0, misure.length - 8)}.`)
if (rotte.length) console.log(`\n  ⚠ ${rotte.length} senza elemento reso: ${rotte.map(r => r.famiglia).join(', ')}`)
console.log(`\n  scritto in ${relative(ROOT, fuori)}\n`)
