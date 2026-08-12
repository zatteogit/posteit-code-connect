// SCATTO D'ELEMENTO — un nodo del kit, a scala 4, con contesto.
//
// PERCHE' ESISTE: `sonda_dom.mjs` risponde «quanto e' grande» ma non «che
// aspetto ha», e i dettagli che l'occhio nota (raggio, spessore, allineamento
// di uno pseudo-elemento) NON sono leggibili da `getComputedStyle`: la casella
// di una checkbox e' un `::after`, e nessuna API di misura la restituisce come
// nodo. L'unica prova e' il pixel.
//
// Stesso protocollo di `sonda_dom.mjs` (PIANO-CONSEGNA §4): `loading = eager`
// prima del parse, niente scroll, carosello fermo, animazioni spente dopo.
//
// USO:
//   node tools/gate/scatta_elemento.mjs --pagina=form-privacy --larghezza=414 \
//        --sel='.form-group.m-0 .form-check' --indice=0 --scala=4 \
//        --margine=8 --out=scratchpad/x.png
import { readdirSync, existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { INIT_EAGER, attendiImmagini } from './eager.mjs'

const ROOT = new URL('../..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const arg = (k, d) => (process.argv.find(a => a.startsWith(`--${k}=`)) || `=${d}`).split('=').slice(1).join('=')
const PAGINA = arg('pagina', '')
const LARG = Number(arg('larghezza', 414))
const SEL = arg('sel', '')
const IDX = Number(arg('indice', 0))
const SCALA = Number(arg('scala', 4))
const MARG = Number(arg('margine', 8))
const OUT = arg('out', '')
const PORTA = Number(arg('porta', 8250))
if (!PAGINA || !SEL || !OUT) { console.error("USO: --pagina= --sel= --out= [--larghezza=414] [--indice=0] [--scala=4] [--margine=8]"); process.exit(2) }

const chrome = () => {
  for (const d of readdirSync('/opt/pw-browsers'))
    for (const c of [join('/opt/pw-browsers', d, 'chrome-linux', 'chrome'),
                     join('/opt/pw-browsers', d, 'chrome-linux', 'headless_shell')])
      if (existsSync(c)) return c
  throw new Error('Chromium non trovato in /opt/pw-browsers')
}

const riga = readFileSync(join(ROOT, 'scratchpad', 'pagine.tsv'), 'utf8').trim().split('\n')
  .map(r => r.split('\t')).find(([n]) => n === PAGINA)
if (!riga) throw new Error(`pagina «${PAGINA}» assente da scratchpad/pagine.tsv`)
const slug = `__elem_${PAGINA.replace(/[^a-z0-9]/gi, '_')}.html`
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), riga[1], slug], { cwd: ROOT })

const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 700))
const br = await chromium.launch({ executablePath: chrome() })
try {
  const pg = await br.newPage({ viewport: { width: LARG, height: 1000 }, deviceScaleFactor: SCALA })
  await pg.addInitScript(INIT_EAGER)
  await pg.goto(`http://127.0.0.1:${PORTA}/${slug}`, { waitUntil: 'networkidle' })
  await attendiImmagini(pg)
  await pg.addStyleTag({ content: '*,*::before,*::after{animation:none!important;transition:none!important}' })
  const box = await pg.evaluate(([sel, i, m]) => {
    const n = document.querySelectorAll(sel)[i]
    if (!n) return null
    const r = n.getBoundingClientRect()
    return { x: Math.max(0, r.x - m), y: Math.max(0, r.y - m), width: r.width + 2 * m, height: r.height + 2 * m,
             vero: { x: r.x, y: r.y, w: r.width, h: r.height } }
  }, [SEL, IDX, MARG])
  if (!box) throw new Error(`selettore «${SEL}» indice ${IDX}: nessun nodo`)
  // il nodo puo' stare sotto la piega: si allarga il viewport invece di scorrere
  await pg.setViewportSize({ width: LARG, height: Math.ceil(box.y + box.height + 40) })
  await pg.screenshot({ path: join(ROOT, OUT), clip: { x: box.x, y: box.y, width: box.width, height: box.height } })
  console.log(JSON.stringify({ out: OUT, scala: SCALA, elemento: box.vero }))
} finally { await br.close(); srv.kill() }
