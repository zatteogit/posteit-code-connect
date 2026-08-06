// Sonda mirata: il wrapper di scorrimento delle tabelle, lato per lato.
//
// La domanda che `sonda_asse.mjs` non sa porre: quel `1/2/1/1` letto a xs ha
// QUATTRO COLORI, non uno. Il 2 di destra e' il filetto di scorrimento
// (`table-overflow-end`, 2px #E47701, core.css 11796-11802), gli altri tre sono
// la cornice che Bootstrap da' al wrapper sotto 768 mentre la toglie alla
// tabella. Sono due meccanismi diversi che finiscono nello stesso bordo, e una
// sonda che stampa un colore solo li fonde.
//
// Si misurano anche gli stati forzati a mano (aggiungendo/togliendo le classi
// che il JS scrive) perche' l'overflow e' uno STATO, non un breakpoint: a 1200
// la tabella non sborda e il filetto non c'e', ma il componente Figma deve
// saperlo rendere lo stesso.
import { readdirSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'

const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8099
const LARGHEZZE = [375, 768, 992, 1200]
const PAGINA = '/pages/posteit/approfondimento.shtml'
const SEL = '.table-wrap.table-responsive'

function trovaChromium() {
  for (const d of readdirSync('/opt/pw-browsers')) {
    for (const c of [join('/opt/pw-browsers', d, 'chrome-linux', 'chrome'), join('/opt/pw-browsers', d, 'chrome-linux', 'headless_shell')]) {
      if (existsSync(c)) return c
    }
  }
  throw new Error('Chromium non trovato')
}

const SONDA = ({ sel, classiDaMettere, classiDaTogliere }) => {
  const el = document.querySelector(sel)
  if (!el) return null
  for (const c of classiDaTogliere) el.classList.remove(c)
  for (const c of classiDaMettere) el.classList.add(c)
  const s = getComputedStyle(el)
  const r = el.getBoundingClientRect()
  const lato = l => `${s['border' + l + 'Width']} ${s['border' + l + 'Style']} ${s['border' + l + 'Color']}`
  const tab = el.querySelector('.table')
  const st = tab ? getComputedStyle(tab) : null
  return {
    cls: el.className,
    box: [Math.round(r.width * 100) / 100, Math.round(r.height * 100) / 100],
    sborda: el.scrollWidth > el.clientWidth,
    scrollWidth: el.scrollWidth, clientWidth: el.clientWidth,
    top: lato('Top'), right: lato('Right'), bottom: lato('Bottom'), left: lato('Left'),
    overflowX: s.overflowX, margin: [s.marginTop, s.marginBottom].join('/'),
    tabella: st ? [st.borderTopWidth, st.borderRightWidth, st.borderBottomWidth, st.borderLeftWidth].join('/') + ' ' + st.borderTopColor : '-'
  }
}

const slugFile = '__gate_tablewrap.html'
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), PAGINA, slugFile], { cwd: ROOT })
const { chromium } = await import('playwright-core')
const server = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 700))
const browser = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })

const STATI = [
  ['come reso', [], []],
  ['nessun overflow', [], ['table-overflow-start', 'table-overflow-end']],
  ['solo end', ['table-overflow-end'], ['table-overflow-start']],
  ['solo start', ['table-overflow-start'], ['table-overflow-end']],
  ['start+end', ['table-overflow-start', 'table-overflow-end'], []]
]

try {
  for (const L of LARGHEZZE) {
    console.log(`\n═══ ${L}px`)
    for (const [nome, metti, togli] of STATI) {
      const page = await browser.newPage({ viewport: { width: L, height: 900 } })
      await page.goto(`http://localhost:${PORTA}/${slugFile}`, { waitUntil: 'networkidle' })
      const r = await page.evaluate(SONDA, { sel: SEL, classiDaMettere: metti, classiDaTogliere: togli })
      await page.close()
      if (!r) { console.log(`  ${nome.padEnd(16)} (non reso)`); continue }
      console.log(`  ${nome.padEnd(16)} box=${r.box.join('×')} sborda=${r.sborda} (${r.scrollWidth}/${r.clientWidth})`)
      console.log(`  ${''.padEnd(16)} T ${r.top}`)
      console.log(`  ${''.padEnd(16)} R ${r.right}`)
      console.log(`  ${''.padEnd(16)} B ${r.bottom}`)
      console.log(`  ${''.padEnd(16)} L ${r.left}`)
      if (nome === 'come reso') console.log(`  ${''.padEnd(16)} tabella dentro: ${r.tabella}   overflowX=${r.overflowX}  margin=${r.margin}  cls="${r.cls}"`)
    }
  }
} finally { await browser.close(); server.kill() }
