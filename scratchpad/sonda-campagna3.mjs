// Lo stack verticale dentro .campaign-text-wrap, elemento per elemento, con i margini.
import { readdirSync, existsSync } from 'node:fs'; import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
const ROOT = new URL('..', import.meta.url).pathname, KIT = join(ROOT, 'kit_posteit_current'), PORTA = 8165
function chr() { for (const d of readdirSync('/opt/pw-browsers')) for (const c of [join('/opt/pw-browsers', d, 'chrome-linux', 'chrome'), join('/opt/pw-browsers', d, 'chrome-linux', 'headless_shell')]) if (existsSync(c)) return c }
const { chromium } = await import('playwright-core')
const s = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' }); await new Promise(r => setTimeout(r, 700))
const b = await chromium.launch({ executablePath: chr(), args: ['--no-sandbox'] })
execFileSync('python3', [join(ROOT,'tools','ssi_inline.py'), '/pages/posteit/home.shtml', '__gate_cp.html'], { cwd: ROOT })
for (const larghezza of [375, 768, 992, 1200]) {
  const pg = await b.newPage({ viewport: { width: larghezza, height: 1200 } })
  await pg.goto(`http://localhost:${PORTA}/__gate_cp.html`, { waitUntil: 'networkidle' })
  const r = await pg.evaluate(() => {
    const c = document.querySelector('.campaign-alfa')
    const wrap = c.querySelector('.campaign-text-wrap')
    const wb = wrap.getBoundingClientRect(), wk = getComputedStyle(wrap)
    const camm = (el, liv) => {
      const k = getComputedStyle(el), q = el.getBoundingClientRect()
      return { tag: el.tagName.toLowerCase() + (el.className ? '.' + String(el.className).trim().split(/\s+/).join('.') : ''),
        h: +q.height.toFixed(2), dy: +(q.y - wb.y).toFixed(2), mt: k.marginTop, mb: k.marginBottom, fs: k.fontSize + '/' + k.lineHeight, peso: k.fontWeight, pos: k.position,
        figli: liv > 0 ? Array.from(el.children).map(x => camm(x, liv - 1)) : undefined }
    }
    return { wrap: { w: +wb.width.toFixed(2), h: +wb.height.toFixed(2), pad: wk.padding, over: wk.overflow },
      figli: Array.from(wrap.children).map(x => camm(x, 1)) }
  })
  await pg.close()
  console.log('\n== ' + larghezza + ' ==\n' + JSON.stringify(r, null, 1))
}
await b.close(); s.kill()
