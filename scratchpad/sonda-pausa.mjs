// Il glifo di pausa/play del carosello hero: che cos'e' e che misure ha.
import { readdirSync, existsSync } from 'node:fs'; import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
const ROOT = new URL('..', import.meta.url).pathname, KIT = join(ROOT, 'kit_posteit_current'), PORTA = 8155
function chr() { for (const d of readdirSync('/opt/pw-browsers')) for (const c of [join('/opt/pw-browsers', d, 'chrome-linux', 'chrome'), join('/opt/pw-browsers', d, 'chrome-linux', 'headless_shell')]) if (existsSync(c)) return c }
const { chromium } = await import('playwright-core')
const s = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' }); await new Promise(r => setTimeout(r, 700))
const b = await chromium.launch({ executablePath: chr(), args: ['--no-sandbox'] })
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), '/pages/posteit/home.shtml', '__gate_pb.html'], { cwd: ROOT })
for (const larghezza of [375, 1200]) {
  const pg = await b.newPage({ viewport: { width: larghezza, height: 900 }, deviceScaleFactor: 4 })
  await pg.goto(`http://localhost:${PORTA}/__gate_pb.html`, { waitUntil: 'networkidle' })
  await pg.waitForTimeout(1500)
  const r = await pg.evaluate(() => {
    const tg = document.querySelector('#content-abstract-hero .slick-autoplay-toggle-button')
    const pausa = tg.querySelector('.slick-pause-icon'), play = tg.querySelector('.slick-play-icon')
    const bx = e => { const r = e.getBoundingClientRect(); return { x: +r.x.toFixed(2), y: +r.y.toFixed(2), w: +r.width.toFixed(2), h: +r.height.toFixed(2) } }
    const st = (e, ps) => { const c = getComputedStyle(e, ps); return { display: c.display, w: c.width, h: c.height, fs: c.fontSize, content: c.content, ff: c.fontFamily, colore: c.color, bg: c.backgroundColor, bgImg: (c.backgroundImage||'').slice(0,90), maskImage: (c.maskImage||'').slice(0,90), border: c.borderWidth + ' ' + c.borderColor } }
    return { bottone: bx(tg), pausa: { box: bx(pausa), el: st(pausa, null), before: st(pausa, '::before'), after: st(pausa, '::after') }, play: { el: st(play, null), before: st(play, '::before') } }
  })
  console.log('\n=== ' + larghezza + ' ===\n' + JSON.stringify(r, null, 1))
  const el = await pg.$('#content-abstract-hero .slick-autoplay-toggle-button')
  await el.screenshot({ path: join(ROOT, 'scratchpad', 'progbar', 'kit-pausa-' + larghezza + '.png') })
  await pg.close()
}
await b.close(); s.kill()
