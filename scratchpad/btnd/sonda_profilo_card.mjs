// Griglia card di `profilo`: righe, celle e card con y assolute e altezze.
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { preparaPagina, attendiImmagini } from '../../tools/gate/eager.mjs'
import { trovaChromium } from '../../tools/gate/chromium.mjs'
const ROOT = '/home/user/posteit-code-connect', KIT = join(ROOT, 'kit_posteit_current'), P = 8271
const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(P)], { cwd: KIT, stdio: 'ignore' })
await new Promise((r) => setTimeout(r, 700))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), '/pages/posteit-area/private/myposte/profilo.shtml', '__pf.html'], { cwd: ROOT })
for (const L of [414, 768, 1024, 1334]) {
  const pg = await b.newPage({ viewport: { width: L, height: 1000 }, deviceScaleFactor: 1 })
  await preparaPagina(pg)
  await pg.goto(`http://localhost:${P}/__pf.html`, { waitUntil: 'networkidle', timeout: 45000 })
  await attendiImmagini(pg)
  const out = await pg.evaluate(() => {
    const r2 = (n) => Math.round(n * 100) / 100, res = []
    const blocco = document.querySelector('#content-main') || document.querySelectorAll('main > .content')[1]
    if (!blocco) return ['nessun blocco']
    const bb = blocco.getBoundingClientRect(), sy = scrollY
    res.push(`blocco «${blocco.className}»#${blocco.id} y=${r2(bb.top + sy)} h=${r2(bb.height)}`)
    blocco.querySelectorAll('.row').forEach((row, i) => {
      const rb = row.getBoundingClientRect(), rs = getComputedStyle(row)
      res.push(` row[${i}] «${row.className}» y=${r2(rb.top + sy)} h=${r2(rb.height)} m=${rs.marginTop}/${rs.marginBottom}`)
      row.querySelectorAll(':scope > [class*="col-"]').forEach((c, j) => {
        const cb = c.getBoundingClientRect(), cs = getComputedStyle(c)
        res.push(`   col[${j}] «${c.className}» x=${r2(cb.left)} y=${r2(cb.top + sy)} ${r2(cb.width)}x${r2(cb.height)} m=${cs.marginTop}/${cs.marginBottom} p=${cs.paddingTop}/${cs.paddingBottom}`)
        c.querySelectorAll(':scope > .panel').forEach((p) => {
          const pb = p.getBoundingClientRect(), ps = getComputedStyle(p)
          res.push(`      panel «${p.className}» y=${r2(pb.top + sy)} ${r2(pb.width)}x${r2(pb.height)} m=${ps.marginTop}/${ps.marginBottom} minH=${ps.minHeight}`)
        })
      })
    })
    return res
  })
  console.log(`=== ${L}`)
  for (const o of out) console.log('  ' + o)
  await pg.close()
}
await b.close(); srv.kill()
