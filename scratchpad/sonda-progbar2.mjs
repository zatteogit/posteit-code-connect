// Il gruppo intero: pulsante play/pausa + ul dei puntini, posizioni assolute e scatto d'insieme.
import { readdirSync, existsSync, mkdirSync } from 'node:fs'; import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
const ROOT = new URL('..', import.meta.url).pathname, KIT = join(ROOT, 'kit_posteit_current'), PORTA = 8153
const OUT = join(ROOT, 'scratchpad', 'progbar'); mkdirSync(OUT, { recursive: true })
function chr() { for (const d of readdirSync('/opt/pw-browsers')) for (const c of [join('/opt/pw-browsers', d, 'chrome-linux', 'chrome'), join('/opt/pw-browsers', d, 'chrome-linux', 'headless_shell')]) if (existsSync(c)) return c }
const { chromium } = await import('playwright-core')
const s = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' }); await new Promise(r => setTimeout(r, 700))
const b = await chromium.launch({ executablePath: chr(), args: ['--no-sandbox'] })
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), '/pages/posteit/home.shtml', '__gate_pb.html'], { cwd: ROOT })
for (const larghezza of [375, 768, 992, 1200]) {
  const pg = await b.newPage({ viewport: { width: larghezza, height: 900 }, deviceScaleFactor: 4 })
  await pg.goto(`http://localhost:${PORTA}/__gate_pb.html`, { waitUntil: 'networkidle' })
  await pg.waitForTimeout(2600)
  const r = await pg.evaluate(() => {
    const q = s => document.querySelector(s)
    const bar = q('#content-abstract-hero .slick-dots-hero-progressive')
    const ul = q('#content-abstract-hero .slick-dots-hero-progressive .slick-dots')
    const tg = q('#content-abstract-hero .slick-autoplay-toggle-button')
    const box = e => { const r = e.getBoundingClientRect(); return { x: +r.x.toFixed(2), y: +r.y.toFixed(2), w: +r.width.toFixed(2), h: +r.height.toFixed(2) } }
    const svg = tg && tg.querySelector('svg')
    const cs = tg && getComputedStyle(tg)
    return {
      bar: box(bar), ul: box(ul),
      toggle: tg ? { box: box(tg), colore: cs.color, bg: cs.backgroundColor, opacity: cs.opacity, padding: cs.padding, classi: tg.className,
        svg: svg ? { box: box(svg), viewBox: svg.getAttribute('viewBox'), fill: getComputedStyle(svg).fill } : null,
        html: tg.innerHTML.replace(/\s+/g, ' ').slice(0, 200) } : null,
      dxUl: +(ul.getBoundingClientRect().x - bar.getBoundingClientRect().x).toFixed(2),
      dxToggle: tg ? +(tg.getBoundingClientRect().x - bar.getBoundingClientRect().x).toFixed(2) : null,
      gapToggleUl: tg ? +(ul.getBoundingClientRect().x - (tg.getBoundingClientRect().x + tg.getBoundingClientRect().width)).toFixed(2) : null,
      dyCentri: tg ? +((ul.getBoundingClientRect().y + ul.getBoundingClientRect().height / 2) - (tg.getBoundingClientRect().y + tg.getBoundingClientRect().height / 2)).toFixed(2) : null
    }
  })
  console.log('\n=== ' + larghezza + ' ===\n' + JSON.stringify(r, null, 1))
  // scatto d'insieme: rettangolo che contiene toggle + ul
  const clip = await pg.evaluate(() => {
    const ul = document.querySelector('#content-abstract-hero .slick-dots-hero-progressive .slick-dots')
    const tg = document.querySelector('#content-abstract-hero .slick-autoplay-toggle-button')
    const a = ul.getBoundingClientRect(), t = tg ? tg.getBoundingClientRect() : a
    const x = Math.min(a.x, t.x) - 6, y = Math.min(a.y, t.y) - 6
    return { x, y, width: Math.max(a.right, t.right) - x + 6, height: Math.max(a.bottom, t.bottom) - y + 6 }
  })
  await pg.screenshot({ path: join(OUT, 'kit-gruppo-' + larghezza + '.png'), clip })
  await pg.close()
}
await b.close(); s.kill()
