// Barra filtri di cerca-mappa: .content-filter-button, .btn-filter-search e la pista.
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { preparaPagina, attendiImmagini } from '../../tools/gate/eager.mjs'
import { trovaChromium } from '../../tools/gate/chromium.mjs'
const ROOT = '/home/user/posteit-code-connect', KIT = join(ROOT, 'kit_posteit_current'), P = 8279
const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(P)], { cwd: KIT, stdio: 'ignore' })
await new Promise((r) => setTimeout(r, 700))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), process.argv[2], '__fl.html'], { cwd: ROOT })
for (const L of [414, 768, 1024, 1334]) {
  const pg = await b.newPage({ viewport: { width: L, height: 1000 }, deviceScaleFactor: 1 })
  await preparaPagina(pg)
  await pg.goto(`http://localhost:${P}/__fl.html`, { waitUntil: 'networkidle', timeout: 45000 })
  await attendiImmagini(pg)
  const out = await pg.evaluate(() => {
    const r2 = (n) => Math.round(n * 100) / 100, res = []
    for (const sel of ['.content-filter-button', '.btn-filter-search', '.slick-scroll-filter']) {
      document.querySelectorAll(sel).forEach((el, i) => {
        const r = el.getBoundingClientRect(), s = getComputedStyle(el)
        res.push(`${sel}[${i}] ${r2(r.width)}x${r2(r.height)} p=${s.paddingTop}/${s.paddingBottom} m=${s.marginTop}/${s.marginBottom} h=${s.height}`)
      })
    }
    return res.length ? res : ['niente']
  })
  console.log(`=== ${L}`)
  for (const o of out) console.log('  ' + o)
  await pg.close()
}
await b.close(); srv.kill()
