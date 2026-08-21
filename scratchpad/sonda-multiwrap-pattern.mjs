/* Misura dell'onda di `.content-multiwrap.content-multiwrap-pattern`.
 *
 * E' un meccanismo DIVERSO da `#content-abstract.concept-app.content-pattern`
 * gia' modellato (`.atom/content-pattern`, 13803:5119): asset diverso
 * (`bg-pattern-content-01-cyan.png`, 3300x100, contro `bg-pattern-cyan-01.png`,
 * 3300x800) e altezza diversa (28 contro 120). Sta su DUE pseudo-elementi —
 * `::before` del primo `.content-wrap` e `::after` dell'ultimo — cioe' l'onda
 * c'e' sopra E sotto il blocco.
 */
import { chromium } from 'playwright-core'
import { trovaChromium } from '../tools/gate/chromium.mjs'
import { INIT_EAGER, attendiImmagini } from '../tools/gate/eager.mjs'
import { spawn } from 'node:child_process'

const PAGINA = process.argv[2] || '__mp_scheda-default.html'
const PORTA = 8265
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], {
  cwd: '/home/user/posteit-code-connect/kit_posteit_current/', stdio: 'ignore' })
await new Promise(r => setTimeout(r, 900))
const b = await chromium.launch({ executablePath: trovaChromium() })
const out = {}
for (const w of [414, 768, 1024, 1334]) {
  const p = await b.newPage({ viewport: { width: w, height: 1000 } })
  await p.addInitScript(INIT_EAGER)
  await p.goto(`http://127.0.0.1:${PORTA}/${PAGINA}`, { waitUntil: 'networkidle' })
  await attendiImmagini(p)
  out[w] = await p.evaluate(() => {
    const res = []
    for (const blk of document.querySelectorAll('.content-multiwrap-pattern')) {
      const wraps = blk.querySelectorAll(':scope > .content-wrap')
      const primo = wraps[0], ultimo = wraps[wraps.length - 1]
      const rb = blk.getBoundingClientRect()
      const ps = (n, w2) => { const s = getComputedStyle(n, w2); return {
        content: s.content, pos: s.position, top: s.top, bottom: s.bottom, left: s.left,
        w: s.width, h: s.height, bgi: s.backgroundImage.replace(/.*\/([^/]*)"?\)$/, '$1'),
        bgp: s.backgroundPosition, bgs: s.backgroundSize, bgr: s.backgroundRepeat,
        bgc: s.backgroundColor, z: s.zIndex, disp: s.display } }
      const cs = getComputedStyle(blk)
      res.push({
        cls: blk.className, x: +rb.x.toFixed(2), y: +rb.y.toFixed(2),
        w: +rb.width.toFixed(2), h: +rb.height.toFixed(2),
        pad: cs.padding, mt: cs.marginTop, mb: cs.marginBottom, bg: cs.backgroundColor,
        nWrap: wraps.length,
        primo: { r: (() => { const r = primo.getBoundingClientRect(); return { y: +(r.y - rb.y).toFixed(2), h: +r.height.toFixed(2), w: +r.width.toFixed(2) } })(),
                 pos: getComputedStyle(primo).position, mt: getComputedStyle(primo).marginTop, pt: getComputedStyle(primo).paddingTop,
                 before: ps(primo, '::before') },
        ultimo: { r: (() => { const r = ultimo.getBoundingClientRect(); return { y: +(r.y - rb.y).toFixed(2), h: +r.height.toFixed(2) } })(),
                  mb: getComputedStyle(ultimo).marginBottom, after: ps(ultimo, '::after') }
      })
    }
    return res
  })
  await p.close()
}
console.log(JSON.stringify(out, null, 1))
await b.close(); srv.kill()
