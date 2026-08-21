import { readFileSync } from 'node:fs'
import { INIT_EAGER, attendiImmagini } from '../tools/gate/eager.mjs'
import { trovaChromium } from '../tools/gate/chromium.mjs'
import { spawn } from 'node:child_process'
const { chromium } = await import('playwright-core')
const porta = 8199
const srv = spawn('python3', ['-m','http.server', String(porta)], { cwd: '/home/user/posteit-code-connect/kit_posteit_current', stdio: 'ignore' })
await new Promise(r => setTimeout(r, 900))
const b = await chromium.launch({ executablePath: trovaChromium() })
const out = {}
for (const w of [414, 768, 1024, 1334]) {
  const ctx = await b.newContext({ viewport: { width: w, height: 1000 } })
  await ctx.addInitScript(INIT_EAGER)
  const p = await ctx.newPage()
  await p.goto(`http://localhost:${porta}/__sonda_home.html`, { waitUntil: 'load' })
  await attendiImmagini(p)
  out[w] = await p.evaluate(() => {
    const els = [...document.querySelectorAll('.panel-cards-picture.mode-xs-stretch .line-clamp')]
    return els.map(e => {
      const r = e.getBoundingClientRect()
      const b = getComputedStyle(e, '::before'), a = getComputedStyle(e, '::after')
      const cs = getComputedStyle(e)
      return {
        cls: e.className, w: Math.round(r.width*100)/100, h: Math.round(r.height*100)/100,
        scrollH: e.scrollHeight, maxH: cs.maxHeight, ta: cs.textAlign,
        before: { content: b.content, display: b.display, pos: b.position, right: b.right, bottom: b.bottom, bg: b.backgroundColor, color: b.color, fs: b.fontSize },
        after: { content: a.content, display: a.display, w: a.width, h: a.height, right: a.right, mt: a.marginTop, bg: a.backgroundColor }
      }
    })
  })
  await ctx.close()
}
await b.close(); srv.kill()
console.log(JSON.stringify(out, null, 1))
