// Misura il bottone flottante "Guarda il TG Poste" (produzione poste.it, modulo test-tgposte)
// su una riproduzione locale con core.min.css + custom.min.css veri.
import { chromium } from 'playwright-core'
import { trovaChromium } from '../tools/gate/chromium.mjs'
import { preparaRiproduzione, pulisciRiproduzione } from './extra/riproduzione.mjs'
import { writeFileSync } from 'node:fs'

preparaRiproduzione()
const URL = 'http://127.0.0.1:8899/__extra/tgposte.html'
const LARGHEZZE = [414, 768, 1024, 1334]
const PROPS = ['display','position','left','right','top','bottom','zIndex','width','height','maxWidth',
  'paddingTop','paddingRight','paddingBottom','paddingLeft','marginTop','marginRight','marginBottom','marginLeft',
  'backgroundColor','color','borderRadius','borderTopWidth','borderTopColor','borderStyle','boxShadow',
  'fontFamily','fontSize','fontWeight','lineHeight','letterSpacing','textAlign','whiteSpace',
  'alignItems','justifyContent','gap','verticalAlign','overflow','opacity','textDecorationLine']

const SEL = {
  root: '#floatingBtn',
  btn: '#floatingBtn a',
  logo: '#floatingBtn > a > img',
  riga: '#floatingBtn .d-flex',
  spanPlay: '#floatingBtn .d-flex span:nth-child(1)',
  play: '#floatingBtn .d-flex span:nth-child(1) img',
  spanTesto: '#floatingBtn .d-flex span:nth-child(2)',
}

const b = await chromium.launch({ executablePath: trovaChromium() })
const out = {}
for (const w of LARGHEZZE) {
  const ctx = await b.newContext({ viewport: { width: w, height: 900 }, deviceScaleFactor: 2 })
  const pg = await ctx.newPage()
  await pg.goto(URL, { waitUntil: 'networkidle' })
  await pg.waitForTimeout(200)
  out[w] = await pg.evaluate((SEL) => {
    const P = ['display','position','left','right','top','bottom','zIndex','width','height','maxWidth',
      'paddingTop','paddingRight','paddingBottom','paddingLeft','marginTop','marginRight','marginBottom','marginLeft',
      'backgroundColor','color','borderRadius','borderTopWidth','borderTopColor','borderStyle','boxShadow',
      'fontFamily','fontSize','fontWeight','lineHeight','letterSpacing','textAlign','whiteSpace',
      'alignItems','justifyContent','gap','verticalAlign','overflow','opacity','textDecorationLine']
    const r = {}
    for (const [k, s] of Object.entries(SEL)) {
      const e = document.querySelector(s)
      if (!e) { r[k] = null; continue }
      const bb = e.getBoundingClientRect(), cs = getComputedStyle(e)
      const st = {}; for (const p of P) st[p] = cs[p]
      r[k] = { box: { x: +bb.x.toFixed(2), y: +bb.y.toFixed(2), w: +bb.width.toFixed(2), h: +bb.height.toFixed(2) },
               nat: e.tagName === 'IMG' ? { nw: e.naturalWidth, nh: e.naturalHeight } : undefined,
               testo: (e.textContent || '').trim().slice(0, 60), st }
    }
    r.__viewport = { w: innerWidth, h: innerHeight }
    return r
  }, SEL)
  await pg.screenshot({ path: `scratchpad/extra/scatti/tgposte-${w}.png`, clip: { x: 0, y: 700, width: Math.min(w, 400), height: 200 } }).catch(()=>{})
  await ctx.close()
}
await b.close()
pulisciRiproduzione()
writeFileSync('scratchpad/extra/scatti/tgposte-misure.json', JSON.stringify(out, null, 2))
for (const w of LARGHEZZE) {
  const r = out[w]
  console.log(`\n--- ${w} ---`)
  for (const k of Object.keys(SEL)) {
    const n = r[k]; if (!n) { console.log(k, 'ASSENTE'); continue }
    console.log(k.padEnd(10), JSON.stringify(n.box), n.nat ? `nat=${n.nat.nw}x${n.nat.nh}` : '')
  }
}
