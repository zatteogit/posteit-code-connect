import { chromium } from 'playwright-core'
import { trovaChromium } from '../tools/gate/chromium.mjs'
import { INIT_EAGER, attendiImmagini } from '../tools/gate/eager.mjs'
import { spawn } from 'node:child_process'
const PORTA = 8205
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
    const R = n => n ? { h: +n.getBoundingClientRect().height.toFixed(3), y: +n.getBoundingClientRect().top.toFixed(3) } : null
    const bm = document.querySelector('#content-main')
    const catena = []
    let cur = bm
    const scendi = (n, d) => {
      if (d > 7 || !n) return
      catena.push({ d, cls: (n.className||'').slice(0,44) || n.tagName, id: n.id, ...R(n), m: getComputedStyle(n).margin })
      for (const c of n.children) scendi(c, d+1)
    }
    scendi(bm, 0)
    return {
      blocchi: [...document.querySelectorAll('main > .content')].map(n => ({ cls: n.className.slice(0,40), ...R(n), mb: getComputedStyle(n).marginBottom })),
      catena: catena.filter(x => x.d <= 8),
      footer: R(document.querySelector('#footer')),
      header: R(document.querySelector('#header') || document.querySelector('header'))
    }
  })
  await p.close()
}
await b.close(); srv.kill()
console.log(JSON.stringify(out, null, 1))
