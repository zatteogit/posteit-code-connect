import { chromium } from 'playwright-core'
import { trovaChromium } from '../tools/gate/chromium.mjs'
import { INIT_EAGER, attendiImmagini } from '../tools/gate/eager.mjs'
import { spawn } from 'node:child_process'

const PORTA = 8199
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
    const r = n => n ? { w: +n.getBoundingClientRect().width.toFixed(2), h: +n.getBoundingClientRect().height.toFixed(2), y: +n.getBoundingClientRect().top.toFixed(2) } : null
    const cs = n => n ? getComputedStyle(n) : null
    const g1 = document.querySelector('.equalize-group-1')
    const celle = [...g1.children]
    const cards = celle.map(c => c.querySelector('.panel'))
    const parti = cards.map(card => ({
      panel: r(card),
      wrap: r(card.querySelector('.panel-wrap')),
      heading: r(card.querySelector('.panel-heading')),
      subinfo: r(card.querySelector('.panel-heading-subinfo')),
      titolo: r(card.querySelector('.cards-text-heading')),
      bordo: r(card.querySelector('.border-xs-bottom')),
      body: r(card.querySelector('.panel-body')),
      content: r(card.querySelector('.cards-content')),
      contentMinH: cs(card.querySelector('.cards-content')).minHeight,
      mt4: r(card.querySelector('.cards-content .mt-4')),
      footer: r(card.querySelector('.panel-footer')),
      btnc: r(card.querySelector('.btn-container')),
      wrapPad: cs(card.querySelector('.panel-wrap')).padding,
      panelPad: cs(card).padding,
      panelMB: cs(card).marginBottom
    }))
    return {
      riga: r(g1),
      celle: celle.map(r),
      cards: parti
    }
  })
  await p.close()
}
await b.close(); srv.kill()
console.log(JSON.stringify(out, null, 1))
