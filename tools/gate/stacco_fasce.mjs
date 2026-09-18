// LATO KIT: lo STACCO fra fasce consecutive di <main>, banda per banda.
//
// ⚠ RECUPERATO il 18/09 dal ramo di PR #83, che era rimasta aperta e 109 commit
// dietro: lo strumento e' vivo e serve, la sua documentazione no. La riga
// «Figma non sa fare un gap negativo fra fratelli», qui sotto, e' FALSA — e a
// smentirla e' proprio il modello che questo strumento ha permesso di costruire:
// le due fasce che si sovrappongono stanno in un contenitore con
// `itemSpacing: -32` e `landing`/`premium` escono a Σ 0 (CLAUDE.md, «Griglia e
// flusso Bootstrap»). Il gap negativo e' del CONTENITORE, non della coppia:
// quello che non si puo' fare e' negativizzare UNO stacco in una fascia con
// molti figli.
//
// PERCHE' ESISTE (10/09). La migrazione delle 8 fasce card multiwrap ha rotto una
// compensazione: la fascia era costruita 16 corta a xs perche' la `.content-multiwrap`
// che la segue porta `margin-top: -32` SEMPRE, e sommato al `margin-bottom` di chi
// precede lo stacco reso e' NEGATIVO. Figma non sa fare un gap negativo fra fratelli,
// quindi la fedelta' chiede un contenitore con `itemSpacing` negativo — e per metterlo
// nel posto giusto serve sapere ESATTAMENTE quali confini sono negativi, non solo quello
// che ho misurato a mano.
//
// ⚠ Il numero che conta non e' il margine dichiarato: e' lo spazio RESO fra il bottom
// del fratello e il top del successivo. In CSS due margini adiacenti collassano al
// massimo, e di segno opposto si sommano.
//
// USO:  node tools/gate/stacco_fasce.mjs --pagine=/pages/... [--larghezze=414,768,1024,1334]
import { existsSync, writeFileSync, mkdirSync, rmSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { trovaChromium } from './chromium.mjs'
import { preparaPagina, attendiImmagini } from './eager.mjs'

const ROOT = new URL('../..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const DUMPS = join(ROOT, 'scratchpad', 'gate')
const PORTA = 8317
const arg = (k, d) => (process.argv.find((a) => a.startsWith(`--${k}=`)) || `=${d}`).split('=').slice(1).join('=')
const LARGHEZZE = arg('larghezze', '414,768,1024,1334').split(',').map(Number)
let PAGINE = arg('pagine', '').split(',').filter(Boolean)
if (!PAGINE.length) {
  const { readdirSync } = await import('node:fs')
  PAGINE = []
  ;(function cammina(dir) {
    for (const n of readdirSync(dir, { withFileTypes: true })) {
      const q = join(dir, n.name)
      if (n.isDirectory()) cammina(q)
      else if (n.name.endsWith('.shtml') && !n.name.startsWith('ui-elements') && !n.name.startsWith('__'))
        PAGINE.push('/' + q.slice(KIT.length + 1).replace(/\\/g, '/'))
    }
  })(join(KIT, 'pages'))
}

const slug = (p) => '__sf_' + p.replace(/^\//, '').replace(/[/\\]/g, '_').replace(/\.shtml$/, '') + '.html'

const SONDA = () => {
  const px = (v) => Math.round(parseFloat(v) * 100) / 100 || 0
  const r2 = (v) => Math.round(v * 10000) / 10000
  const main = document.querySelector('main')
  if (!main) return { errore: 'nessun main' }
  const rm = main.getBoundingClientRect()
  const sm = getComputedStyle(main)
  const figli = Array.from(main.children).map((e) => {
    const s = getComputedStyle(e), r = e.getBoundingClientRect()
    return {
      tag: e.tagName.toLowerCase(),
      classi: Array.from(e.classList).join(' '),
      top: r2(r.top), bottom: r2(r.bottom), h: r2(r.height),
      mar: [px(s.marginTop), px(s.marginBottom)],
      pad: [px(s.paddingTop), px(s.paddingBottom)],
      display: s.display, position: s.position, float: s.float,
      bg: s.backgroundColor,
    }
  })
  const confini = []
  for (let i = 1; i < figli.length; i++)
    confini.push({ i, sopra: figli[i - 1].classi || figli[i - 1].tag, sotto: figli[i].classi || figli[i].tag, stacco: r2(figli[i].top - figli[i - 1].bottom) })
  return {
    mainH: r2(rm.height), mainPad: [px(sm.paddingTop), px(sm.paddingBottom)],
    testa: figli.length ? r2(figli[0].top - rm.top) : null,
    coda: figli.length ? r2(rm.bottom - figli[figli.length - 1].bottom) : null,
    figli, confini,
  }
}

const fatte = []
for (const p of PAGINE) {
  if (!existsSync(join(KIT, p.replace(/^\//, '')))) { console.error('ASSENTE:', p); continue }
  const out = slug(p)
  try { execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), p, out], { cwd: ROOT, stdio: 'ignore' }) } catch (e) { console.error('SALTATA:', p); continue }
  fatte.push({ sorgente: p, file: out })
}

const { chromium } = await import('playwright-core')
const server = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise((r) => setTimeout(r, 700))
const browser = await chromium.launch({ executablePath: trovaChromium() })
const misure = []
try {
  for (const larghezza of LARGHEZZE) {
    const ctx = await browser.newContext({ viewport: { width: larghezza, height: 2000 } })
    const pg = await ctx.newPage()
    await preparaPagina(pg)
    for (const f of fatte) {
      await pg.goto(`http://127.0.0.1:${PORTA}/${f.file}`, { waitUntil: 'load' })
      await attendiImmagini(pg)
      misure.push({ pagina: f.sorgente, larghezza, ...(await pg.evaluate(SONDA)) })
    }
    await ctx.close()
  }
} finally {
  await browser.close(); server.kill()
  for (const f of fatte) { try { rmSync(join(KIT, f.file)) } catch {} }
}

mkdirSync(DUMPS, { recursive: true })
writeFileSync(join(DUMPS, 'stacco-fasce.json'), JSON.stringify({ larghezze: LARGHEZZE, misure }, null, 0))

if (process.argv.includes('--solo-negativi')) {
  let n = 0
  for (const m of misure) for (const c of (m.confini || [])) if (c.stacco < 0) { n++; console.log(`${String(c.stacco).padStart(6)}  @${String(m.larghezza).padEnd(5)} ${m.pagina}   ${c.sopra}  ⇢  ${c.sotto}`) }
  console.log(`\nCONFINI NEGATIVI: ${n} su ${misure.reduce((a, m) => a + (m.confini || []).length, 0)} confini, ${misure.length} misure`)
  process.exit(0)
}
for (const m of misure) {
  console.log(`\n=== ${m.pagina}  @${m.larghezza}   main ${m.mainH}  pad ${JSON.stringify(m.mainPad)}  testa ${m.testa}  coda ${m.coda}`)
  m.figli.forEach((f, i) => console.log(`  [${String(i).padStart(2)}] h ${String(f.h).padStart(9)}  mar ${JSON.stringify(f.mar).padEnd(12)} pad ${JSON.stringify(f.pad).padEnd(12)} ${f.classi || f.tag}`))
  console.log('  confini:')
  for (const c of m.confini) console.log(`     ${String(c.stacco).padStart(7)}   ${c.sopra}  ⇢  ${c.sotto}`)
}
