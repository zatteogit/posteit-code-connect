import { createRequire } from 'node:module'; import { join } from 'node:path'
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs'
const require = createRequire(join(process.env.NODE_PATH, 'x')); const { chromium } = require('playwright')
const b = await chromium.launch({ executablePath: trovaChromium() })
const PAGINA = process.env.PAGINA || 'http://localhost:8091/prova.html'
// [input, contenitore visivo da toccare, reset]
const casi = [
  ['consegna-casa', '.box-rack:has(#consegna-casa)'],
  ['sesso-f', '.form-check:has(#sesso-f)'],
  ['fascia-3', 'label[for="fascia-3"]'],
  ['consenso-offerte', '.form-check:has(#consenso-offerte)'],
  ['notifiche-email', '.form-check:has(#notifiche-email), .toggles:has(#notifiche-email)'],
]
const punti = [['bordo-alto-sx', .01, .03], ['bordo-alto-dx', .99, .03], ['centro', .5, .5], ['bordo-basso-sx', .01, .97], ['bordo-basso-dx', .99, .97], ['testo-2', .3, .75]]
for (const mobile of [true, false]) {
  const ctx = await b.newContext(mobile ? { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 } : { viewport: { width: 1280, height: 900 } })
  const out = {}
  for (const [id, sel] of casi) {
    out[id] = {}
    for (const [p, fx, fy] of punti) {
      const pg = await ctx.newPage(); await pg.goto(PAGINA, { waitUntil: 'networkidle' })
      const l = pg.locator(sel).first(); await l.scrollIntoViewIfNeeded(); const r = await l.boundingBox()
      const prima = await pg.evaluate(i => document.getElementById(i).checked, id)
      const x = r.x + r.width * fx, y = r.y + r.height * fy
      const hit = await pg.evaluate(([x, y]) => { const e = document.elementFromPoint(x, y); return e ? e.tagName.toLowerCase() + (e.className && typeof e.className === 'string' ? '.' + e.className.split(' ')[0] : '') : '-' }, [x, y])
      if (mobile) await pg.touchscreen.tap(x, y); else await pg.mouse.click(x, y)
      await pg.waitForTimeout(120)
      const dopo = await pg.evaluate(i => document.getElementById(i).checked, id)
      out[id][p] = (prima !== dopo ? 'ok' : 'NO') + ' ' + hit
      await pg.close()
    }
    out[id].box = await (async () => { const pg = await ctx.newPage(); await pg.goto(PAGINA, { waitUntil: 'networkidle' }); const r = await pg.locator(sel).first().boundingBox(); await pg.close(); return Math.round(r.width) + '×' + Math.round(r.height) })()
  }
  console.log(mobile ? 'MOBILE' : 'DESKTOP'); console.table(out)
  await ctx.close()
}
await b.close()
