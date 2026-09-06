// Per ognuna delle dieci tabelle della pillola `Table`, a sm: righe, celle e
// bordi effettivi. Serve a confrontare la firma di bordo del kit con quella di
// Figma tabella per tabella — «mancano dei bordi» si nomina cosi', non a occhio.
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { rmSync, writeFileSync } from 'node:fs'
import { preparaPagina, attendiImmagini } from '../tools/gate/eager.mjs'
import { trovaChromium } from '../tools/gate/chromium.mjs'
const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8295, slug = '__uiform_cel.html'
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), '/pages/ui-elements-form.shtml', slug], { cwd: ROOT })
const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
let out = null
try {
  const pg = await b.newPage({ viewport: { width: 768, height: 1000 } })
  await preparaPagina(pg)
  await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 60000 })
  await attendiImmagini(pg); await pg.waitForTimeout(600)
  out = await pg.evaluate(() => {
    const n = x => Math.round(x * 100) / 100
    const bw = e => { const s = getComputedStyle(e)
      return ['Top','Right','Bottom','Left'].map(l => parseFloat(s['border'+l+'Width'])).join('/') }
    const pill = [...document.querySelector('#main').children].filter(c => c.classList.contains('main-pills'))[2]
    return [...pill.querySelectorAll('.table-responsive')].map((w, i) => {
      const t = w.querySelector('table')
      const fig = w.closest('figure')
      const cap = t.querySelector('caption')
      return { i, wrapH: n(w.getBoundingClientRect().height),
        figCls: fig ? fig.className : null, tblCls: t.className, tblB: bw(t),
        capH: cap ? n(cap.getBoundingClientRect().height) : null,
        tbody: [...t.querySelectorAll('tbody,thead')].map(tb => tb.tagName.toLowerCase()),
        righe: [...t.rows].map(r => ({ h: n(r.getBoundingClientRect().height),
          celle: [...r.cells].map(c => bw(c) + (c.rowSpan>1?'r'+c.rowSpan:'') + (c.colSpan>1?'c'+c.colSpan:'')).join(' ') })) }
    })
  })
  await pg.close()
} finally { await b.close(); srv.kill(); try { rmSync(join(KIT, slug)) } catch {} }
writeFileSync(join(ROOT, 'scratchpad', 'uiform-tab-celle.json'), JSON.stringify(out, null, 1))
for (const t of out) {
  console.log(`[${t.i}] wrap ${t.wrapH} · ${t.tblCls} tblB=${t.tblB} · cap ${t.capH} · ${t.tbody.join('+')} · fig=${t.figCls||'—'}`)
  for (const r of t.righe) console.log(`     h=${String(r.h).padStart(6)}  ${r.celle}`)
}
