import { chromium } from 'playwright-core'
const PAGES = process.argv.slice(3).length ? process.argv.slice(3) : ['cerca', 'cerca-mappa', 'cerca-mappa-risultati', 'cerca-risultati', 'cerca-risultati-luoghi', 'cerca-spedizioni']
const W = Number(process.argv[2] || 1200)
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--no-sandbox'] })
const ctx = await b.newContext({ viewport: { width: W, height: 1000 }, deviceScaleFactor: 1 })
const pg = await ctx.newPage()
for (const p of PAGES) {
  const r = await pg.goto(`http://localhost:8077/__c_${p}.html`, { waitUntil: 'networkidle' })
  if (!r.ok()) throw new Error(p + ' http ' + r.status())
  await pg.waitForTimeout(600)
  await pg.evaluate(() => { window.scrollTo(0, 0); document.querySelectorAll('*').forEach(e => { e.scrollLeft = 0; e.scrollTop = 0 }) })
  await pg.screenshot({ path: `scratchpad/kit-${p}-${W}.png`, fullPage: true })
  console.log('ok', p)
}
await b.close()
