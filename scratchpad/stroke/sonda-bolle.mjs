// misura animationName/duration/delay SENZA congelare le animazioni
import { spawn, execFileSync } from 'node:child_process'
import { join } from 'node:path'
import { trovaChromium } from '../../tools/gate/chromium.mjs'
import { preparaPagina } from '../../tools/gate/eager.mjs'
const ROOT = new URL('../..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8197
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), '/pages/posteit/scheda-concept-b01-elenco.shtml', '__bolle.html'], { cwd: ROOT })
const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
const pg = await b.newPage({ viewport: { width: 1334, height: 1000 } })
await preparaPagina(pg)
await pg.goto(`http://localhost:${PORTA}/__bolle.html`, { waitUntil: 'networkidle' })
console.log(JSON.stringify(await pg.evaluate(() => {
  const out = {}
  for (const gr of document.querySelectorAll('.animation-objgroup')) {
    const cls = gr.className
    out[cls] = [...gr.querySelectorAll('span')].map((e, i) => {
      const s = getComputedStyle(e)
      return `sp${i+1} ${s.animationName}|${s.animationDuration}|${s.animationDelay}|${s.animationIterationCount}`
    })
  }
  return out
}), null, 1))
await b.close(); srv.kill()
