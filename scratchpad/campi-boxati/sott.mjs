import { createRequire } from 'node:module'; import { join } from 'node:path'
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs'
const require = createRequire(join(process.env.NODE_PATH, 'x')); const { chromium } = require('playwright')
const b = await chromium.launch({ executablePath: trovaChromium() })
for (const prop of [false, true]) {
  const pg = await (await b.newContext({ viewport: { width: 1280, height: 900 } })).newPage()
  await pg.goto('http://localhost:8091/prova.html', { waitUntil: 'networkidle' })
  if (prop) await pg.click('.fascia-anello')
  const out = []
  for (const sel of ['footer a[href]:not(:has(svg)):not(:has(img))', '#riepilogo-errori a']) {
    await pg.evaluate(s => document.querySelector(s).scrollIntoView({ block: 'center' }), sel)
    const r = await pg.evaluate(s => { const b = document.querySelector(s).getBoundingClientRect(); return { x: b.left + 10, y: b.top + b.height / 2 } }, sel)
    await pg.mouse.move(2, 2); await pg.waitForTimeout(100)
    const a = await pg.evaluate(s => { const c = getComputedStyle(document.querySelector(s)); return c.textDecorationLine + ' ' + c.textDecorationThickness + ' ' + c.color }, sel)
    await pg.mouse.move(r.x, r.y); await pg.waitForTimeout(250)
    const h = await pg.evaluate(s => { const c = getComputedStyle(document.querySelector(s)); return c.textDecorationLine + ' ' + c.textDecorationThickness + ' ' + c.color }, sel)
    out.push(sel.slice(0, 18) + ': ' + a + ' → ' + h)
  }
  console.log(prop ? 'proposta' : 'kit oggi', '\n  ' + out.join('\n  '))
}
await b.close()
