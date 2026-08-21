import { chromium } from 'playwright-core'
import { trovaChromium } from '../tools/gate/chromium.mjs'
import { INIT_EAGER, attendiImmagini } from '../tools/gate/eager.mjs'
import { spawn } from 'node:child_process'
const PORTA = 8201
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
    const R = n => n ? { w: +n.getBoundingClientRect().width.toFixed(2), h: +n.getBoundingClientRect().height.toFixed(2), y: +n.getBoundingClientRect().top.toFixed(2) } : null
    const C = n => { const s = getComputedStyle(n); return { m: s.margin, p: s.padding, mh: s.minHeight, lh: s.lineHeight, fs: s.fontSize, d: s.display } }
    const g1 = document.querySelector('.equalize-group-1')
    return [...g1.children].map(cell => {
      const card = cell.querySelector('.panel')
      const cc = card.querySelector('.cards-content')
      const mt4 = cc.querySelector('.mt-4')
      const row = mt4.querySelector('.row')
      const cols = [...row.children]
      const sub = card.querySelector('.panel-heading-subinfo')
      const kind = card.querySelector('.kind')
      const bordo = card.querySelector('.border-xs-bottom')
      const h3 = card.querySelector('.cards-text-heading')
      const ul = card.querySelector('.list-inline')
      const btnc = card.querySelector('.btn-container')
      const btns = [...card.querySelectorAll('.btn')]
      return {
        content: Object.assign(R(cc), C(cc)),
        mt4: Object.assign(R(mt4), C(mt4)),
        row: R(row),
        cols: cols.map(c => ({ cls: c.className, ...R(c), p: getComputedStyle(c).padding })),
        colKids: cols.map(c => [...c.children].map(k => ({ tag: k.tagName, cls: k.className, ...R(k), m: getComputedStyle(k).margin }))),
        subinfo: Object.assign(R(sub), C(sub)),
        kind: Object.assign(R(kind), C(kind)),
        bordo: Object.assign(R(bordo), C(bordo)),
        bordoBw: getComputedStyle(bordo).borderBottomWidth + ' ' + getComputedStyle(bordo).borderBottomColor,
        h3: Object.assign(R(h3), C(h3)),
        btnc: Object.assign(R(btnc), C(btnc)),
        btns: btns.map(x => ({ ...R(x), m: getComputedStyle(x).margin, txt: x.textContent.trim().slice(0, 24) }))
      }
    })
  })
  await p.close()
}
await b.close(); srv.kill()
console.log(JSON.stringify(out))
