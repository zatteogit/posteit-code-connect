// Geometria completa del gruppo OTP: quante caselle, quanto larghe, dove stanno.
// Serve a decidere se in Figma le caselle debbano essere FILL (e crescere con il
// contenitore) o FISSE a 32 con lo slack a destra — il kit dice una cosa sola, ma
// va letta sulle POSIZIONI, non sulle larghezze aggregate.
import { readdirSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'

const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8100
const LARGHEZZE = [375, 768, 992, 1200]
const PAGINA = '/pages/ui-elements-form.shtml'

function trovaChromium() {
  for (const d of readdirSync('/opt/pw-browsers')) {
    for (const c of [join('/opt/pw-browsers', d, 'chrome-linux', 'chrome'), join('/opt/pw-browsers', d, 'chrome-linux', 'headless_shell')]) {
      if (existsSync(c)) return c
    }
  }
  throw new Error('Chromium non trovato')
}

const SONDA = () => Array.from(document.querySelectorAll('.input-group-otp')).map(g => {
  const gr = g.getBoundingClientRect()
  const gs = getComputedStyle(g)
  const box = Array.from(g.querySelectorAll('input.form-control')).map(i => {
    const r = i.getBoundingClientRect()
    const s = getComputedStyle(i)
    return { w: Math.round(r.width * 100) / 100, h: Math.round(r.height * 100) / 100, x: Math.round((r.left - gr.left) * 100) / 100, mr: s.marginRight, box: s.boxSizing, decl: s.width }
  })
  return {
    gruppo: { w: Math.round(gr.width * 100) / 100, display: gs.display, width: gs.width },
    n: box.length,
    prima: box[0], ultima: box[box.length - 1],
    passo: box.length > 1 ? Math.round((box[1].x - box[0].x) * 100) / 100 : null,
    contenuto: box.length ? Math.round((box[box.length - 1].x + box[box.length - 1].w) * 100) / 100 : null
  }
})

const slugFile = '__gate_otp.html'
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), PAGINA, slugFile], { cwd: ROOT })
const { chromium } = await import('playwright-core')
const server = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 700))
const browser = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
try {
  for (const L of LARGHEZZE) {
    const page = await browser.newPage({ viewport: { width: L, height: 900 } })
    await page.goto(`http://localhost:${PORTA}/${slugFile}`, { waitUntil: 'networkidle' })
    const r = await page.evaluate(SONDA)
    await page.close()
    console.log(`\n═══ ${L}px  — ${r.length} gruppi`)
    r.forEach((g, i) => {
      console.log(`  [${i}] gruppo ${g.gruppo.w} (${g.gruppo.display}, css width ${g.gruppo.width})  caselle=${g.n}`)
      console.log(`      casella ${g.prima.w}×${g.prima.h} (css ${g.prima.decl}, ${g.prima.box}) margin-right ${g.prima.mr}`)
      console.log(`      passo ${g.passo}  contenuto ${g.contenuto}  slack ${Math.round((g.gruppo.w - g.contenuto) * 100) / 100}`)
    })
  }
} finally { await browser.close(); server.kill() }
