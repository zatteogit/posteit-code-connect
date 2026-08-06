// LE INTRO CONCEPT A / A-PROMO / B, misurate sulle 11 pagine di produzione a 4
// larghezze. La domanda che deve chiudere: *come si comporta l'immagine* — che
// e' la richiesta esplicita dell'utente («il comportamento responsive delle
// immagini deve essere fedele a quello che succede in kit») e la parte che il
// PDF degli asset descrive dal lato del grafico, non da quello del browser.
//
// Si misura tutta la catena, non solo l'img: guscio → wrap → colonna →
// .picture-wrap → picture → img, piu' i due pseudo-elementi che a xs disegnano
// la sagoma ellittica. Serve tutta perche' l'altezza dell'immagine a sm+ non
// sta nell'img (che e' assoluta dentro un wrap alto zero) ma nel padding-top
// del wrap a xs e nel flex della riga a sm+: leggere solo l'img da' un numero
// giusto e una spiegazione sbagliata.
import { readdirSync, existsSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'

const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8103
const LARGHEZZE = [375, 767, 768, 992, 1200]

const PAGINE = [
  'a01-elenco', 'a02-elenco-np', 'a03-tabella', 'a04-base', 'a05-boxed', 'a06-promo',
  'b01-elenco', 'b02-elenco-np', 'b03-tabella', 'b04-boxed', 'b05-base',
]

function trovaChromium() {
  for (const d of readdirSync('/opt/pw-browsers')) {
    for (const c of [join('/opt/pw-browsers', d, 'chrome-linux', 'chrome'), join('/opt/pw-browsers', d, 'chrome-linux', 'headless_shell')]) {
      if (existsSync(c)) return c
    }
  }
  throw new Error('Chromium non trovato')
}

const SONDA = () => {
  const px = v => { const n = parseFloat(v); return Number.isFinite(n) ? Math.round(n * 100) / 100 : 0 }
  const col = v => {
    if (!v || v === 'transparent' || /rgba\(0, 0, 0, 0\)/.test(v)) return null
    const m = /rgba?\(([^)]+)\)/.exec(v); if (!m) return v
    const p = m[1].split(',').map(x => parseFloat(x))
    const h = n => Math.round(n).toString(16).padStart(2, '0')
    return '#' + h(p[0]) + h(p[1]) + h(p[2]) + (p[3] !== undefined && p[3] < 1 ? '/' + p[3] : '')
  }
  const box = (el, etichetta) => {
    if (!el) return { etichetta, assente: true }
    const s = getComputedStyle(el), r = el.getBoundingClientRect()
    const o = {
      etichetta,
      cls: String(el.className || ''),
      x: px(r.x), y: px(r.y), w: px(r.width), h: px(r.height),
      pad: [s.paddingTop, s.paddingRight, s.paddingBottom, s.paddingLeft].map(px).join('/'),
      mar: [s.marginTop, s.marginRight, s.marginBottom, s.marginLeft].map(px).join('/'),
      pos: s.position, top: s.top, bottom: s.bottom, left: s.left, right: s.right,
      trasf: s.transform === 'none' ? null : s.transform,
      display: s.display + (s.display.includes('flex') ? ' ' + s.flexDirection : ''),
      sfondo: col(s.backgroundColor),
      raggio: ['TopLeft', 'TopRight', 'BottomRight', 'BottomLeft'].map(a => s['border' + a + 'Radius']).join('/'),
      overflow: s.overflow,
      zindex: s.zIndex,
      oggetto: s.objectFit + ' ' + s.objectPosition,
      render: el.tagName === 'IMG' ? (el.currentSrc || '').split('/').pop() : null,
      naturale: el.tagName === 'IMG' ? el.naturalWidth + 'x' + el.naturalHeight : null,
    }
    for (const p of ['::before', '::after']) {
      const c = getComputedStyle(el, p)
      if (c.content && c.content !== 'none') {
        o[p] = [px(c.width) + 'x' + px(c.height), col(c.backgroundColor),
          ['TopLeft', 'TopRight', 'BottomRight', 'BottomLeft'].map(a => c['border' + a + 'Radius']).join('/'),
          c.position, `l=${c.left} r=${c.right} b=${c.bottom} t=${c.top}`,
          c.boxShadow === 'none' ? '' : 'ombra=' + c.boxShadow].filter(Boolean).join(' ')
      }
    }
    return o
  }
  const A = document.querySelector('#content-abstract')
  if (!A) return null
  const pw = A.querySelector('.picture-wrap')
  const colPic = pw && pw.closest('[class*="col-"]')
  const abs = A.querySelector('.abstract')
  const colTxt = abs && abs.closest('[class*="col-"]')
  const riga = colPic && colPic.parentElement
  return {
    classi: A.className,
    nodi: [
      box(A, 'content'),
      box(A.querySelector('.content-wrap'), 'content-wrap'),
      box(A.querySelector('.container'), 'container'),
      box(riga, 'row'),
      box(colTxt, 'col-testo'),
      box(colPic, 'col-picture'),
      box(pw, 'picture-wrap'),
      box(pw && pw.querySelector('picture'), 'picture'),
      box(pw && pw.querySelector('img'), 'img'),
      box(A.querySelector('.abstract-advantage'), 'abstract-advantage'),
    ],
    // l'ordine DOM delle due colonne e' il fatto che decide l'impaginazione a xs
    ordineDom: colPic && colTxt ? (colPic.compareDocumentPosition(colTxt) & Node.DOCUMENT_POSITION_FOLLOWING ? 'picture-prima' : 'testo-prima') : null,
  }
}

const risultati = {}
const { chromium } = await import('playwright-core')
const server = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 700))
const browser = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
try {
  for (const p of PAGINE) {
    const slug = `__gate_concept_${p.replace(/-/g, '_')}.html`
    execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), `/pages/posteit/scheda-concept-${p}.shtml`, slug], { cwd: ROOT })
    risultati[p] = {}
    for (const L of LARGHEZZE) {
      const page = await browser.newPage({ viewport: { width: L, height: 900 }, deviceScaleFactor: 1 })
      await page.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle' })
      // le immagini sono lazy: portarle in viewport e attendere il decode
      await page.evaluate(() => { const i = document.querySelector('#content-abstract img'); if (i) { i.loading = 'eager'; i.scrollIntoView() } })
      await page.waitForTimeout(400)
      risultati[p][L] = await page.evaluate(SONDA)
      await page.close()
    }
    console.error('misurata', p)
  }
} finally { await browser.close(); server.kill() }

writeFileSync(join(ROOT, 'scratchpad', 'concept.json'), JSON.stringify(risultati, null, 1))
console.log('scritto scratchpad/concept.json')
