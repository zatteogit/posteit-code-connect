// Le frecce del carosello campaign: in flusso o assolute? e dove stanno?
import { readdirSync, existsSync } from 'node:fs'; import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
const ROOT = new URL('..', import.meta.url).pathname, KIT = join(ROOT, 'kit_posteit_current'), PORTA = 8163
function chr() { for (const d of readdirSync('/opt/pw-browsers')) for (const c of [join('/opt/pw-browsers', d, 'chrome-linux', 'chrome'), join('/opt/pw-browsers', d, 'chrome-linux', 'headless_shell')]) if (existsSync(c)) return c }
const { chromium } = await import('playwright-core')
const s = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' }); await new Promise(r => setTimeout(r, 700))
const b = await chromium.launch({ executablePath: chr(), args: ['--no-sandbox'] })
execFileSync('python3', [join(ROOT,'tools','ssi_inline.py'), '/pages/posteit/home.shtml', '__gate_cp.html'], { cwd: ROOT })
for (const larghezza of [375, 768, 992, 1200]) {
  const pg = await b.newPage({ viewport: { width: larghezza, height: 1200 } })
  await pg.goto(`http://localhost:${PORTA}/__gate_cp.html`, { waitUntil: 'networkidle' })
  const r = await pg.evaluate(() => {
    const c = document.querySelector('.campaign-alfa'); if (!c) return null
    const scroll = c.closest('.campaign-scroll') || c.parentElement
    const bx = (e, base) => { const q = e.getBoundingClientRect(), k = getComputedStyle(e), qb = base.getBoundingClientRect()
      return { pos: k.position, w: +q.width.toFixed(2), h: +q.height.toFixed(2), dx: +(q.x - qb.x).toFixed(2), dy: +(q.y - qb.y).toFixed(2), left: k.left, right: k.right, top: k.top, bottom: k.bottom } }
    const out = { campaignH: +c.getBoundingClientRect().height.toFixed(2) }
    const wrap = c.querySelector('.campaign-text-wrap')
    for (const sel of ['.slick-prev', '.slick-next', '.disclaimer', 'h2'])
      { const e = (scroll || document).querySelector(sel) || c.querySelector(sel); if (e) out[sel] = bx(e, wrap || c) }
    const h2 = c.querySelector('h2'); if (h2) { const k = getComputedStyle(h2); out.h2stile = { fs: k.fontSize, lh: k.lineHeight, peso: k.fontWeight, mar: k.margin, h: +h2.getBoundingClientRect().height.toFixed(2) } }
    const be = c.querySelector('.box-editable-area'); if (be) out.boxEditable = +be.getBoundingClientRect().height.toFixed(2)
    return out
  })
  await pg.close()
  console.log('\n== ' + larghezza + ' ==\n' + JSON.stringify(r))
}
await b.close(); s.kill()
