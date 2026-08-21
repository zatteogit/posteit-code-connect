import { chromium } from 'playwright-core'
import { trovaChromium } from '../tools/gate/chromium.mjs'
import { INIT_EAGER, attendiImmagini } from '../tools/gate/eager.mjs'
import { spawn } from 'node:child_process'
const PORTA = 8219
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: '/home/user/posteit-code-connect/kit_posteit_current/', stdio: 'ignore' })
await new Promise(r => setTimeout(r, 900))
const b = await chromium.launch({ executablePath: trovaChromium() })
const out = {}
for (const w of [414, 1334]) {
  const p = await b.newPage({ viewport: { width: w, height: 1000 } })
  await p.addInitScript(INIT_EAGER)
  await p.goto(`http://127.0.0.1:${PORTA}/__mp_brand.html`, { waitUntil: 'networkidle' })
  await attendiImmagini(p)
  out[w] = await p.evaluate(() => [...document.querySelectorAll('.keybtn-wrap')].map(n => {
    const s = getComputedStyle(n), r = n.getBoundingClientRect()
    return { t: n.textContent.trim().slice(0, 20), cls: n.parentElement.className,
             w: +r.width.toFixed(2), h: +r.height.toFixed(2),
             bg: s.backgroundSize, bp: s.backgroundPosition,
             img: (s.backgroundImage.match(/ico-[a-z0-9-]+/) || [''])[0],
             pt: s.paddingTop, fs: s.fontSize, lh: s.lineHeight, ta: s.textAlign }
  }))
  await p.close()
}
await b.close(); srv.kill()
console.log(JSON.stringify(out, null, 1))
