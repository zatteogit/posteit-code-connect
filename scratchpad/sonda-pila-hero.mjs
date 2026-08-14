// Chi sta SOPRA nell'hero: la foto o il pattern? Misurato con `elementsFromPoint`,
// che restituisce la pila reale del rendering (dal piu' in alto), non l'ordine del DOM.
//
// PERCHE' SERVE: in CSS l'ordine di disegno non e' l'ordine del DOM — un elemento
// posizionato dipinge sopra il contenuto in flusso anche se lo precede, e lo z-index
// riordina ancora. In Figma invece l'ordine dei figli E' l'ordine di disegno. La pila
// quindi non si deduce leggendo il markup: si interroga.
import { readdirSync, existsSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { INIT_EAGER, attendiImmagini } from '../tools/gate/eager.mjs'

const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const arg = (k, d) => (process.argv.find(a => a.startsWith(`--${k}=`)) || `=${d}`).split('=').slice(1).join('=')
const PORTA = Number(arg('porta', 8266))
const LARG = arg('larghezze', '414,1334').split(',').map(Number)
const PAGINE = arg('pagine', 'banner,home,landing,premium,milano-cortina').split(',')

const chrome = () => {
  for (const d of readdirSync('/opt/pw-browsers'))
    for (const c of [join('/opt/pw-browsers', d, 'chrome-linux', 'chrome'),
                     join('/opt/pw-browsers', d, 'chrome-linux', 'headless_shell')])
      if (existsSync(c)) return c
  throw new Error('Chromium non trovato')
}
const righe = readFileSync(join(ROOT, 'scratchpad', 'pagine.tsv'), 'utf8').trim().split('\n').map(r => r.split('\t'))
const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: chrome(), args: ['--no-sandbox'] })
const esito = {}
for (const nome of PAGINE) {
  const riga = righe.find(([n]) => n === nome)
  if (!riga) { esito[nome] = 'assente da pagine.tsv'; continue }
  const slug = `__pila_${nome.replace(/[^a-z0-9]/gi, '_')}.html`
  execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), riga[1], slug], { cwd: ROOT })
  esito[nome] = {}
  for (const L of LARG) {
    const pg = await b.newPage({ viewport: { width: L, height: 1000 }, deviceScaleFactor: 1 })
    await pg.addInitScript(INIT_EAGER)
    await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 45000 })
    await attendiImmagini(pg)
    await pg.evaluate(async () => {           // carosello fermo sulla slide 0, come il protocollo
      const $ = window.jQuery || window.$; if (!$) return
      const el = $('.slick-initialized'); if (!el.length) return
      for (let g = 0; g < 8; g++) {
        el.each(function () { try { $(this).slick('slickPause'); $(this).slick('slickGoTo', 0, true) } catch (e) {} })
        await new Promise(r => setTimeout(r, 400))
        if ([...document.querySelectorAll('.slick-initialized')].every(s => {
          const a = s.querySelector('.slick-slide.slick-current')
          return !a || a.getAttribute('data-slick-index') === '0'
        })) return
      }
    })
    await pg.addStyleTag({ content: '*,*::before,*::after{animation:none!important;transition:none!important}' })
    await pg.waitForTimeout(300)
    esito[nome][L] = await pg.evaluate(() => {
      const r2 = n => Math.round(n * 100) / 100
      const cls = e => String(e.className && e.className.baseVal !== undefined ? e.className.baseVal : e.className || '').trim()
      const slide = document.querySelector('.hero-h-scroll .slick-slide.slick-current') || document.querySelector('#content-abstract-hero')
      if (!slide) return { nessunaSlide: true }
      const pat = slide.querySelector('.picture-pattern')
      const foto = slide.querySelector('picture img')
      if (!pat || !foto) return { pattern: !!pat, foto: !!foto }
      const bp = pat.getBoundingClientRect(), bf = foto.getBoundingClientRect()
      const ox0 = Math.max(bp.left, bf.left), ox1 = Math.min(bp.right, bf.right)
      const oy0 = Math.max(bp.top, bf.top), oy1 = Math.min(bp.bottom, bf.bottom)
      const sovrap = ox1 > ox0 && oy1 > oy0
      let pila = null
      if (sovrap) {
        const px = (ox0 + ox1) / 2, py = (oy0 + oy1) / 2
        pila = document.elementsFromPoint(px, py).slice(0, 6)
          .map(e => `${e.tagName.toLowerCase()}${cls(e) ? '.' + cls(e).split(/\s+/).join('.') : ''}`)
        const iPat = pila.findIndex(s => s.includes('picture-pattern'))
        const iFoto = pila.findIndex(s => s.startsWith('img'))
        return { pattern: { w: r2(bp.width), h: r2(bp.height), x: r2(bp.left), y: r2(bp.top), z: getComputedStyle(pat).zIndex, pos: getComputedStyle(pat).position },
          foto: { w: r2(bf.width), h: r2(bf.height), x: r2(bf.left), y: r2(bf.top) },
          sovrapposizione: { w: r2(ox1 - ox0), h: r2(oy1 - oy0), punto: [r2(px), r2(py)] },
          pila, sopra: iPat >= 0 && iFoto >= 0 ? (iPat < iFoto ? 'PATTERN' : 'FOTO') : 'indeterminato' }
      }
      return { pattern: { w: r2(bp.width), h: r2(bp.height), x: r2(bp.left) }, foto: { w: r2(bf.width), x: r2(bf.left) }, sovrapposizione: null }
    })
    await pg.close()
  }
}
await b.close(); srv.kill()
writeFileSync(join(ROOT, 'scratchpad', 'pila-hero-kit.json'), JSON.stringify(esito, null, 1))
console.log(JSON.stringify(esito, null, 1))
