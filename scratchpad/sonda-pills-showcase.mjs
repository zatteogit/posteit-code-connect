/* `.main-pills.main-pills-showcase` — l'allineamento del corpo a xs.
 *
 * core.css:13383, dentro `@media (max-width: 767px)`: `.box-editable-area` e
 * `.btn-container` della pillola showcase sono CENTRATI a xs e allineati a
 * sinistra da sm. Il diff a regioni su `scheda-default` a xs lo ha nominato
 * come uno scostamento orizzontale che cambia riga per riga — la firma di un
 * testo centrato letto come allineato a sinistra.
 */
import { chromium } from 'playwright-core'
import { trovaChromium } from '../tools/gate/chromium.mjs'
import { INIT_EAGER, attendiImmagini } from '../tools/gate/eager.mjs'
import { spawn } from 'node:child_process'

const PORTA = 8269
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], {
  cwd: '/home/user/posteit-code-connect/kit_posteit_current/', stdio: 'ignore' })
await new Promise(r => setTimeout(r, 900))
const b = await chromium.launch({ executablePath: trovaChromium() })
const out = {}
for (const pagina of ['__mp_scheda-default.html', '__mp_brand.html']) {
  out[pagina] = {}
  for (const w of [414, 768, 1024, 1334]) {
    const p = await b.newPage({ viewport: { width: w, height: 1000 } })
    await p.addInitScript(INIT_EAGER)
    await p.goto(`http://127.0.0.1:${PORTA}/${pagina}`, { waitUntil: 'networkidle' })
    await attendiImmagini(p)
    out[pagina][w] = await p.evaluate(() => {
      const res = []
      for (const pill of document.querySelectorAll('.main-pills-showcase')) {
        const dentro = []
        for (const n of pill.querySelectorAll('.box-editable-area, .btn-container, .box-editable-area h2, .box-editable-area h3, .box-editable-area p, .box-editable-area li')) {
          const r = n.getBoundingClientRect()
          if (!r.height) continue
          const s = getComputedStyle(n)
          dentro.push({ tag: n.tagName.toLowerCase(), cls: (n.className || '').slice(0, 30),
            ta: s.textAlign, x: +r.x.toFixed(2), w: +r.width.toFixed(2),
            t: n.textContent.trim().slice(0, 20) })
        }
        res.push({ cls: pill.className.slice(0, 60), n: dentro.length, dentro })
      }
      return res
    })
    await p.close()
  }
}
console.log(JSON.stringify(out, null, 1))
await b.close(); srv.kill()
