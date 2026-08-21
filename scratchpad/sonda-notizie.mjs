import { chromium } from 'playwright-core'
import { trovaChromium } from '../tools/gate/chromium.mjs'
import { INIT_EAGER, attendiImmagini } from '../tools/gate/eager.mjs'
import { spawn } from 'node:child_process'
const PORTA = 8223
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
    const R = (n, o) => n ? { w: +n.getBoundingClientRect().width.toFixed(2), h: +n.getBoundingClientRect().height.toFixed(2),
                              x: +n.getBoundingClientRect().left.toFixed(2),
                              yRel: +(n.getBoundingClientRect().top - o.getBoundingClientRect().top).toFixed(2) } : null
    const h2 = blk.querySelector('h2, .content-heading')
    return {
      blocco: { h: +blk.getBoundingClientRect().height.toFixed(2) },
      h2: R(h2, blk),
      h2pr: h2 ? getComputedStyle(h2).paddingRight : null,
      frecce: [...blk.querySelectorAll('.slick-prev, .slick-next')].map(a => ({ cls: a.className, ...R(a, blk), d: getComputedStyle(a).display, pos: getComputedStyle(a).position })),
      contenitore: R(blk.querySelector('.container'), blk)
    }
  })
  await p.close()
}
await b.close(); srv.kill()
console.log(JSON.stringify(out, null, 1))
