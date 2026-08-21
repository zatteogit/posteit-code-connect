/* Censimento dei link INLINE del corpo su una pagina del kit.
 *
 * Perche' esiste: il diff a blocchi ha acceso due righe di testo su
 * `scheda-default` dove il kit rende un link (blu, sottolineato) e Figma un
 * testo corrente nero. Un difetto del genere non muove NESSUNA altezza — la
 * scatola e' identica — quindi va censito dal kit e portato a mano.
 *
 * «Inline del corpo» = un <a> che NON e' un bottone, una voce di menu, un
 * breadcrumb o una tab: cioe' un <a> dentro un <p> o un <li> di contenuto.
 */
import { chromium } from 'playwright-core'
import { trovaChromium } from '../tools/gate/chromium.mjs'
import { INIT_EAGER, attendiImmagini } from '../tools/gate/eager.mjs'
import { spawn } from 'node:child_process'

const PAGINA = process.argv[2] || '__mp_scheda-default.html'
const PORTA = 8261
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], {
  cwd: '/home/user/posteit-code-connect/kit_posteit_current/', stdio: 'ignore' })
await new Promise(r => setTimeout(r, 900))
const b = await chromium.launch({ executablePath: trovaChromium() })
const p = await b.newPage({ viewport: { width: 1334, height: 1000 } })
await p.addInitScript(INIT_EAGER)
await p.goto(`http://127.0.0.1:${PORTA}/${PAGINA}`, { waitUntil: 'networkidle' })
await attendiImmagini(p)

const out = await p.evaluate(() => {
  const ESCLUDI = ['.btn', '.nav', '.breadcrumb', 'header', 'footer', '.slick-dots',
    '.pagination', '.vertical-nav-tabs', '.list-tailback', '[data-toggle]']
  const res = []
  for (const a of document.querySelectorAll('main a')) {
    if (ESCLUDI.some(s => a.closest(s))) continue
    const par = a.closest('p, li, dd, td')
    if (!par) continue
    const s = getComputedStyle(a)
    const ps = getComputedStyle(par)
    const r = a.getBoundingClientRect()
    if (!r.width) continue
    res.push({
      testo: a.textContent.trim().slice(0, 46),
      genitore: par.tagName.toLowerCase() + '.' + (par.className || '—'),
      contenitore: (a.closest('[class]') || {}).className || '',
      colore: s.color, decor: s.textDecorationLine, spessore: s.textDecorationThickness,
      offset: s.textUnderlineOffset, peso: s.fontWeight,
      corpo: s.fontSize + '/' + s.lineHeight,
      corpoGenitore: ps.fontSize + '/' + ps.lineHeight, coloreGenitore: ps.color
    })
  }
  return res
})
console.log(JSON.stringify(out, null, 1))
await b.close(); srv.kill()
