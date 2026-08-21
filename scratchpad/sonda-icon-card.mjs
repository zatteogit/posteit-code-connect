import { chromium } from 'playwright-core'
import { trovaChromium } from '../tools/gate/chromium.mjs'
import { INIT_EAGER, attendiImmagini } from '../tools/gate/eager.mjs'
import { spawn } from 'node:child_process'
const PORTA = 8207
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: '/home/user/posteit-code-connect/kit_posteit_current/', stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: trovaChromium() })
const out = {}
for (const w of [414, 768, 1024, 1334]) {
  const p = await b.newPage({ viewport: { width: w, height: 1000 } })
  await p.addInitScript(INIT_EAGER)
  await p.goto(`http://127.0.0.1:${PORTA}/__sonda_appuntamenti_home.html`, { waitUntil: 'networkidle' })
  await attendiImmagini(p)
  out[w] = await p.evaluate(() => {
    const R = n => n ? { h: +n.getBoundingClientRect().height.toFixed(4), y: +n.getBoundingClientRect().top.toFixed(4) } : null
    const g2 = document.querySelector('.equalize-group-2')
    return {
      riga: R(g2),
      celle: [...g2.children].map(c => ({ ...R(c), cls: c.className })),
      cards: [...g2.querySelectorAll('.panel')].map(c => ({ ...R(c), mb: getComputedStyle(c).marginBottom })),
      wrap: [...g2.querySelectorAll('.panel-wrap')].map(c => ({ ...R(c), p: getComputedStyle(c).padding })),
      heading: [...g2.querySelectorAll('.panel-heading')].map(R),
      h3: [...g2.querySelectorAll('.cards-text-heading')].map(c => ({ ...R(c), lh: getComputedStyle(c).lineHeight, fs: getComputedStyle(c).fontSize })),
      body: [...g2.querySelectorAll('.panel-body')].map(R),
      pTag: [...g2.querySelectorAll('.cards-content p')].map(R)
    }
  })
  await p.close()
}
await b.close(); srv.kill()
console.log(JSON.stringify(out))
