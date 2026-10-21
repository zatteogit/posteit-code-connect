import { createRequire } from 'node:module'; import { join } from 'node:path'
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs'
const require = createRequire(join(process.env.NODE_PATH, 'x')); const { chromium } = require('playwright')
const b = await chromium.launch({ executablePath: trovaChromium() })
for (const prop of [false, true]) {
  const pg = await (await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true })).newPage()
  await pg.goto('http://localhost:8091/prova.html', { waitUntil: 'networkidle' })
  if (prop) await pg.locator('.fascia-anello').tap()
  // bottone secondario che non naviga: lo rendo innocuo
  await pg.evaluate(() => { const b = document.querySelector('.btn-secondary.btn-xs-expand'); b.type = 'button'; b.removeAttribute('formaction'); b.onclick = e => e.preventDefault(); b.scrollIntoView({ block: 'center' }) })
  const r = await pg.locator('.btn-secondary.btn-xs-expand').boundingBox(); await pg.touchscreen.tap(r.x + r.width / 2, r.y + r.height / 2); await pg.waitForTimeout(300)
  console.log(prop ? 'proposta' : 'kit oggi', '— dopo il tocco:', await pg.evaluate(() => { const b = document.querySelector('.btn-secondary.btn-xs-expand'), s = getComputedStyle(b); return s.backgroundColor + ' / ' + s.color + ' hover=' + b.matches(':hover') + ' focus=' + b.matches(':focus') }))
}
await b.close()
