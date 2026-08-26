import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { preparaPagina, attendiImmagini } from '../../tools/gate/eager.mjs'
import { trovaChromium } from '../../tools/gate/chromium.mjs'

const ROOT = new URL('../..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8294
const PAGINE = [
  ['carte', '/pages/posteit-area/private/myposte/bpol/carte.shtml'],
  ['conti', '/pages/posteit-area/private/myposte/bpol/conti.shtml'],
]
const LARGHEZZE = [414, 768, 1024, 1334]
const KIT_OUT = join(ROOT, 'scratchpad/lavoro-2026-08-25/carte-conti-carousel-gate-kit-renders')
mkdirSync(KIT_OUT, { recursive: true })

const { chromium } = await import('playwright-core')
const server = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(resolve => setTimeout(resolve, 800))
const browser = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
const risultati = []

for (const [nome, sorgente] of PAGINE) {
  const slug = `__gate_carousel_${nome}.html`
  execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), sorgente, slug], { cwd: ROOT })

  for (const larghezza of LARGHEZZE) {
    const page = await browser.newPage({ viewport: { width: larghezza, height: 1000 }, deviceScaleFactor: 1 })
    await preparaPagina(page)
    await page.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 45000 })
    const immaginiAZero = await attendiImmagini(page)

    const misura = async fase => page.evaluate(fase => {
      const pulisci = s => String(s || '').replace(/\s+/g, ' ').trim()
      const box = n => {
        if (!n) return null
        const r = n.getBoundingClientRect()
        return { x: +r.x.toFixed(2), y: +r.y.toFixed(2), w: +r.width.toFixed(2), h: +r.height.toFixed(2) }
      }
      const intersezione = (a, b) => Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left))
      return [...document.querySelectorAll('.slick-initialized')].map((slider, ordine) => {
        const $ = window.jQuery || window.$
        let slick = null
        try { slick = $(slider).slick('getSlick') } catch {}
        const list = slider.querySelector('.slick-list')
        const track = slider.querySelector('.slick-track')
        const listRect = list?.getBoundingClientRect()
        const originali = [...slider.querySelectorAll('.slick-slide:not(.slick-cloned)')]
        const slides = originali.map(slide => {
          const r = slide.getBoundingClientRect()
          const overlap = listRect ? intersezione(r, listRect) : 0
          return {
            indice: Number(slide.getAttribute('data-slick-index')),
            classi: slide.className,
            ariaHidden: slide.getAttribute('aria-hidden'),
            display: getComputedStyle(slide).display,
            box: box(slide),
            overlap: +overlap.toFixed(2),
            visibileGeometricamente: overlap > 1 && r.height > 1,
            titolo: pulisci(slide.querySelector('[title]')?.getAttribute('title')) || null,
            testo: pulisci(slide.innerText).slice(0, 100),
          }
        })
        return {
          fase,
          ordine,
          id: slider.id || null,
          classi: slider.className,
          ariaLabel: slider.getAttribute('aria-label'),
          antenatoVisibile: (() => {
            let n = slider
            while (n) {
              const s = getComputedStyle(n)
              if (s.display === 'none' || s.visibility === 'hidden') return false
              n = n.parentElement
            }
            return true
          })(),
          boxSlider: box(slider),
          boxList: box(list),
          boxTrack: box(track),
          transformTrack: track ? getComputedStyle(track).transform : null,
          leftTrack: track ? getComputedStyle(track).left : null,
          stato: slick ? {
            currentSlide: slick.currentSlide,
            currentLeft: slick.currentLeft,
            slideOffset: slick.slideOffset,
            slideWidth: slick.slideWidth,
            slideCount: slick.slideCount,
            animating: slick.animating,
            paused: slick.paused,
            activeBreakpoint: slick.activeBreakpoint,
            slidesToShow: slick.options.slidesToShow,
            slidesToScroll: slick.options.slidesToScroll,
            initialSlide: slick.options.initialSlide,
            transformsEnabled: slick.transformsEnabled,
            cssTransitions: slick.cssTransitions,
            useTransform: slick.options.useTransform,
            useCSS: slick.options.useCSS,
          } : null,
          correnteDom: slider.querySelector('.slick-slide.slick-current')?.getAttribute('data-slick-index') ?? null,
          attiveDom: [...slider.querySelectorAll('.slick-slide.slick-active')].map(n => n.getAttribute('data-slick-index')),
          visibiliGeometriche: slides.filter(s => s.visibileGeometricamente).map(s => s.indice),
          slides,
        }
      })
    }, fase)

    const iniziale = await misura('iniziale')
    const esitoProtocollo = await page.evaluate(async () => {
      const $ = window.jQuery || window.$
      if (!$) return 'jQuery assente'
      const sliders = $('.slick-initialized')
      const attesa = ms => new Promise(resolve => setTimeout(resolve, ms))
      for (let giro = 0; giro < 8; giro++) {
        sliders.each(function () {
          try {
            $(this).slick('slickPause')
            $(this).slick('slickGoTo', 0, true)
          } catch {}
        })
        await attesa(400)
        const fermi = [...document.querySelectorAll('.slick-initialized')].every(slider => {
          const current = slider.querySelector('.slick-slide.slick-current')
          return !current || current.getAttribute('data-slick-index') === '0'
        })
        if (fermi) return `slide 0 in ${giro + 1} giri`
      }
      return 'NON FERMATO'
    })
    const dopoProtocollo = await misura('dopo-protocollo')

    await page.addStyleTag({ content: '*,*::before,*::after{animation:none!important;transition:none!important}' })
    await page.waitForTimeout(400)
    const dopoStopCss = await misura('dopo-stop-css')
    const operazioni = await page.evaluateHandle(() => {
      const heading = [...document.querySelectorAll('h2')]
        .find(node => node.textContent.replace(/\s+/g, ' ').trim() === 'Operazioni veloci')
      return heading?.closest('.content') || null
    })
    const operazioniElement = operazioni.asElement()
    if (!operazioniElement) throw new Error(`${nome}@${larghezza}: blocco Operazioni veloci non trovato`)
    await operazioniElement.screenshot({ path: join(KIT_OUT, `${nome}-${larghezza}.png`) })

    await page.evaluate(() => {
      const $ = window.jQuery || window.$
      $('.slick-initialized').each(function () {
        try {
          $(this).slick('slickPause')
          $(this).slick('slickGoTo', 0, true)
          $(this).slick('setPosition')
        } catch {}
      })
    })
    await page.waitForTimeout(400)
    const dopoSetPosition = await misura('dopo-set-position')

    risultati.push({ nome, larghezza, immaginiAZero, esitoProtocollo, iniziale, dopoProtocollo, dopoStopCss, dopoSetPosition })
    await page.close()
  }
}

await browser.close()
server.kill()
const out = join(ROOT, 'scratchpad/lavoro-2026-08-25/carte-conti-carousel-gate.json')
writeFileSync(out, JSON.stringify(risultati, null, 2))
console.log(out)
