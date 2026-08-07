// Screenshot dell'elemento #content-abstract, per pagina e per larghezza. La
// sagoma ellittica a xs è fatta di due pseudo-elementi TRASPARENTI la cui unica
// resa è una `box-shadow` bianca offsettata: leggere i numeri dà una descrizione
// coerente e una figura sbagliata, perché il pezzo che si vede non è
// l'elemento ma la sua copia spostata. Un'immagine chiude la domanda in un
// secondo.
import { readdirSync, existsSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'

const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8104
const OUT = join(ROOT, 'scratchpad', 'scatti-concept')
mkdirSync(OUT, { recursive: true })

const CASI = process.argv.slice(2).length ? process.argv.slice(2) : ['b01-elenco', 'a06-promo', 'a04-base', 'b05-base']
const LARGHEZZE = [375, 768, 992, 1200]

function trovaChromium() {
  for (const d of readdirSync('/opt/pw-browsers')) {
    for (const c of [join('/opt/pw-browsers', d, 'chrome-linux', 'chrome'), join('/opt/pw-browsers', d, 'chrome-linux', 'headless_shell')]) {
      if (existsSync(c)) return c
    }
  }
  throw new Error('Chromium non trovato')
}

const { chromium } = await import('playwright-core')
const server = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 700))
const browser = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
try {
  for (const p of CASI) {
    const slug = `__gate_concept_${p.replace(/-/g, '_')}.html`
    execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), `/pages/posteit/scheda-concept-${p}.shtml`, slug], { cwd: ROOT })
    for (const L of LARGHEZZE) {
      const page = await browser.newPage({ viewport: { width: L, height: 1200 }, deviceScaleFactor: 1 })
      await page.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle' })
      await page.evaluate(() => document.querySelectorAll('img').forEach(i => { i.loading = 'eager' }))
      await page.waitForTimeout(600)
      await page.locator('#content-abstract').screenshot({ path: join(OUT, `${p}-${L}.png`) })
      await page.close()
    }
    console.error('scattata', p)
  }
} finally { await browser.close(); server.kill() }
