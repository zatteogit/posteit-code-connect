// SGUARDO: scatti mirati di un pezzo del modulo boxed nel kit vero (file «__*» temporanei, poi cancellati).
//   NODE_PATH=$(npm root -g) node scratchpad/campi-boxati/sguardo.mjs <nome> <larghezze,...> '<js che prepara e restituisce un selettore>'
import { readFileSync, writeFileSync, rmSync, mkdirSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { execFileSync } from 'node:child_process'
import { createRequire } from 'node:module'
import { trovaChromium } from '../../tools/gate/chromium.mjs'
const require = createRequire(join(process.env.NODE_PATH || '', 'x')); const { chromium } = require('playwright')
const QUI = dirname(new URL(import.meta.url).pathname), REPO = join(QUI, '..', '..'), KIT = join(REPO, 'kit_posteit_current'), PKG = join(REPO, 'consegna/nuova-ui-moduli')
const OUT = join(QUI, 'audit', 'sguardi'); mkdirSync(OUT, { recursive: true })
const [nome, larghezze, prep] = process.argv.slice(2)
const tmp = ['__focus-ring-proposta.css', '__hover-proposta.css', '__fondi-proposta.css', '__tema-scuro-proposta.css', '__form-boxed.css', '__form-boxed.js', '__genericform-boxed.html', '__sg.shtml', '__sg.html']
writeFileSync(join(KIT, '__form-boxed.css'), readFileSync(join(PKG, 'assets-da/core/css/form-boxed.css')))
for (const p of ['focus-ring-proposta', 'hover-proposta', 'fondi-proposta', 'tema-scuro-proposta']) writeFileSync(join(KIT, '__' + p + '.css'), readFileSync(join(PKG, 'assets-da/core/css/' + p + '.css')))
writeFileSync(join(KIT, '__form-boxed.js'), readFileSync(join(PKG, 'assets-da/core/js/form-boxed.js')))
writeFileSync(join(KIT, '__genericform-boxed.html'), readFileSync(join(PKG, 'includes-da/object/pills-light-genericform-boxed.html')))
writeFileSync(join(KIT, '__sg.shtml'), readFileSync(join(PKG, 'pages/posteit-area/form-generic/form-boxed.shtml'), 'utf8')
  .replace('/assets-da/core/css/form-boxed.css', '/__form-boxed.css').replace('/assets-da/core/css/focus-ring-proposta.css', '/__focus-ring-proposta.css').replace('/assets-da/core/css/hover-proposta.css', '/__hover-proposta.css').replace('/assets-da/core/css/fondi-proposta.css', '/__fondi-proposta.css').replace('/assets-da/core/css/tema-scuro-proposta.css', '/__tema-scuro-proposta.css').replace('/assets-da/core/js/form-boxed.js', '/__form-boxed.js')
  .replace('/includes-da/object/pills-light-genericform-boxed.html', '/__genericform-boxed.html'))
const b = await chromium.launch({ executablePath: trovaChromium() })
try {
  execFileSync('python3', [join(REPO, 'tools/ssi_inline.py'), '/__sg.shtml', '__sg.html'], { cwd: REPO, stdio: 'ignore' })
  for (const w of larghezze.split(',').map(Number)) {
    const pg = await b.newPage({ viewport: { width: w, height: 900 }, deviceScaleFactor: 2 })
    await pg.goto('http://localhost:8077/__sg.html', { waitUntil: 'networkidle' })
    const f = new Function('pg', 'return (async () => {' + prep + '})()')
    const sel = await f(pg)
    await pg.waitForTimeout(400)
    const file = join(OUT, `${nome}-${w}.png`); await pg.locator(sel).first().screenshot({ path: file }); console.log(file)
    await pg.close()
  }
} finally { await b.close(); for (const f of tmp) rmSync(join(KIT, f), { force: true }) }
