import { createRequire } from 'node:module'; import { join } from 'node:path'
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs'
const require = createRequire(join(process.env.NODE_PATH, 'x')); const { chromium } = require('playwright')
const b = await chromium.launch({ executablePath: trovaChromium() })
const pg = await (await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 })).newPage()
const falliti = []; pg.on('response', r => { if (r.status() >= 400) falliti.push(r.status() + ' ' + r.url().replace('http://localhost:8092', '')) })
await pg.goto('http://localhost:8092/modulo/prova.html', { waitUntil: 'networkidle' })
await pg.fill('#nome', ''); await pg.fill('#importo-euro', '')
await pg.locator('.btn-primary').first().scrollIntoViewIfNeeded(); await pg.locator('.btn-primary').first().tap(); await pg.waitForTimeout(500)
await pg.locator('[data-apri-calendario]').scrollIntoViewIfNeeded(); await pg.locator('[data-apri-calendario]').tap(); await pg.waitForTimeout(500)
const r = await pg.evaluate(async () => {
  const imgs = [...document.images].filter(i => i.offsetParent || i.closest('label')).map(i => ({ src: i.getAttribute('src'), ok: i.complete && i.naturalWidth > 0 }))
  const uses = [...document.querySelectorAll('svg use')].map(u => u.getAttribute('href') || u.getAttribute('xlink:href'))
  return { rotte: imgs.filter(i => !i.ok), nImg: imgs.length, usiAssoluti: [...new Set(uses.filter(u => u && u.startsWith('/')))] }
})
console.log(JSON.stringify(r, null, 1)); console.log('404:', [...new Set(falliti)])
await pg.locator('#cognome').scrollIntoViewIfNeeded(); await pg.locator('.form-group:has(#cognome)').screenshot({ path: process.env.S + '/cognome.png' })
await pg.locator('.calendario').screenshot({ path: process.env.S + '/cal.png' })
await b.close()
