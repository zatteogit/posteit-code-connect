// Due domande: il puntino del carosello hero ha uno stato hover nel kit?
// e che geometria ha il bottone play/pausa (.slick-autoplay-toggle-button)?
// L'hover si prova con un hover VERO (page.hover), non con forcePseudoState,
// e con un caso positivo di controllo: un elemento che l'hover lo cambia di sicuro.
import { readdirSync, existsSync } from 'node:fs'; import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
const ROOT = new URL('..', import.meta.url).pathname, KIT = join(ROOT, 'kit_posteit_current'), PORTA = 8133
function chr() { for (const d of readdirSync('/opt/pw-browsers')) for (const c of [join('/opt/pw-browsers', d, 'chrome-linux', 'chrome'), join('/opt/pw-browsers', d, 'chrome-linux', 'headless_shell')]) if (existsSync(c)) return c }
const { chromium } = await import('playwright-core')
const s = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' }); await new Promise(r => setTimeout(r, 700))
const b = await chromium.launch({ executablePath: chr(), args: ['--no-sandbox'] })
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), '/pages/posteit/home.shtml', '__gate_hv.html'], { cwd: ROOT })
const sel = '#content-abstract-hero .slick-dots-hero-progressive .slick-dots li:not(.slick-active) button'
for (const larghezza of [375, 768, 992, 1200]) {
  const pg = await b.newPage({ viewport: { width: larghezza, height: 900 } })
  await pg.goto(`http://localhost:${PORTA}/__gate_hv.html`, { waitUntil: 'networkidle' })
  await pg.waitForTimeout(1200)
  const leggi = () => pg.evaluate(s2 => {
    const el = document.querySelector(s2); if (!el) return null
    const c = getComputedStyle(el), r = el.getBoundingClientRect()
    return { bg: c.backgroundColor, bordo: c.borderColor + ' ' + c.borderWidth, w: +r.width.toFixed(2), h: +r.height.toFixed(2), raggio: c.borderRadius, opacity: c.opacity }
  }, sel)
  const riposo = await leggi()
  await pg.hover(sel).catch(() => {}); await pg.waitForTimeout(700)
  const hover = await leggi()
  // controllo positivo: un link del kit che l'hover cambia di sicuro
  const ctrlSel = '#content-abstract-hero .btn'
  const ctrlPrima = await pg.evaluate(s2 => { const el = document.querySelector(s2); return el ? getComputedStyle(el).backgroundColor : null }, ctrlSel)
  await pg.hover(ctrlSel).catch(() => {}); await pg.waitForTimeout(700)
  const ctrlDopo = await pg.evaluate(s2 => { const el = document.querySelector(s2); return el ? getComputedStyle(el).backgroundColor : null }, ctrlSel)
  const toggle = await pg.evaluate(() => {
    const el = document.querySelector('#content-abstract-hero .slick-autoplay-toggle-button')
    if (!el) return null
    const c = getComputedStyle(el), r = el.getBoundingClientRect()
    const svg = el.querySelector('svg, .slick-pause-icon, .slick-play-icon')
    return { classi: el.className, w: +r.width.toFixed(2), h: +r.height.toFixed(2), colore: c.color, bg: c.backgroundColor, opacity: c.opacity, html: el.innerHTML.replace(/\s+/g, ' ').slice(0, 140), svgBox: svg ? { w: +svg.getBoundingClientRect().width.toFixed(2), h: +svg.getBoundingClientRect().height.toFixed(2) } : null }
  })
  await pg.close()
  console.log('\n== ' + larghezza + ' ==')
  console.log(' riposo ', JSON.stringify(riposo))
  console.log(' hover  ', JSON.stringify(hover))
  console.log(' cambia?', JSON.stringify(riposo) !== JSON.stringify(hover), '| controllo positivo btn:', ctrlPrima, '→', ctrlDopo, ctrlPrima !== ctrlDopo ? '(hover funziona)' : '(HOVER NON ATTIVATO — misura non valida)')
  console.log(' toggle ', JSON.stringify(toggle))
}
await b.close(); s.kill()
