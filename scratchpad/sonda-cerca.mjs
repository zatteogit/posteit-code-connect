// Sonda: struttura di <main> delle 6 pagine del gruppo «Cerca» a 1200.
// Emette, per ogni .content diretto di <main>: classi, box, margin/padding,
// e per ogni .content-wrap: classi, background, padding-y, larghezza container.
import { chromium } from 'playwright-core'
import { writeFileSync } from 'node:fs'

const PAGES = ['cerca', 'cerca-mappa', 'cerca-mappa-risultati', 'cerca-risultati', 'cerca-risultati-luoghi', 'cerca-spedizioni']
const W = Number(process.argv[2] || 1200)

const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--no-sandbox'] })
const ctx = await b.newContext({ viewport: { width: W, height: 1000 }, deviceScaleFactor: 1 })
const pg = await ctx.newPage()
const out = {}
let fails = 0
for (const p of PAGES) {
  const r = await pg.goto(`http://localhost:8077/__c_${p}.html`, { waitUntil: 'networkidle' })
  if (!r.ok()) { fails++; out[p] = { error: 'http ' + r.status() }; continue }
  await pg.waitForTimeout(500)
  await pg.evaluate(() => { window.scrollTo(0, 0); document.querySelectorAll('*').forEach(e => { e.scrollLeft = 0; e.scrollTop = 0 }) })
  out[p] = await pg.evaluate(() => {
    const g = e => getComputedStyle(e)
    const box = e => { const r = e.getBoundingClientRect(); return [Math.round(r.x * 100) / 100, Math.round((r.y + scrollY) * 100) / 100, Math.round(r.width * 100) / 100, Math.round(r.height * 100) / 100] }
    const main = document.querySelector('main')
    const blocks = [...main.children].map(c => {
      const s = g(c)
      const wraps = [...c.querySelectorAll(':scope > .content-wrap')].map(w => {
        const ws = g(w)
        const cont = w.querySelector(':scope > .container, :scope > .container-fluid')
        return {
          cls: w.className, bg: ws.backgroundColor, bgImg: ws.backgroundImage === 'none' ? null : ws.backgroundImage,
          pad: [ws.paddingTop, ws.paddingRight, ws.paddingBottom, ws.paddingLeft].join(' '),
          box: box(w),
          container: cont ? { cls: cont.className, box: box(cont), pad: [g(cont).paddingTop, g(cont).paddingRight, g(cont).paddingBottom, g(cont).paddingLeft].join(' ') } : null
        }
      })
      return {
        tag: c.tagName, cls: c.className, id: c.id, box: box(c), bg: s.backgroundColor,
        mar: [s.marginTop, s.marginRight, s.marginBottom, s.marginLeft].join(' '),
        pad: [s.paddingTop, s.paddingRight, s.paddingBottom, s.paddingLeft].join(' '),
        wraps
      }
    })
    return { mainBox: box(main), bodyH: Math.round(document.body.scrollHeight), blocks }
  })
}
await b.close()
writeFileSync(`scratchpad/cerca-struttura-${W}.json`, JSON.stringify(out, null, 1))
console.log('ok, fallimenti =', fails)
