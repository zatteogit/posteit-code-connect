// Dentro le card `panel-cards-default mode-ctaset` di profilo: y relative alla card.
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { preparaPagina, attendiImmagini } from '../../tools/gate/eager.mjs'
import { trovaChromium } from '../../tools/gate/chromium.mjs'
const ROOT = '/home/user/posteit-code-connect', KIT = join(ROOT, 'kit_posteit_current'), P = 8273
const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(P)], { cwd: KIT, stdio: 'ignore' })
await new Promise((r) => setTimeout(r, 700))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), '/pages/posteit-area/private/myposte/profilo.shtml', '__pf2.html'], { cwd: ROOT })
for (const L of [414, 768, 1024, 1334]) {
  const pg = await b.newPage({ viewport: { width: L, height: 1000 }, deviceScaleFactor: 1 })
  await preparaPagina(pg)
  await pg.goto(`http://localhost:${P}/__pf2.html`, { waitUntil: 'networkidle', timeout: 45000 })
  await attendiImmagini(pg)
  const out = await pg.evaluate(() => {
    const r2 = (n) => Math.round(n * 100) / 100, res = []
    document.querySelectorAll('.panel-cards-default.mode-ctaset').forEach((p, i) => {
      if (i > 1) return
      const pb = p.getBoundingClientRect(), ps = getComputedStyle(p)
      res.push(`card[${i}] ${r2(pb.width)}x${r2(pb.height)} minH=${ps.minHeight} disp=${ps.display} flex=${ps.flexDirection}`)
      const desc = (n, pre, d) => {
        if (d > 2) return
        for (const c of n.children) {
          const cb = c.getBoundingClientRect(), cs = getComputedStyle(c)
          res.push(`${pre}«${c.className || c.tagName}» y=${r2(cb.top - pb.top)} ${r2(cb.width)}x${r2(cb.height)} m=${cs.marginTop}/${cs.marginBottom} p=${cs.paddingTop}/${cs.paddingBottom} flex=${cs.flex}`)
          desc(c, pre + '   ', d + 1)
        }
      }
      desc(p, '   ', 0)
    })
    return res
  })
  console.log(`=== ${L}`)
  for (const o of out) console.log('  ' + o)
  await pg.close()
}
await b.close(); srv.kill()
