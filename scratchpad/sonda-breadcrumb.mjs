// La breadcrumb: colore e decorazione di ogni voce, in contesto chiaro e in .mode-dark.
import { readdirSync, existsSync } from 'node:fs'; import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
const ROOT = new URL('..', import.meta.url).pathname, KIT = join(ROOT, 'kit_posteit_current'), PORTA = 8173
function chr() { for (const d of readdirSync('/opt/pw-browsers')) for (const c of [join('/opt/pw-browsers', d, 'chrome-linux', 'chrome'), join('/opt/pw-browsers', d, 'chrome-linux', 'headless_shell')]) if (existsSync(c)) return c }
const { chromium } = await import('playwright-core')
const s = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' }); await new Promise(r => setTimeout(r, 700))
const b = await chromium.launch({ executablePath: chr(), args: ['--no-sandbox'] })
for (const nome of ['scheda-concept-b01-elenco','scheda-concept-a01-elenco','scheda-concept-b04-boxed','home']) {
  const slug = '__gate_bc_' + nome + '.html'
  try { execFileSync('python3', [join(ROOT,'tools','ssi_inline.py'), '/pages/posteit/' + nome + '.shtml', slug], { cwd: ROOT }) } catch { continue }
  for (const larghezza of [1200, 375]) {
    const pg = await b.newPage({ viewport: { width: larghezza, height: 900 } })
    await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle' })
    const r = await pg.evaluate(() => {
      const bc = document.querySelector('.breadcrumb'); if (!bc) return null
      const dark = !!bc.closest('.mode-dark')
      const voci = Array.from(bc.querySelectorAll('li')).map((li, i) => {
        const a = li.querySelector('a'), sp = li.querySelector('span')
        const el = a || sp; if (!el) return null
        const c = getComputedStyle(el), rb = el.getBoundingClientRect()
        const bef = getComputedStyle(li, '::before')
        return { i, tag: el.tagName.toLowerCase(), attivo: li.classList.contains('active'),
          testo: el.textContent.trim().slice(0, 18), colore: c.color, deco: c.textDecorationLine, font: c.fontSize + '/' + c.lineHeight + ' w' + c.fontWeight, ls: c.letterSpacing,
          reso: !!(rb.width && rb.height), sep: bef.content && bef.content !== 'none' ? bef.content : null }
      }).filter(Boolean)
      return { dark, classiBc: bc.className, voci }
    })
    await pg.close()
    if (r) { console.log('\n== ' + nome + ' @ ' + larghezza + (r.dark ? '  [MODE-DARK]' : '  [chiaro]'))
      r.voci.forEach(x => console.log('   ' + JSON.stringify(x))) }
    else console.log('\n== ' + nome + ' @ ' + larghezza + ' : nessuna breadcrumb')
  }
}
await b.close(); s.kill()
