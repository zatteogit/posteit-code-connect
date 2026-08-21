import { chromium } from 'playwright-core'
import { trovaChromium } from '../tools/gate/chromium.mjs'
import { INIT_EAGER, attendiImmagini } from '../tools/gate/eager.mjs'
import { spawn } from 'node:child_process'
const PORTA = 8229
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: '/home/user/posteit-code-connect/kit_posteit_current/', stdio: 'ignore' })
await new Promise(r => setTimeout(r, 900))
const b = await chromium.launch({ executablePath: trovaChromium() })
const out = {}
for (const w of [414, 768, 1024, 1334]) {
  const p = await b.newPage({ viewport: { width: w, height: 1000 } })
  await p.addInitScript(INIT_EAGER)
  await p.goto(`http://127.0.0.1:${PORTA}/__mp_brand.html`, { waitUntil: 'networkidle' })
  await attendiImmagini(p)
  out[w] = await p.evaluate(() => {
    const blk = document.querySelector('.content.slick-h-scroll')
    const R = n => n ? { w: +n.getBoundingClientRect().width.toFixed(2), h: +n.getBoundingClientRect().height.toFixed(2), x: +n.getBoundingClientRect().left.toFixed(2) } : null
    const list = blk.querySelector('.slick-list')
    const track = blk.querySelector('.slick-track')
    const slides = [...blk.querySelectorAll('.slick-slide')].slice(0, 3)
    const cs = n => { const s = getComputedStyle(n); return { m: s.margin, p: s.padding, ov: s.overflow } }
    return {
      container: R(blk.querySelector('.container')),
      row: R(blk.querySelector('.row')),
      list: { ...R(list), ...cs(list) },
      track: R(track),
      slides: slides.map(s => ({ ...R(s), m: getComputedStyle(s).margin, p: getComputedStyle(s).padding })),
      card: R(blk.querySelector('.slick-slide .panel, .slick-slide > div > *'))
    }
  })
  await p.close()
}
await b.close(); srv.kill()
console.log(JSON.stringify(out, null, 1))
