// .list-check, ogni proprieta' che il componente Figma modella, su piu' pagine e larghezze.
// Serve a decidere il commento «questa dovrebbe essere nera»: disco, glifo, etichetta.
import { readdirSync, existsSync } from 'node:fs'; import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
const ROOT = new URL('..', import.meta.url).pathname, KIT = join(ROOT, 'kit_posteit_current'), PORTA = 8137
function chr() { for (const d of readdirSync('/opt/pw-browsers')) for (const c of [join('/opt/pw-browsers', d, 'chrome-linux', 'chrome'), join('/opt/pw-browsers', d, 'chrome-linux', 'headless_shell')]) if (existsSync(c)) return c }
const { chromium } = await import('playwright-core')
const s = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' }); await new Promise(r => setTimeout(r, 700))
const b = await chromium.launch({ executablePath: chr(), args: ['--no-sandbox'] })
// pagine di produzione che rendono .list-check in contesti diversi
const pagine = [
  ['/pages/posteit/scheda-concept-a01-elenco.shtml', 'concept-a01 (display-pop)'],
  ['/pages/posteit/scheda.shtml', 'scheda'],
  ['/pages/posteit/home.shtml', 'home'],
  ['/pages/posteit/banner.shtml', 'banner']
]
for (const [url, et] of pagine) {
  const slug = '__gate_lc_' + et.replace(/[^a-z0-9]/gi, '_') + '.html'
  try { execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), url, slug], { cwd: ROOT }) } catch (e) { console.log('\n' + et + ': include non risolti — ' + String(e.message).slice(0, 80)); continue }
  for (const larghezza of [375, 1200]) {
    const pg = await b.newPage({ viewport: { width: larghezza, height: 900 } })
    await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle' })
    const r = await pg.evaluate(() => {
      const out = []
      const liste = Array.from(document.querySelectorAll('ul.list-check')).slice(0, 3)
      for (const ul of liste) {
        const li = ul.querySelector('li'); if (!li) continue
        const cs = getComputedStyle(li), bef = getComputedStyle(li, '::before'), aft = getComputedStyle(li, '::after')
        const rb = li.getBoundingClientRect()
        out.push({
          contenitore: (ul.closest('[class*=panel], [class*=abstract], [class*=main-pills], section, div') || {}).className || '',
          classi: ul.className,
          testo: li.textContent.trim().slice(0, 26),
          etichetta: cs.color, fs: cs.fontSize + '/' + cs.lineHeight, peso: cs.fontWeight,
          padding: cs.padding, altezzaLi: +rb.height.toFixed(2),
          disco: { bg: bef.backgroundColor, w: bef.width, h: bef.height, top: bef.top, left: bef.left, raggio: bef.borderRadius },
          glifo: { img: (aft.backgroundImage || '').replace(/.*iconset\//, '').slice(0, 40), w: aft.width, h: aft.height, size: aft.backgroundSize }
        })
      }
      return out
    })
    await pg.close()
    console.log('\n== ' + et + ' @ ' + larghezza + ' ==')
    r.forEach(x => console.log(' ' + JSON.stringify(x)))
  }
}
await b.close(); s.kill()
