// Il marchio nel footer del kit: scatola resa, catena dei contenitori e margini.
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { preparaPagina, attendiImmagini } from '../../tools/gate/eager.mjs'
import { trovaChromium } from '../../tools/gate/chromium.mjs'
const ROOT = '/home/user/posteit-code-connect', KIT = join(ROOT, 'kit_posteit_current'), P = 8257
const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(P)], { cwd: KIT, stdio: 'ignore' })
await new Promise((r) => setTimeout(r, 700))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
for (const path of process.argv.slice(2)) {
  execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), path, '__sfl.html'], { cwd: ROOT })
  for (const L of [414, 768, 1024, 1334]) {
    const pg = await b.newPage({ viewport: { width: L, height: 1000 }, deviceScaleFactor: 1 })
    await preparaPagina(pg)
    await pg.goto(`http://localhost:${P}/__sfl.html`, { waitUntil: 'networkidle', timeout: 45000 })
    await attendiImmagini(pg)
    const out = await pg.evaluate(() => {
      const r2 = (n) => Math.round(n * 100) / 100, res = []
      const w = document.querySelector('.wrap-logo')
      if (!w) return ['.wrap-logo non trovato']
      const img = w.querySelector('img')
      const wb = w.getBoundingClientRect(), ib = img.getBoundingClientRect()
      const ws = getComputedStyle(w), is = getComputedStyle(img)
      res.push(`wrap-logo «${w.className}» ${r2(wb.width)}x${r2(wb.height)}`
        + ` m=${ws.marginTop}/${ws.marginRight}/${ws.marginBottom}/${ws.marginLeft}`
        + ` p=${ws.paddingTop}/${ws.paddingBottom} ta=${ws.textAlign} float=${ws.float} display=${ws.display}`)
      res.push(`  img ${r2(ib.width)}x${r2(ib.height)} x=${r2(ib.left - wb.left)} y=${r2(ib.top - wb.top)}`
        + ` naturale ${img.naturalWidth}x${img.naturalHeight} src=${(img.currentSrc || '').split('/').pop()}`
        + ` display=${is.display} mw=${is.maxWidth}`)
      return res
    })
    console.log(`=== ${path.split('/').pop()} @ ${L}`)
    for (const o of out) console.log('  ' + o)
    await pg.close()
  }
}
await b.close(); srv.kill()
