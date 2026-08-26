// Chip del kit: `.switch > .lever`, con e senza icona, alle quattro larghezze.
// La pagina e' lo SHOWCASE (`ui-elements-form.shtml`), che non sta in pagine.tsv:
// e' l'unico posto del kit dove vivono «Radio switch with icon» e «Checkbox
// switch with icon». Protocollo: eager + niente scroll, come sonda_dom.mjs.
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { preparaPagina } from '../tools/gate/eager.mjs'
import { trovaChromium } from '../tools/gate/chromium.mjs'

const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8231
const slug = '__sonda_uiform.html'
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), 'pages/ui-elements-form.shtml', slug], { cwd: ROOT })

const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
const out = {}
for (const L of [414, 768, 1024, 1334]) {
  const pg = await b.newPage({ viewport: { width: L, height: 1000 }, deviceScaleFactor: 1 })
  await preparaPagina(pg)
  await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 45000 })
  await pg.addStyleTag({ content: '*,*::before,*::after{animation:none!important;transition:none!important}' })
  out[L] = await pg.evaluate(() => {
    const r2 = n => Math.round(n * 100) / 100
    const leggi = lab => {
      const inp = lab.querySelector('input'), lev = lab.querySelector('.lever')
      const ico = lev && lev.querySelector('.icon')
      const svg = ico && ico.querySelector('svg')
      const sl = getComputedStyle(lev)
      const bl = lev.getBoundingClientRect()
      const o = {
        tipo: inp.type, checked: inp.checked,
        testo: lev.textContent.trim().slice(0, 26),
        lever: [r2(bl.width), r2(bl.height)],
        pad: [sl.paddingTop, sl.paddingRight, sl.paddingBottom, sl.paddingLeft].map(v => parseFloat(v) || 0).join('/'),
        font: `${sl.fontSize}/${sl.lineHeight} ${sl.fontWeight}`,
        bg: sl.backgroundColor, col: sl.color, bordo: `${sl.borderTopWidth} ${sl.borderTopColor}`,
        raggio: sl.borderTopLeftRadius,
        icona: null,
      }
      if (ico) {
        const bi = ico.getBoundingClientRect(), si = getComputedStyle(ico)
        o.icona = {
          box: [r2(bi.width), r2(bi.height)],
          svg: svg ? [r2(svg.getBoundingClientRect().width), r2(svg.getBoundingClientRect().height)] : null,
          fill: svg ? getComputedStyle(svg).fill : null,
          m: [si.marginTop, si.marginRight, si.marginBottom, si.marginLeft].map(v => parseFloat(v) || 0).join('/'),
          gap: r2(lev.getBoundingClientRect().x + parseFloat(sl.paddingLeft) - bi.x), // negativo = rientro
          dxTesto: r2(bi.x + bi.width - bl.x),
          href: svg ? (svg.querySelector('use')?.getAttribute('href') || '').split('#')[1] : null,
        }
      }
      return o
    }
    // titoli dei blocchi, per sapere quale specimen si sta misurando
    const blocchi = []
    for (const h of document.querySelectorAll('.area-heading')) {
      if (!/switch/i.test(h.textContent)) continue
      const row = h.closest('.row')
      const cont = row && row.querySelector('.container-switch')
      if (!cont) continue
      blocchi.push({
        titolo: h.textContent.trim(),
        chip: [...cont.querySelectorAll('label.switch')].slice(0, 3).map(leggi),
      })
    }
    return blocchi
  })
  await pg.close()
}
console.log(JSON.stringify(out, null, 1))
await b.close(); srv.kill()
