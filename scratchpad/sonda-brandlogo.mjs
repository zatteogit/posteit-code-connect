import { chromium } from 'playwright-core'
import { trovaChromium } from '../tools/gate/chromium.mjs'
import { INIT_EAGER, attendiImmagini } from '../tools/gate/eager.mjs'
import { spawn } from 'node:child_process'
const PORTA = 8221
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
    const img = document.querySelector('.h-brand-standard')
    const h1 = img ? img.closest('h1') : null
    const R = n => n ? { w: +n.getBoundingClientRect().width.toFixed(2), h: +n.getBoundingClientRect().height.toFixed(2), x: +n.getBoundingClientRect().left.toFixed(2), y: +n.getBoundingClientRect().top.toFixed(2) } : null
    const s = img ? getComputedStyle(img) : null
    return { img: R(img), h1: R(h1), maxW: s && s.maxWidth, maxH: s && s.maxHeight, mx: s && s.marginLeft + '/' + s.marginRight, sub: R(document.querySelector('.abstract-subtitle')) }
  })
  await p.close()
}
await b.close(); srv.kill()
console.log(JSON.stringify(out, null, 1))
