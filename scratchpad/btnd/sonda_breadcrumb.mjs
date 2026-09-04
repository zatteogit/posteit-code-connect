// Misura il separatore del breadcrumb sul kit: `li`, contenuto e distanze.
// Lo pseudo `::before` non ha una scatola propria, quindi il separatore si
// deriva dalla distanza fra il contenuto di un `li` e quello del successivo.
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { preparaPagina, attendiImmagini } from '../../tools/gate/eager.mjs'
import { trovaChromium } from '../../tools/gate/chromium.mjs'
const ROOT = '/home/user/posteit-code-connect', KIT = join(ROOT, 'kit_posteit_current'), P = 8253
const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(P)], { cwd: KIT, stdio: 'ignore' })
await new Promise((r) => setTimeout(r, 700))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
const pagine = process.argv.slice(2)
for (const path of pagine) {
  execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), path, '__sbc.html'], { cwd: ROOT })
  for (const L of [414, 768, 1024, 1334]) {
    const pg = await b.newPage({ viewport: { width: L, height: 1000 }, deviceScaleFactor: 1 })
    await preparaPagina(pg)
    await pg.goto(`http://localhost:${P}/__sbc.html`, { waitUntil: 'networkidle', timeout: 45000 })
    await attendiImmagini(pg)
    const out = await pg.evaluate(() => {
      const r2 = (n) => Math.round(n * 100) / 100, res = []
      for (const ol of document.querySelectorAll('.breadcrumb')) {
        const ob = ol.getBoundingClientRect()
        if (!ob.width) { res.push(`  ${ol.className} NON RESO`); continue }
        const s = getComputedStyle(ol)
        res.push(`  «${ol.className}» ${r2(ob.width)}x${r2(ob.height)} p=${s.paddingTop}/${s.paddingBottom}`)
        let prevFine = null
        for (const li of ol.children) {
          const lb = li.getBoundingClientRect()
          const c = li.firstElementChild || li
          const cb = c.getBoundingClientRect()
          const bef = getComputedStyle(li, '::before')
          res.push(`    li ${r2(lb.width)}x${r2(lb.height)} x=${r2(lb.left - ob.left)}`
            + ` | contenuto ${c.tagName.toLowerCase()} ${r2(cb.width)} x=${r2(cb.left - ob.left)}`
            + ` | ::before content=${JSON.stringify(bef.content)} pad=${bef.paddingLeft}/${bef.paddingRight}`
            + (prevFine !== null ? ` | GAP dal precedente = ${r2(cb.left - prevFine)}` : ''))
          prevFine = cb.right
        }
      }
      return res
    })
    console.log(`=== ${path.split('/').pop()} @ ${L}`)
    for (const o of out) console.log(o)
    await pg.close()
  }
}
await b.close(); srv.kill()
