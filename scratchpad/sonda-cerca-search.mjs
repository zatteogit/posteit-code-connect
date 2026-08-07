// Misura fine del blocco di intestazione «cerca» (h2.content-heading + .form-searchbar)
// sulle sei pagine del gruppo, a 1200.
import { chromium } from 'playwright-core'
import { writeFileSync } from 'node:fs'
const PAGES = ['cerca', 'cerca-mappa', 'cerca-mappa-risultati', 'cerca-risultati', 'cerca-risultati-luoghi', 'cerca-spedizioni']
const W = Number(process.argv[2] || 1200)
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--no-sandbox'] })
const ctx = await b.newContext({ viewport: { width: W, height: 1000 }, deviceScaleFactor: 1 })
const pg = await ctx.newPage()
const out = {}
for (const p of PAGES) {
  const r = await pg.goto(`http://localhost:8077/__c_${p}.html`, { waitUntil: 'networkidle' })
  if (!r.ok()) throw new Error(p + ' ' + r.status())
  await pg.waitForTimeout(400)
  await pg.evaluate(() => { window.scrollTo(0, 0); document.querySelectorAll('*').forEach(e => { e.scrollLeft = 0; e.scrollTop = 0 }) })
  out[p] = await pg.evaluate(() => {
    const box = e => { if (!e) return null; const r = e.getBoundingClientRect(); return [r.x, r.y + scrollY, r.width, r.height].map(v => Math.round(v * 100) / 100) }
    const gs = (e, ...ps) => { if (!e) return null; const s = getComputedStyle(e); const o = {}; for (const p of ps) o[p] = s[p]; return o }
    const sel = s => document.querySelector(s)
    const h2 = sel('main h2.content-heading')
    const form = sel('main .form-searchbar')
    const inp = sel('main .form-searchbar .form-control')
    const btn = sel('main .form-searchbar .btn')
    const row = h2 ? h2.closest('.row') : null
    const colH2 = h2 ? h2.parentElement : null
    const colForm = form ? form.closest('[class*=col-]') : null
    const colStruct = sel('main .col-structure')
    return {
      h2: { text: h2 && h2.textContent.trim(), box: box(h2), st: gs(h2, 'fontSize', 'lineHeight', 'fontWeight', 'marginTop', 'marginBottom', 'textAlign', 'color') },
      row: { cls: row && row.className, box: box(row), st: gs(row, 'marginTop', 'marginBottom', 'marginLeft', 'marginRight') },
      colH2: { cls: colH2 && colH2.className, box: box(colH2) },
      colForm: { cls: colForm && colForm.className, box: box(colForm), st: gs(colForm, 'paddingLeft', 'paddingRight') },
      colStruct: { cls: colStruct && colStruct.className, box: box(colStruct), st: gs(colStruct, 'paddingLeft', 'paddingRight') },
      form: { box: box(form), st: gs(form, 'marginBottom', 'height') },
      input: { box: box(inp), st: gs(inp, 'height', 'paddingLeft', 'paddingRight', 'fontSize', 'lineHeight', 'borderRadius', 'borderTopWidth', 'borderBottomWidth', 'borderLeftWidth', 'borderColor', 'backgroundColor', 'color') },
      btn: { box: box(btn), st: gs(btn, 'width', 'height', 'borderRadius', 'backgroundColor', 'right', 'top', 'position') }
    }
  })
}
await b.close()
writeFileSync(`scratchpad/cerca-search-${W}.json`, JSON.stringify(out, null, 1))
console.log(JSON.stringify(out, null, 1))
