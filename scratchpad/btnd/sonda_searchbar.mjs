// .form-searchbar .form-control: dove comincia il testo (bordo + padding sinistro).
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { preparaPagina, attendiImmagini } from '../../tools/gate/eager.mjs'
import { trovaChromium } from '../../tools/gate/chromium.mjs'
const ROOT = '/home/user/posteit-code-connect', KIT = join(ROOT, 'kit_posteit_current'), P = 8277
const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(P)], { cwd: KIT, stdio: 'ignore' })
await new Promise((r) => setTimeout(r, 700))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
for (const [slug, path] of [['documentale', '/pages/posteit/documentale.shtml'], ['cerca', '/pages/posteit/cerca.shtml']]) {
  try { execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), path, '__sb.html'], { cwd: ROOT }) }
  catch (e) { console.log(slug, 'NON RISOLTO'); continue }
  for (const L of [414, 1334]) {
    const pg = await b.newPage({ viewport: { width: L, height: 1000 }, deviceScaleFactor: 1 })
    await preparaPagina(pg)
    await pg.goto(`http://localhost:${P}/__sb.html`, { waitUntil: 'networkidle', timeout: 45000 })
    await attendiImmagini(pg)
    const out = await pg.evaluate(() => {
      const r2 = (n) => Math.round(n * 100) / 100, res = []
      document.querySelectorAll('.form-searchbar .form-control').forEach((el, i) => {
        const s = getComputedStyle(el), r = el.getBoundingClientRect()
        res.push(`[${i}] ${r2(r.width)}x${r2(r.height)} bl=${s.borderLeftWidth} pl=${s.paddingLeft} pr=${s.paddingRight} radius=${s.borderRadius} => testo a ${r2(parseFloat(s.borderLeftWidth) + parseFloat(s.paddingLeft))}`)
      })
      return res.length ? res : ['nessun .form-searchbar .form-control']
    })
    console.log(`=== ${slug} @ ${L}`)
    for (const o of out) console.log('  ' + o)
    await pg.close()
  }
}
await b.close(); srv.kill()
