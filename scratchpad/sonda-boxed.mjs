// .advantage-specs e i suoi box: spazi orizzontali fra i box e spazio sopra il gruppo.
import { readdirSync, existsSync } from 'node:fs'; import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
const ROOT = new URL('..', import.meta.url).pathname, KIT = join(ROOT, 'kit_posteit_current'), PORTA = 8157
function chr() { for (const d of readdirSync('/opt/pw-browsers')) for (const c of [join('/opt/pw-browsers', d, 'chrome-linux', 'chrome'), join('/opt/pw-browsers', d, 'chrome-linux', 'headless_shell')]) if (existsSync(c)) return c }
const { chromium } = await import('playwright-core')
const s = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' }); await new Promise(r => setTimeout(r, 700))
const b = await chromium.launch({ executablePath: chr(), args: ['--no-sandbox'] })
for (const [url, et] of [['/pages/posteit/scheda-concept-b04-boxed.shtml','b04'],['/pages/posteit/scheda-concept-a04-boxed.shtml','a04']]) {
  const slug = '__gate_bx_' + et + '.html'
  try { execFileSync('python3', [join(ROOT,'tools','ssi_inline.py'), url, slug], { cwd: ROOT }) } catch (e) { console.log(et, 'KO', e.message.slice(0,60)); continue }
  for (const larghezza of [375, 768, 992, 1200]) {
    const pg = await b.newPage({ viewport: { width: larghezza, height: 900 } })
    await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle' })
    const r = await pg.evaluate(() => {
      const specs = document.querySelector('.advantage-specs'); if (!specs) return null
      const cs = getComputedStyle(specs), rb = specs.getBoundingClientRect()
      const box = Array.from(specs.children).map(c => { const k = getComputedStyle(c), q = c.getBoundingClientRect()
        return { w: +q.width.toFixed(2), h: +q.height.toFixed(2), x: +q.x.toFixed(2), pad: k.padding, margin: k.margin, bordo: k.borderWidth + ' ' + k.borderColor, raggio: k.borderRadius, bg: k.backgroundColor } })
      const prec = specs.previousElementSibling
      return { specs: { w: +rb.width.toFixed(2), h: +rb.height.toFixed(2), display: cs.display, gap: cs.gap, margin: cs.margin, padding: cs.padding },
        gapReale: box.length > 1 ? +(box[1].x - (box[0].x + box[0].w)).toFixed(2) : null,
        prec: prec ? { tag: prec.tagName + '.' + prec.className, mb: getComputedStyle(prec).marginBottom, bottom: +prec.getBoundingClientRect().bottom.toFixed(2) } : null,
        spazioSopra: prec ? +(rb.top - prec.getBoundingClientRect().bottom).toFixed(2) : null, box }
    })
    await pg.close()
    console.log('\n== ' + et + ' @ ' + larghezza + ' ==\n' + JSON.stringify(r))
  }
}
await b.close(); s.kill()
