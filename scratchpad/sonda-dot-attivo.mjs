// Il puntino ATTIVO ha background trasparente: chi disegna il riempimento progressivo?
// Cerca figli, pseudo-elementi e regole applicate.
import { readdirSync, existsSync } from 'node:fs'; import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
const ROOT = new URL('..', import.meta.url).pathname, KIT = join(ROOT, 'kit_posteit_current'), PORTA = 8131
function chr() { for (const d of readdirSync('/opt/pw-browsers')) for (const c of [join('/opt/pw-browsers', d, 'chrome-linux', 'chrome'), join('/opt/pw-browsers', d, 'chrome-linux', 'headless_shell')]) if (existsSync(c)) return c }
const { chromium } = await import('playwright-core')
const s = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' }); await new Promise(r => setTimeout(r, 700))
const b = await chromium.launch({ executablePath: chr(), args: ['--no-sandbox'] })
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), '/pages/posteit/home.shtml', '__gate_dot.html'], { cwd: ROOT })
for (const larghezza of [375, 1200]) {
  const pg = await b.newPage({ viewport: { width: larghezza, height: 900 } })
  await pg.goto(`http://localhost:${PORTA}/__gate_dot.html`, { waitUntil: 'networkidle' })
  await pg.waitForTimeout(1500)
  const r = await pg.evaluate(() => {
    const st = (el, pseudo, ...p) => { const s = getComputedStyle(el, pseudo); const o = {}; for (const k of p) o[k] = s[k]; return o }
    const li = document.querySelector('#content-abstract-hero .slick-dots li.slick-active')
    if (!li) return { assente: true }
    const btn = li.querySelector('button')
    const box = el => { const r = el.getBoundingClientRect(); return { x: +r.x.toFixed(2), y: +r.y.toFixed(2), w: +r.width.toFixed(2), h: +r.height.toFixed(2) } }
    return {
      htmlLi: li.outerHTML.slice(0, 300),
      btn: { ...box(btn), ...st(btn, null, 'backgroundColor', 'backgroundImage', 'overflow', 'position') },
      before: st(btn, '::before', 'content', 'backgroundColor', 'width', 'height', 'position', 'left', 'animation', 'animationDuration'),
      after: st(btn, '::after', 'content', 'backgroundColor', 'width', 'height', 'position', 'left', 'animation', 'animationDuration'),
      figli: Array.from(btn.children).map(c => ({ tag: c.tagName, classi: c.className, ...box(c), ...st(c, null, 'backgroundColor', 'width') })),
      liBefore: st(li, '::before', 'content', 'backgroundColor', 'width', 'height'),
      liAfter: st(li, '::after', 'content', 'backgroundColor', 'width', 'height')
    }
  })
  await pg.close(); console.log('\n== ' + larghezza + ' =='); console.log(JSON.stringify(r, null, 1))
}
await b.close(); s.kill()
