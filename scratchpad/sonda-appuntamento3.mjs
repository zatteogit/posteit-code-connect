import { chromium } from 'playwright-core'
import { trovaChromium } from '../tools/gate/chromium.mjs'
import { INIT_EAGER, attendiImmagini } from '../tools/gate/eager.mjs'
import { spawn } from 'node:child_process'
const PORTA = 8203
const URL = `http://127.0.0.1:${PORTA}/__sonda_appuntamenti_home.html`
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: '/home/user/posteit-code-connect/kit_posteit_current/', stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: trovaChromium() })
const out = {}
for (const w of [414, 768, 1024, 1334]) {
  const p = await b.newPage({ viewport: { width: w, height: 1000 } })
  await p.addInitScript(INIT_EAGER)
  await p.goto(URL, { waitUntil: 'networkidle' })
  await attendiImmagini(p)
  out[w] = await p.evaluate(() => {
    const R = n => n ? { h: +n.getBoundingClientRect().height.toFixed(2), y: +n.getBoundingClientRect().top.toFixed(2) } : null
    const doc = [...document.body.children].reduce((a, n) => Math.max(a, n.getBoundingClientRect().bottom), 0)
    const blocchi = [...document.querySelectorAll('main > .content')].map(n => ({ cls: n.className, ...R(n), mb: getComputedStyle(n).marginBottom, mt: getComputedStyle(n).marginTop }))
    const g1 = document.querySelector('.equalize-group-1')
    const cs = getComputedStyle(g1)
    return {
      doc: +doc.toFixed(2),
      blocchi,
      riga: { ...R(g1), m: cs.margin },
      celle: [...g1.children].map(c => ({ ...R(c), cls: c.className })),
      panelMB: [...g1.querySelectorAll('.panel')].map(x => getComputedStyle(x).marginBottom),
      contentMain: R(document.querySelector('#content-main')),
      contentMainCS: (() => { const s = getComputedStyle(document.querySelector('#content-main')); return { mb: s.marginBottom, mt: s.marginTop, p: s.padding } })(),
      contentWrap: R(document.querySelector('#content-main .content-wrap')),
      container: R(document.querySelector('#content-main .container'))
    }
  })
  await p.close()
}
await b.close(); srv.kill()
console.log(JSON.stringify(out, null, 1))
