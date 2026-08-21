import { chromium } from 'playwright-core'
import { trovaChromium } from '../tools/gate/chromium.mjs'
import { INIT_EAGER, attendiImmagini } from '../tools/gate/eager.mjs'
import { spawn } from 'node:child_process'
const PORTA = 8227
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: '/home/user/posteit-code-connect/kit_posteit_current/', stdio: 'ignore' })
await new Promise(r => setTimeout(r, 900))
const b = await chromium.launch({ executablePath: trovaChromium() })
const out = {}
for (const w of [414, 768]) {
  const p = await b.newPage({ viewport: { width: w, height: 1000 } })
  await p.addInitScript(INIT_EAGER)
  await p.goto(`http://127.0.0.1:${PORTA}/__mp_brand.html`, { waitUntil: 'networkidle' })
  await attendiImmagini(p)
  out[w] = await p.evaluate(() => {
    const wrap = document.querySelector('.select-wrapper')
    if (!wrap) return null
    const sel = wrap.querySelector('select')
    const R = (n, o) => { const r = n.getBoundingClientRect(); const ro = o.getBoundingClientRect()
      return { w: +r.width.toFixed(2), h: +r.height.toFixed(2), xRel: +(r.left - ro.left).toFixed(2), yRel: +(r.top - ro.top).toFixed(2) } }
    const cs = n => { const s = getComputedStyle(n); return { bg: s.backgroundColor, bgi: s.backgroundImage.slice(0, 90), bgp: s.backgroundPosition, bgs: s.backgroundSize, bd: s.border, br: s.borderRadius, p: s.padding, fs: s.fontSize, lh: s.lineHeight, c: s.color, appearance: s.appearance } }
    const pseudo = (n, w2) => { const s = getComputedStyle(n, w2); return { content: s.content, pos: s.position, t: s.top, r: s.right, b: s.bottom, l: s.left, w: s.width, h: s.height, bg: s.backgroundColor, bgi: s.backgroundImage.slice(0, 70), tr: s.transform, bw: s.borderWidth, bc: s.borderColor, d: s.display } }
    return {
      wrap: { ...R(wrap, wrap.parentElement), cls: wrap.className, ...cs(wrap) },
      select: { ...R(sel, wrap), ...cs(sel) },
      wrapAfter: pseudo(wrap, '::after'), wrapBefore: pseudo(wrap, '::before'),
      selAfter: pseudo(sel, '::after')
    }
  })
  await p.close()
}
await b.close(); srv.kill()
console.log(JSON.stringify(out, null, 1))
