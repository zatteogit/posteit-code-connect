// Misura il banner cookie TrustArc di poste.it (domain posteitaliane.com, noticeType=bb)
// riprodotto in locale dal template incorporato nello script notice.
import { chromium } from 'playwright-core'
import { trovaChromium } from '../tools/gate/chromium.mjs'
import { preparaRiproduzione, pulisciRiproduzione } from './extra/riproduzione.mjs'
import { writeFileSync } from 'node:fs'

preparaRiproduzione()
const URL = 'http://127.0.0.1:8899/__extra/cookie.html'
const LARGHEZZE = [414, 768, 1024, 1334]
const SEL = {
  holder: '#consent_blackbar',
  track: '#truste-consent-track',
  overlay: '#trustarc-banner-overlay',
  content: '.truste-consent-content',
  panel: '.truste-consent-track-class',
  testo: '#truste-consent-text',
  titolo: '.truste-title',
  paragrafo: '#truste-consent-text p:nth-of-type(2)',
  linkPolicy: '#truste-cookie-button',
  gestisci: '#truste-show-consent',
  bottoni: '#truste-consent-buttons',
  accetto: '#truste-consent-button',
  nonAccetto: '#truste-consent-required2',
  chiudi: '#truste-consent-required',
  chiudiImg: '#truste-consent-required img',
}
const P = ['display','position','left','right','top','bottom','zIndex','width','height','maxWidth','flexDirection',
  'paddingTop','paddingRight','paddingBottom','paddingLeft','marginTop','marginRight','marginBottom','marginLeft',
  'backgroundColor','color','borderRadius','borderTopWidth','borderTopColor','boxShadow','opacity',
  'fontFamily','fontSize','fontWeight','lineHeight','letterSpacing','textAlign','textDecorationLine',
  'alignItems','justifyContent','gap','minWidth','whiteSpace','float','overflow']

const b = await chromium.launch({ executablePath: trovaChromium() })
const out = {}
for (const w of LARGHEZZE) {
  const ctx = await b.newContext({ viewport: { width: w, height: 900 }, deviceScaleFactor: 2 })
  const pg = await ctx.newPage()
  await pg.goto(URL, { waitUntil: 'networkidle' })
  await pg.waitForTimeout(200)
  out[w] = await pg.evaluate(({ SEL, P }) => {
    const r = {}
    for (const [k, s] of Object.entries(SEL)) {
      const e = document.querySelector(s)
      if (!e) { r[k] = null; continue }
      const bb = e.getBoundingClientRect(), cs = getComputedStyle(e)
      const st = {}; for (const p of P) st[p] = cs[p]
      r[k] = { box: { x: +bb.x.toFixed(2), y: +bb.y.toFixed(2), w: +bb.width.toFixed(2), h: +bb.height.toFixed(2) },
               testo: (e.textContent || '').trim().slice(0, 90), st }
    }
    return r
  }, { SEL, P })
  await pg.screenshot({ path: `scratchpad/extra/scatti/cookie-${w}.png`, clip: { x: 0, y: 0, width: w, height: Math.min(500, 900) } })
  await ctx.close()
}
await b.close()
pulisciRiproduzione()
writeFileSync('scratchpad/extra/scatti/cookie-misure.json', JSON.stringify(out, null, 2))
for (const w of LARGHEZZE) { console.log(`\n--- ${w} ---`); for (const k of Object.keys(SEL)) { const n = out[w][k]; console.log(k.padEnd(12), n ? JSON.stringify(n.box) : 'ASSENTE') } }
