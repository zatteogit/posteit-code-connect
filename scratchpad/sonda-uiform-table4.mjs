// La pillola «GenericForm - Table» scomposta nei suoi blocchi diretti, alle quattro
// bande: serve a dire DOVE stanno gli 1,00 (2,51 a xs) che Figma perde, non a
// confermare il totale — che e' la somma di tutti i difetti e non ne nomina nessuno.
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { rmSync, writeFileSync } from 'node:fs'
import { preparaPagina, attendiImmagini } from './../tools/gate/eager.mjs'
import { trovaChromium } from './../tools/gate/chromium.mjs'
const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8282, slug = '__uiform_table2.html'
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
      const wrap = pill.querySelector('.main-pills-wrap')
      const r0 = wrap.getBoundingClientRect()
      const desc = (e, d) => {
        const r = e.getBoundingClientRect(); const c = getComputedStyle(e)
        const o = { tag: e.tagName, cls: e.className.slice(0, 60), y: n(r.y - r0.y), h: n(r.height),
          mar: [c.marginTop, c.marginBottom].map(parseFloat) }
        if (d > 0 && e.children.length) o.figli = [...e.children].map(k => desc(k, d - 1))
        return o
      }
      const riga = pill.querySelector('fieldset > .row')
      return { pill: n(pill.getBoundingClientRect().height), wrap: n(r0.height),
               riga: n(riga.getBoundingClientRect().height),
               celle: [...riga.children].map(c => desc(c, 4)) }
    })
    await pg.close()
  }
} finally { await b.close(); srv.kill(); try { rmSync(join(KIT, slug)) } catch {} }
writeFileSync(join(ROOT, 'scratchpad', 'uiform-table4.json'), JSON.stringify(out, null, 1))
for (const w of [414, 768, 1024, 1334])
  console.log(w, 'riga', out[w].riga, '·', out[w].celle.map(b => (b.cls.split(' ')[0]||b.tag) + '=' + b.h + '[mt' + b.mar[0] + ',mb' + b.mar[1] + ']').join(' '))
