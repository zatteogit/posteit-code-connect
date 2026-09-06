// Le due celle che restano fuori nella pillola «GenericForm - Table»: l'ULTIMA
// (figure-table-bordered) e la TERZA a xs. Serve a dire se il residuo di 1px e'
// un difetto di modello o l'accumulo di mezzi pixel che Figma non sa portare —
// e la risposta sta nelle altezze delle singole TR, non nel totale.
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { rmSync, writeFileSync } from 'node:fs'
import { preparaPagina, attendiImmagini } from './../tools/gate/eager.mjs'
import { trovaChromium } from './../tools/gate/chromium.mjs'
const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8286, slug = '__uiform_table5.html'
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), '/pages/ui-elements-form.shtml', slug], { cwd: ROOT })
const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
const out = {}
try {
  for (const W of [414, 768, 1024, 1334]) {
    const pg = await b.newPage({ viewport: { width: W, height: 1000 } })
    await preparaPagina(pg)
    await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 60000 })
    await attendiImmagini(pg)
    out[W] = await pg.evaluate(() => {
      const n = x => Math.round(x * 10000) / 10000
      let pill = null
      document.querySelectorAll('#main > .main-pills').forEach(x => {
        const h = x.querySelector('h2.area-heading, h3.area-heading')
        if (h && h.textContent.trim() === 'GenericForm - Table') pill = x
      })
      const celle = [...pill.querySelector('fieldset > .row').children]
      const box = e => { const r = e.getBoundingClientRect(); return { h: n(r.height), y: n(r.y) } }
      const tab = e => {
        const t = e.querySelector('table')
        return { wrap: box(e.querySelector('.table-wrap')), table: box(t),
                 bordoTable: getComputedStyle(t).borderTopWidth,
                 bordoWrap: getComputedStyle(e.querySelector('.table-wrap')).borderTopWidth,
                 tr: [...t.querySelectorAll('tr')].map(x => n(x.getBoundingClientRect().height)),
                 cap: (() => { const c = t.querySelector('caption') || e.querySelector('figcaption')
                   return c ? { cls: c.className.slice(0, 30), ...box(c),
                                mar: [getComputedStyle(c).marginTop, getComputedStyle(c).marginBottom].map(parseFloat) } : null })() }
      }
      return { ultima: { cella: box(celle[10]), ...tab(celle[10]) },
               terza:  { cella: box(celle[2]),  ...tab(celle[2]) } }
    })
    await pg.close()
  }
} finally { await b.close(); srv.kill(); try { rmSync(join(KIT, slug)) } catch {} }
writeFileSync(join(ROOT, 'scratchpad', 'uiform-table5.json'), JSON.stringify(out, null, 1))
for (const w of [414, 768, 1024, 1334]) {
  const u = out[w].ultima, t = out[w].terza
  console.log(w, 'ULTIMA cella', u.cella.h, '| wrap', u.wrap.h, '(bordo', u.bordoWrap + ')', 'table', u.table.h, '(bordo', u.bordoTable + ')',
              'tr', u.tr.join('+'), '=', u.tr.reduce((a, b) => a + b, 0), '| cap', u.cap && u.cap.h)
  console.log(w, 'TERZA  cella', t.cella.h, '| wrap', t.wrap.h, '(bordo', t.bordoWrap + ')', 'table', t.table.h, '(bordo', t.bordoTable + ')',
              'tr', t.tr.join('+'), '=', t.tr.reduce((a, b) => a + b, 0), '| cap', t.cap && t.cap.h)
}
