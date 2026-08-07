// Due domande sul .list-check del kit:
//  1. una voce che contiene un <a> di che colore rende? (commenti «perché qui sono blu?» e
//     «questa dovrebbe essere nera»)
//  2. il bullet resta in alto quando il testo va a capo? (commento «in kit e' sempre in alto»)
// Il punto 2 si misura confrontando la posizione del disco fra una voce a UNA riga e una a DUE.
import { readdirSync, existsSync } from 'node:fs'; import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
const ROOT = new URL('..', import.meta.url).pathname, KIT = join(ROOT, 'kit_posteit_current'), PORTA = 8139
function chr() { for (const d of readdirSync('/opt/pw-browsers')) for (const c of [join('/opt/pw-browsers', d, 'chrome-linux', 'chrome'), join('/opt/pw-browsers', d, 'chrome-linux', 'headless_shell')]) if (existsSync(c)) return c }
const { chromium } = await import('playwright-core')
const s = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' }); await new Promise(r => setTimeout(r, 700))
const b = await chromium.launch({ executablePath: chr(), args: ['--no-sandbox'] })
const pagine = [
  ['/pages/posteit/scheda-concept-a01-elenco.shtml', 'a01'],
  ['/pages/posteit/scheda-concept-b04-boxed.shtml', 'b04'],
  ['/pages/posteit/scheda-concept-b01-elenco.shtml', 'b01-dark'],
  ['/index.shtml', 'index']
]
for (const [url, et] of pagine) {
  const slug = '__gate_lcl_' + et.replace(/[^a-z0-9]/gi, '_') + '.html'
  try { execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), url, slug], { cwd: ROOT }) } catch (e) { console.log('\n' + et + ': ' + String(e.message).slice(0, 70)); continue }
  for (const larghezza of [375, 1200]) {
    const pg = await b.newPage({ viewport: { width: larghezza, height: 900 } })
    await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle' })
    const r = await pg.evaluate(() => {
      const res = { conLink: [], bullet: [] }
      for (const li of Array.from(document.querySelectorAll('ul.list-check li'))) {
        const a = li.querySelector('a')
        const cs = getComputedStyle(li), rb = li.getBoundingClientRect(), bef = getComputedStyle(li, '::before')
        const righe = Math.round(rb.height / parseFloat(cs.lineHeight))
        // il disco e' un ::before assoluto: top e' relativo al li
        res.bullet.push({ testo: li.textContent.trim().slice(0, 22), righe, hLi: +rb.height.toFixed(1), lineHeight: cs.lineHeight, topDisco: bef.top, dark: !!li.closest('.mode-dark') })
        if (a) res.conLink.push({ testo: a.textContent.trim().slice(0, 26), coloreA: getComputedStyle(a).color, coloreLi: cs.color, decorazione: getComputedStyle(a).textDecorationLine, dark: !!li.closest('.mode-dark') })
      }
      res.bullet = res.bullet.slice(0, 8); res.conLink = res.conLink.slice(0, 5)
      return res
    })
    await pg.close()
    console.log('\n== ' + et + ' @ ' + larghezza + ' ==')
    console.log(' voci con <a>:', JSON.stringify(r.conLink))
    r.bullet.forEach(x => console.log('  bullet', JSON.stringify(x)))
  }
}
await b.close(); s.kill()
