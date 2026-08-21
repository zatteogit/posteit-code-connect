/* Censimento di `.box-messages` su TUTTE le pagine del kit che la usano.
 *
 * Perche' esiste: il confronto delle FASCE su `scheda-default` a lg ha nominato
 * una banda dove Figma dipinge un pannello con ombra e il kit no. Le altezze
 * non lo vedevano — la scatola e' la stessa. Prima di togliere l'ombra dalla
 * main bisogna sapere se qualche FORMA di box-messages ce l'ha davvero: il CSS
 * la dichiara commentata, ma «leggere il CSS dice cosa e' POSSIBILE, non cosa
 * il kit RENDE».
 */
import { chromium } from 'playwright-core'
import { trovaChromium } from '../tools/gate/chromium.mjs'
import { INIT_EAGER, attendiImmagini } from '../tools/gate/eager.mjs'
import { spawn } from 'node:child_process'

const PAGINE = ['__mp_scheda-default.html', '__bm_form-01.html', '__bm_vol-01.html',
  '__bm_posteid.html', '__bm_conti.html']
const PORTA = 8264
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
      for (const box of document.querySelectorAll('.box-messages')) {
        const r = box.getBoundingClientRect()
        if (!r.width) { res.push({ cls: box.className, reso: false }); continue }
        const s = getComputedStyle(box)
        res.push({ cls: box.className, w: +r.width.toFixed(2), h: +r.height.toFixed(2),
          bg: s.backgroundColor, bd: s.borderWidth + ' ' + s.borderStyle + ' ' + s.borderColor,
          bdr: s.borderRadius, sh: s.boxShadow, p: s.padding, mb: s.marginBottom,
          minH: s.minHeight })
      }
      return res
    })
    await p.close()
  }
}
console.log(JSON.stringify(out, null, 1))
await b.close(); srv.kill()
