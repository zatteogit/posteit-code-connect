// .campaign-alfa: altezze e box del blocco testo contro la foto, alle 4 larghezze.
import { readdirSync, existsSync } from 'node:fs'; import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
const ROOT = new URL('..', import.meta.url).pathname, KIT = join(ROOT, 'kit_posteit_current'), PORTA = 8161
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
    const bx = e => { const q = e.getBoundingClientRect(); const k = getComputedStyle(e); return { w: +q.width.toFixed(2), h: +q.height.toFixed(2), y: +q.y.toFixed(2), pad: k.padding, over: k.overflow, ff: k.fontSize + '/' + k.lineHeight } }
    const out = { campaign: bx(c) }
    for (const sel of ['.picture-wrap', '.campaign-text-wrap', '.box-editable-area', 'h2', 'p.fs-large', 'p.fs-small', '.btn-container', '.disclaimer']) {
      const e = c.querySelector(sel); if (e) out[sel] = bx(e)
    }
    const p = c.querySelector('p.fs-small')
    if (p) out.testoSmall = p.textContent.trim().replace(/\s+/g,' ')
    const pl = c.querySelector('p.fs-large'); if (pl) out.testoLarge = pl.textContent.trim().replace(/\s+/g,' ')
    const h2 = c.querySelector('h2'); if (h2) out.testoH2 = h2.textContent.trim()
    const d = c.querySelector('.disclaimer'); if (d) out.testoDisc = d.textContent.trim().replace(/\s+/g,' ')
    return out
  })
  await pg.close()
  console.log('\n== ' + larghezza + ' ==\n' + JSON.stringify(r, null, 1))
}
await b.close(); s.kill()
