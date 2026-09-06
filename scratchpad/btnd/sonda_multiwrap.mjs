// `.content-multiwrap` di una pagina: fascia dipinta, wrap interni, le due onde
// (::before del primo wrap e ::after dell'ultimo) e i margini.
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { preparaPagina, attendiImmagini } from '../../tools/gate/eager.mjs'
import { trovaChromium } from '../../tools/gate/chromium.mjs'
const ROOT = '/home/user/posteit-code-connect', KIT = join(ROOT, 'kit_posteit_current'), P = 8261
const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(P)], { cwd: KIT, stdio: 'ignore' })
await new Promise((r) => setTimeout(r, 700))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
for (const path of process.argv.slice(2)) {
  execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), path, '__smw.html'], { cwd: ROOT })
  for (const L of [414, 768, 1024, 1334]) {
    const pg = await b.newPage({ viewport: { width: L, height: 1000 }, deviceScaleFactor: 1 })
    await preparaPagina(pg)
    await pg.goto(`http://localhost:${P}/__smw.html`, { waitUntil: 'networkidle', timeout: 45000 })
    await attendiImmagini(pg)
    const out = await pg.evaluate(() => {
      const r2 = (n) => Math.round(n * 100) / 100, res = []
      for (const mw of document.querySelectorAll('.content-multiwrap')) {
        const b0 = mw.getBoundingClientRect(), s = getComputedStyle(mw)
        res.push(`«${mw.className}»${mw.id ? '#' + mw.id : ''} ${r2(b0.width)}x${r2(b0.height)}`
          + ` m=${s.marginTop}/${s.marginBottom} p=${s.paddingTop}/${s.paddingBottom} bg=${s.backgroundColor}`)
        const wr = mw.querySelectorAll(':scope > .content-wrap')
        wr.forEach((w, i) => {
          const wb = w.getBoundingClientRect(), ws = getComputedStyle(w)
          const be = getComputedStyle(w, '::before'), af = getComputedStyle(w, '::after')
          res.push(`   wrap[${i}] ${r2(wb.width)}x${r2(wb.height)} y=${r2(wb.top - b0.top)}`
            + ` m=${ws.marginTop}/${ws.marginBottom} p=${ws.paddingTop}/${ws.paddingBottom}`)
          if (be.content !== 'none') res.push(`      ::before h=${be.height} top=${be.top} bg=${(be.backgroundImage || '').split('/').pop().slice(0, 30)}`)
          if (af.content !== 'none') res.push(`      ::after  h=${af.height} bottom=${af.bottom} bg=${(af.backgroundImage || '').split('/').pop().slice(0, 30)}`)
        })
      }
      return res.length ? res : ['nessun .content-multiwrap']
    })
    console.log(`=== ${path.split('/').pop()} @ ${L}`)
    for (const o of out) console.log('  ' + o)
    await pg.close()
  }
}
await b.close(); srv.kill()
