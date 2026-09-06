// y ASSOLUTE nel documento di #content-main e dei suoi .content-wrap, per sapere
// dove cadono davvero le due onde (::before del primo wrap, ::after dell'ultimo).
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { preparaPagina, attendiImmagini } from '../../tools/gate/eager.mjs'
import { trovaChromium } from '../../tools/gate/chromium.mjs'
const ROOT = '/home/user/posteit-code-connect', KIT = join(ROOT, 'kit_posteit_current'), P = 8267
const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(P)], { cwd: KIT, stdio: 'ignore' })
await new Promise((r) => setTimeout(r, 700))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), '/pages/posteit/home.shtml', '__oy.html'], { cwd: ROOT })
const res = {}
for (const L of [414, 768, 1024, 1334]) {
  const pg = await b.newPage({ viewport: { width: L, height: 1000 }, deviceScaleFactor: 1 })
  await preparaPagina(pg)
  await pg.goto(`http://localhost:${P}/__oy.html`, { waitUntil: 'networkidle', timeout: 45000 })
  await attendiImmagini(pg)
  res[L] = await pg.evaluate(() => {
    const r2 = (n) => Math.round(n * 100) / 100
    const mw = document.querySelector('#content-main')
    const r = mw.getBoundingClientRect(), sy = window.scrollY
    const wraps = [...mw.querySelectorAll(':scope > .content-wrap')].map((w, i) => {
      const wb = w.getBoundingClientRect()
      const be = getComputedStyle(w, '::before'), af = getComputedStyle(w, '::after')
      return {
        i, top: r2(wb.top + sy), bottom: r2(wb.bottom + sy), h: r2(wb.height),
        before: be.content !== 'none' ? { h: be.height, top: be.top } : null,
        after: af.content !== 'none' ? { h: af.height, bottom: af.bottom } : null,
      }
    })
    return { blocco: { top: r2(r.top + sy), bottom: r2(r.bottom + sy), h: r2(r.height) }, wraps }
  })
  await pg.close()
}
console.log(JSON.stringify(res, null, 1))
await b.close(); srv.kill()
