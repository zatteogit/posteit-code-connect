// Ri-misura delle intro concept SENZA scrollIntoView: la sonda del 06/08
// portava l'immagine in viewport per farla decodificare (sono `loading=lazy`)
// e cosi' facendo mescolava scroll orizzontale e verticale nelle `x`/`y`. Qui le
// immagini si forzano a `eager` PRIMA del load e si misura a pagina ferma in
// (0,0): tutti gli offset sono relativi al box di `#content-abstract`, quindi
// confrontabili uno a uno con le `dx`/`dy` che il Plugin API restituisce per le
// istanze Figma.
import { readdirSync, existsSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'

const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8107
const LARGHEZZE = [375, 768, 992, 1200]
const PAGINE = process.argv.slice(2).length ? process.argv.slice(2) : ['a01-elenco', 'a06-promo', 'b01-elenco']

function trovaChromium() {
  for (const d of readdirSync('/opt/pw-browsers')) {
    for (const c of [join('/opt/pw-browsers', d, 'chrome-linux', 'chrome'), join('/opt/pw-browsers', d, 'chrome-linux', 'headless_shell')]) {
      if (existsSync(c)) return c
    }
  }
  throw new Error('Chromium non trovato')
}

const SONDA = () => {
  const r2 = n => Math.round(n * 10) / 10
  const A = document.querySelector('#content-abstract')
  const B = A.getBoundingClientRect()
  const rel = el => { const r = el.getBoundingClientRect(); return { dx: r2(r.x - B.x), dy: r2(r.y - B.y), w: r2(r.width), h: r2(r.height) } }
  const pw = A.querySelector('.picture-wrap')
  const pic = pw && pw.querySelector('picture')
  const img = pw && pw.querySelector('img')
  const testo = A.querySelector('.abstract')
  const adv = A.querySelector('.abstract-advantage')
  const bc = A.querySelector('.breadcrumb, .breadcrumbs, nav')
  const h1 = A.querySelector('h1')
  const sub = A.querySelector('.abstract-subtitle')
  const out = {
    sezione: { w: r2(B.width), h: r2(B.height) },
    classi: A.className,
    container: rel(A.querySelector('.container')),
    colTesto: testo && rel(testo.closest('[class*="col-"]')),
    colPic: pw && rel(pw.closest('[class*="col-"]')),
    pictureWrap: pw && rel(pw),
    picture: pic && rel(pic),
    img: img && rel(img),
    src: img && (img.currentSrc || '').split('/').pop(),
    breadcrumb: bc && rel(bc),
    h1: h1 && rel(h1),
    sub: sub && rel(sub),
    advantage: adv && rel(adv),
  }
  if (pic) {
    const c = getComputedStyle(pic, '::before')
    if (c.content && c.content !== 'none') {
      const p = pic.getBoundingClientRect()
      const w = parseFloat(c.width), h = parseFloat(c.height)
      // left/right/top/bottom sono relativi al padding box di `picture`
      const dl = c.left !== 'auto' ? parseFloat(c.left) : (p.width - w - parseFloat(c.right))
      const dt = c.top !== 'auto' ? parseFloat(c.top) : (p.height - h - parseFloat(c.bottom))
      out.alone = { dx: r2(p.x - B.x + dl), dy: r2(p.y - B.y + dt), w: r2(w), h: r2(h), img: c.backgroundImage.slice(0, 60) }
    }
  }
  return out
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
      // le <img> sono lazy: portarle in viewport per farle decodificare, poi
      // tornare in cima. Gli offset qui sotto sono differenze fra rect letti
      // nello stesso frame, quindi invarianti allo scroll — ma tornare a (0,0)
      // toglie ogni dubbio sul confronto con le `dx`/`dy` del Plugin API.
      await page.evaluate(() => { const i = document.querySelector('#content-abstract img'); if (i) { i.loading = 'eager'; i.scrollIntoView() } })
      await page.waitForTimeout(500)
      // `scrollIntoView()` scorre OGNI antenato scrollabile, e `overflow:hidden`
      // e' scrollabile per programma: in Concept B la sezione stessa restava
      // scorsa di (89,87) e ogni offset del contenuto usciva spostato di
      // altrettanto. `window.scrollTo(0,0)` non la rimette a posto.
      await page.evaluate(() => {
        window.scrollTo(0, 0)
        for (const el of document.querySelectorAll('*')) { if (el.scrollLeft || el.scrollTop) { el.scrollLeft = 0; el.scrollTop = 0 } }
      })
      await page.waitForTimeout(250)
      risultati[p][L] = await page.evaluate(SONDA)
      await page.close()
    }
    console.error('misurata', p)
  }
} finally { await browser.close(); server.kill() }

writeFileSync(join(ROOT, 'scratchpad', 'concept2.json'), JSON.stringify(risultati, null, 1))
for (const p of Object.keys(risultati)) {
  console.log('\n=== ' + p)
  for (const L of LARGHEZZE) {
    const r = risultati[p][L]
    const f = o => o ? `${o.dx},${o.dy} ${o.w}x${o.h}` : '—'
    console.log(` ${String(L).padEnd(5)} sez ${r.sezione.w}x${r.sezione.h}  colT ${f(r.colTesto)}  colP ${f(r.colPic)}`)
    console.log(`       pw ${f(r.pictureWrap)}  picture ${f(r.picture)}  alone ${f(r.alone)}  src ${r.src}`)
    console.log(`       bc ${f(r.breadcrumb)}  h1 ${f(r.h1)}  sub ${f(r.sub)}  adv ${f(r.advantage)}`)
  }
}
