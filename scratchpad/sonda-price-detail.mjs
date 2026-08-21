/* La rampa di `.price-detail` — corpo di `.price-value`, `.price-supvalue` e
 * `.price-currency` alle quattro bande, in TUTTI i contesti del kit.
 *
 * Perche' esiste: la descrizione di `component/pricing/price-cent/font-size`
 * dice «24, non responsive» e dichiara di averlo misurato in tre contesti — ma
 * TUTTI E TRE A lg. Il kit ha una regola `@media (max-width: 767px)`
 * (core.css:13128-13146) che porta 40/24 a 36/20, e una seconda rampa dentro
 * `.abstract-cart` (:6738 e :6761) che porta tutto a 20/26 a xs E sm.
 */
import { chromium } from 'playwright-core'
import { trovaChromium } from '../tools/gate/chromium.mjs'
import { INIT_EAGER, attendiImmagini } from '../tools/gate/eager.mjs'
import { spawn } from 'node:child_process'

const PAGINE = process.argv.slice(2)
if (!PAGINE.length) PAGINE.push('__mp_scheda-default.html')
const PORTA = 8271
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], {
  cwd: '/home/user/posteit-code-connect/kit_posteit_current/', stdio: 'ignore' })
await new Promise(r => setTimeout(r, 900))
const b = await chromium.launch({ executablePath: trovaChromium() })
const out = {}
for (const pagina of PAGINE) {
  out[pagina] = {}
  for (const w of [414, 768, 1024, 1334]) {
    const p = await b.newPage({ viewport: { width: w, height: 1000 } })
    await p.addInitScript(INIT_EAGER)
    await p.goto(`http://127.0.0.1:${PORTA}/${pagina}`, { waitUntil: 'networkidle' })
    await attendiImmagini(p)
    out[pagina][w] = await p.evaluate(() => {
      const res = []
      for (const d of document.querySelectorAll('.price-detail')) {
        const ctx = d.closest('.abstract-cart') ? 'abstract-cart'
          : d.closest('.advantage-detail-spec') ? 'advantage-detail-spec'
          : d.closest('.main-pills') ? 'main-pills' : 'altro'
        const parti = {}
        for (const cls of ['price-value', 'price-supvalue', 'price-currency', 'price-value-text']) {
          const n = d.querySelector('.' + cls)
          if (!n) continue
          const s = getComputedStyle(n)
          parti[cls] = s.fontSize + '/' + s.lineHeight + ' ' + s.fontWeight + ' p=' + s.padding
        }
        res.push({ ctx, cls: d.className.slice(0, 34), parti })
      }
      return res
    })
    await p.close()
  }
}
console.log(JSON.stringify(out, null, 1))
await b.close(); srv.kill()
