import { chromium } from 'playwright-core'
import { trovaChromium } from '../tools/gate/chromium.mjs'
import { INIT_EAGER, attendiImmagini } from '../tools/gate/eager.mjs'
import { spawn } from 'node:child_process'
const PORTA = 8235
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: '/home/user/posteit-code-connect/kit_posteit_current/', stdio: 'ignore' })
await new Promise(r => setTimeout(r, 900))
const b = await chromium.launch({ executablePath: trovaChromium() })
const out = {}
for (const w of [414, 1334]) {
  const p = await b.newPage({ viewport: { width: w, height: 1000 } })
  await p.addInitScript(INIT_EAGER)
  await p.goto(`http://127.0.0.1:${PORTA}/__mp_scheda-default.html`, { waitUntil: 'networkidle' })
  await attendiImmagini(p)
  out[w] = await p.evaluate(() => {
    const sp = document.querySelector('.advantage-detail-spec, .price-detail, .abstract-advantage')
    if (!sp) return null
    const R = (n, o) => { const r = n.getBoundingClientRect(), ro = o.getBoundingClientRect()
      return { w: +r.width.toFixed(2), h: +r.height.toFixed(2), x: +(r.left-ro.left).toFixed(2), y: +(r.top-ro.top).toFixed(2) } }
    const acc = []
    const go = (n, d) => { if (d > 5) return
      const s = getComputedStyle(n)
      acc.push({ d, tag: n.tagName, cls: (n.className||'').slice(0,34), ...R(n, sp), m: s.margin, p: s.padding, fs: s.fontSize, lh: s.lineHeight, txt: n.children.length ? '' : n.textContent.trim().slice(0,18) })
      for (const c of n.children) go(c, d+1) }
    go(sp, 0)
    return acc.slice(0, 16)
  })
  await p.close()
}
await b.close(); srv.kill()
console.log(JSON.stringify(out))
