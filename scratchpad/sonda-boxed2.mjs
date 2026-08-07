// La catena dal .container a .advantage-specs sulla pagina boxed: chi decide la larghezza.
import { readdirSync, existsSync } from 'node:fs'; import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
const ROOT = new URL('..', import.meta.url).pathname, KIT = join(ROOT, 'kit_posteit_current'), PORTA = 8159
function chr() { for (const d of readdirSync('/opt/pw-browsers')) for (const c of [join('/opt/pw-browsers', d, 'chrome-linux', 'chrome'), join('/opt/pw-browsers', d, 'chrome-linux', 'headless_shell')]) if (existsSync(c)) return c }
const { chromium } = await import('playwright-core')
const s = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' }); await new Promise(r => setTimeout(r, 700))
const b = await chromium.launch({ executablePath: chr(), args: ['--no-sandbox'] })
execFileSync('python3', [join(ROOT,'tools','ssi_inline.py'), '/pages/posteit/scheda-concept-b04-boxed.shtml', '__gate_bx2.html'], { cwd: ROOT })
for (const larghezza of [375, 768, 992, 1200]) {
  const pg = await b.newPage({ viewport: { width: larghezza, height: 900 } })
  await pg.goto(`http://localhost:${PORTA}/__gate_bx2.html`, { waitUntil: 'networkidle' })
  const r = await pg.evaluate(() => {
    const specs = document.querySelector('.advantage-specs')
    const cat = []
    let n = specs
    while (n && n !== document.body) {
      const k = getComputedStyle(n), q = n.getBoundingClientRect()
      cat.push({ tag: n.tagName.toLowerCase() + (n.className ? '.' + String(n.className).trim().split(/\s+/).join('.') : ''),
        w: +q.width.toFixed(2), x: +q.x.toFixed(2), pad: k.paddingLeft + '/' + k.paddingRight, mar: k.marginLeft + '/' + k.marginRight })
      n = n.parentElement
    }
    return cat
  })
  await pg.close()
  console.log('\n== ' + larghezza + ' ==')
  r.forEach(x => console.log('  ' + JSON.stringify(x)))
}
await b.close(); s.kill()
