// `.main-pills h2` — allineamento e corpo, per pagina e per banda.
// Serve a decidere se il centraggio a xs e' una regola universale o ha eccezioni.
import { chromium } from 'playwright-core'
import { trovaChromium } from '../tools/gate/chromium.mjs'
import { INIT_EAGER, attendiImmagini } from '../tools/gate/eager.mjs'
import { spawn } from 'node:child_process'
const PAGINE = ['cerca', 'cerca-risultati', 'cerca-spedizioni']
const PORTA = 8217
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: '/home/user/posteit-code-connect/kit_posteit_current/', stdio: 'ignore' })
await new Promise(r => setTimeout(r, 900))
const b = await chromium.launch({ executablePath: trovaChromium() })
const out = {}
for (const slug of PAGINE) {
  out[slug] = {}
  for (const w of [414, 1334]) {
    const p = await b.newPage({ viewport: { width: w, height: 1000 } })
    await p.addInitScript(INIT_EAGER)
    await p.goto(`http://127.0.0.1:${PORTA}/__mp_${slug}.html`, { waitUntil: 'networkidle' })
    await attendiImmagini(p)
    out[slug][w] = await p.evaluate(() => {
      const sel = '.main-pills h2, .main-pills .h2'
      return [...document.querySelectorAll(sel)].map(n => {
        const s = getComputedStyle(n)
        return { t: n.textContent.trim().slice(0, 24), ta: s.textAlign, fs: s.fontSize, lh: s.lineHeight, fw: s.fontWeight,
                 cls: n.className, wrapCls: (n.closest('.main-pills') || {}).className }
      })
    })
    await p.close()
  }
}
await b.close(); srv.kill()
console.log(JSON.stringify(out))
