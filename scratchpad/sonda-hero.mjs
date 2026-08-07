// Il carosello hero della home: `#content-abstract-hero`. Cosa rende davvero —
// puntini (slick-dots), frecce, barra di progresso — e con che geometria alle
// quattro larghezze. Il commento dice che mancano «le declinazioni e la barra
// di progresso dello slider».
import { readdirSync, existsSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8115
const L = [375, 768, 992, 1200]
function trovaChromium() {
  for (const d of readdirSync('/opt/pw-browsers')) for (const c of [join('/opt/pw-browsers', d, 'chrome-linux', 'chrome'), join('/opt/pw-browsers', d, 'chrome-linux', 'headless_shell')]) if (existsSync(c)) return c
  throw new Error('Chromium non trovato')
}
const SONDA = () => {
  const r2 = n => Math.round(n * 10) / 10
  const col = v => { if (!v || /rgba\(0, 0, 0, 0\)/.test(v)) return null; const m = /rgba?\(([^)]+)\)/.exec(v); if (!m) return v; const p = m[1].split(',').map(parseFloat); const h = n => Math.round(n).toString(16).padStart(2, '0'); return '#' + h(p[0]) + h(p[1]) + h(p[2]) + (p[3] !== undefined && p[3] < 1 ? '/' + p[3] : '') }
  const A = document.querySelector('#content-abstract-hero')
  if (!A) return null
  const B = A.getBoundingClientRect()
  const box = el => { const r = el.getBoundingClientRect(); return { dx: r2(r.x - B.x), dy: r2(r.y - B.y), w: r2(r.width), h: r2(r.height) } }
  const desc = (sel, quanti = 3) => [...A.querySelectorAll(sel)].slice(0, quanti).map(el => {
    const s = getComputedStyle(el)
    return { cls: String(el.className).slice(0, 50), ...box(el), bg: col(s.backgroundColor), raggio: s.borderTopLeftRadius, op: s.opacity, display: s.display }
  })
  return {
    sezione: { w: r2(B.width), h: r2(B.height) },
    slide: A.querySelectorAll('.slick-slide, .abstract-wrap').length,
    dots: desc('.slick-dots'), dotsLi: desc('.slick-dots li', 6), dotsBtn: desc('.slick-dots li button', 6),
    frecce: desc('.slick-arrow, .slick-prev, .slick-next', 4),
    progress: desc('[class*="progress"]', 4),
    classi: A.className,
  }
}
const { chromium } = await import('playwright-core')
const server = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 700))
const browser = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
const R = {}
try {
  for (const pagina of ['home', 'banner']) {
    const slug = `__gate_hero_${pagina}.html`
    execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), `/pages/posteit/${pagina}.shtml`, slug], { cwd: ROOT })
    R[pagina] = {}
    for (const l of L) {
      const page = await browser.newPage({ viewport: { width: l, height: 900 } })
      await page.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle' })
      await page.waitForTimeout(700)
      R[pagina][l] = await page.evaluate(SONDA)
      await page.close()
    }
    console.error('misurata', pagina)
  }
} finally { await browser.close(); server.kill() }
writeFileSync(join(ROOT, 'scratchpad', 'hero.json'), JSON.stringify(R, null, 1))
for (const p of Object.keys(R)) for (const l of L) {
  const r = R[p][l]; if (!r) { console.log(p, l, 'assente'); continue }
  console.log(`\n${p} @${l}  sezione ${r.sezione.w}x${r.sezione.h}  slide=${r.slide}  «${r.classi}»`)
  for (const k of ['dots', 'dotsLi', 'dotsBtn', 'frecce', 'progress']) if (r[k].length) console.log('  ' + k + ': ' + JSON.stringify(r[k]))
}
