// Il prezzo precedente: `.previous-offer` contiene un <del>, ma la regola
// «diagonale» del kit e' scritta su `.previous-offer s` — e `s` non e' `del`.
// Da misurare: che decorazione rende davvero, e con che geometria.
import { readdirSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8111
function trovaChromium() {
  for (const d of readdirSync('/opt/pw-browsers')) {
    for (const c of [join('/opt/pw-browsers', d, 'chrome-linux', 'chrome'), join('/opt/pw-browsers', d, 'chrome-linux', 'headless_shell')]) if (existsSync(c)) return c
  }
  throw new Error('Chromium non trovato')
}
const { chromium } = await import('playwright-core')
const server = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 700))
const browser = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
try {
  const slug = '__gate_concept_a03_tabella.html'
  execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), '/pages/posteit/scheda-concept-a03-tabella.shtml', slug], { cwd: ROOT })
  for (const L of [375, 1200]) {
    const page = await browser.newPage({ viewport: { width: L, height: 900 } })
    await page.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'domcontentloaded' })
    await page.waitForTimeout(300)
    const r = await page.evaluate(() => {
      const p = document.querySelector('#content-abstract .previous-offer')
      if (!p) return null
      const d = p.querySelector('del, s')
      const s = getComputedStyle(d), sp = getComputedStyle(d, '::after')
      const rr = d.getBoundingClientRect()
      return {
        tag: d.tagName, box: `${Math.round(rr.width)}x${Math.round(rr.height)}`,
        deco: s.textDecorationLine + ' ' + s.textDecorationStyle + ' ' + s.textDecorationColor + ' sp=' + s.textDecorationThickness,
        font: s.fontSize + '/' + s.lineHeight + ' ' + s.fontWeight + ' ' + s.color,
        after: sp.content && sp.content !== 'none' ? `${sp.width}x${sp.height} ${sp.backgroundColor} ${sp.transform} pos=${sp.position} top=${sp.top}` : 'nessuno',
        padre: getComputedStyle(p).position + ' ' + p.className,
      }
    })
    console.log(L, JSON.stringify(r, null, 1))
  }
} finally { await browser.close(); server.kill() }
