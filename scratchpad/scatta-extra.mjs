// Scatti a scala 1 degli elementi ricostruiti sulla page Extra, lato kit/produzione.
import { chromium } from 'playwright-core'
import { trovaChromium } from '../tools/gate/chromium.mjs'
import { preparaRiproduzione, pulisciRiproduzione } from './extra/riproduzione.mjs'
const OUT = 'scratchpad/extra/scatti'
preparaRiproduzione()
const b = await chromium.launch({ executablePath: trovaChromium() })
const fatti = []
for (const w of [414, 768, 1024, 1334]) {
  const ctx = await b.newContext({ viewport: { width: w, height: 900 }, deviceScaleFactor: 1 })
  const pg = await ctx.newPage()
  await pg.goto('http://127.0.0.1:8899/__extra/cookie.html', { waitUntil: 'networkidle' })
  const el = await pg.$('#truste-consent-track > .truste-consent-content')
  await el.screenshot({ path: `${OUT}/kit-cookie-${w}.png` })
  fatti.push(`cookie ${w} ${JSON.stringify(await el.boundingBox())}`)
  await ctx.close()
}
{
  const ctx = await b.newContext({ viewport: { width: 1334, height: 900 }, deviceScaleFactor: 1 })
  const pg = await ctx.newPage()
  await pg.goto('http://127.0.0.1:8899/__extra/tgposte.html', { waitUntil: 'networkidle' })
  const el = await pg.$('#floatingBtn a')
  await el.screenshot({ path: `${OUT}/kit-tgposte.png` })
  fatti.push(`tgposte ${JSON.stringify(await el.boundingBox())}`)
  await ctx.close()
}
await b.close()
pulisciRiproduzione()
console.log(fatti.join('\n'))
