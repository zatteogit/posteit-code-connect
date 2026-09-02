// Bottoni sotto `.mode-dark` nel kit: che cosa cambia davvero rispetto al fondo chiaro.
// Confronto sulla STESSA pagina, cosi' la sola variabile e' l'antenato.
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { preparaPagina } from '../tools/gate/eager.mjs'
import { trovaChromium } from '../tools/gate/chromium.mjs'

const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8241
const PAGINE = [['landing','pages/posteit-area/landing/landing.shtml'],
                ['home','pages/posteit-area/home/home.shtml']]
const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
const out = {}
for (const [nome, path] of PAGINE) {
  const slug = `__btndark_${nome}.html`
  try { execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), path, slug], { cwd: ROOT }) }
  catch (e) { out[nome] = 'ssi ko: ' + e.message; continue }
  const pg = await b.newPage({ viewport: { width: 1334, height: 1000 }, deviceScaleFactor: 1 })
  await preparaPagina(pg)
  await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 45000 })
  await pg.addStyleTag({ content: '*,*::before,*::after{animation:none!important;transition:none!important}' })
  out[nome] = await pg.evaluate(() => {
    const r2 = n => Math.round(n * 100) / 100
    const cls = e => String(e.className || '').trim()
    const leggi = e => {
      const s = getComputedStyle(e), r = e.getBoundingClientRect()
      const rip = e.querySelector('.ripple')
      const svg = e.querySelector('svg')
      return {
        tag: e.tagName.toLowerCase(), cls: cls(e).replace(/\s+/g,' '),
        dark: !!e.closest('.mode-dark'),
        antenato: e.closest('.mode-dark') ? cls(e.closest('.mode-dark')).slice(0,40)
                 : (e.closest('.concept-b,.panel-cards-trendy') ? 'concept-b/trendy (light)' : '—'),
        box: [r2(r.width), r2(r.height)],
        col: s.color, bg: s.backgroundColor,
        bordo: `${s.borderTopWidth} ${s.borderTopColor}`,
        deco: s.textDecorationLine + ' ' + s.textDecorationColor,
        font: `${s.fontSize}/${s.lineHeight} ${s.fontWeight}`,
        raggio: s.borderTopLeftRadius,
        ripple: rip ? getComputedStyle(rip).borderTopColor : null,
        svgFill: svg ? getComputedStyle(svg).fill : null,
      }
    }
    return [...document.querySelectorAll('.btn')].map(leggi)
  })
  await pg.close()
}
console.log(JSON.stringify(out, null, 1))
await b.close(); srv.kill()
