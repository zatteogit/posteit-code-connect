import { createRequire } from 'node:module'; import { join } from 'node:path'
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs'
const require = createRequire(join(process.env.NODE_PATH, 'x')); const { chromium } = require('playwright')
const b = await chromium.launch({ executablePath: trovaChromium() })
for (const w of [360, 1280]) {
  const pg = await (await b.newContext({ viewport: { width: w, height: 844 } })).newPage()
  const err = []; pg.on('pageerror', e => err.push(e.message))
  await pg.goto('http://localhost:8091/prova.html', { waitUntil: 'networkidle' })
  const leggi = async () => { await pg.keyboard.press('Shift'); await pg.evaluate(() => document.getElementById('otp-2').focus()); await pg.waitForTimeout(80); return pg.evaluate(() => { const i = document.getElementById('otp-2'), s = getComputedStyle(i), g = i.parentElement, r = [...g.children].map(x => x.getBoundingClientRect()); return s.outlineColor + ' off=' + s.outlineOffset + ' gap=' + getComputedStyle(g).columnGap + ' destra=' + Math.round(r[r.length - 1].right) + '/' + document.documentElement.clientWidth }) }
  const prima = await leggi()
  await pg.click('.fascia-anello'); const stato = await pg.evaluate(() => document.querySelector('.fascia-anello').getAttribute('aria-pressed'))
  const dopo = await leggi()
  console.log(w, 'kit:', prima, '| proposta (' + stato + '):', dopo, err)
}
await b.close()
