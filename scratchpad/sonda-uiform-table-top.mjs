// La testa della pillola [GenericForm - Table] di `ui-elements-form`: h2, fieldset,
// legend e la riga delle undici col-sm-12. Serve a comporre la pillola dai numeri
// misurati invece che derivandoli dai margini che collassano.
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { rmSync, writeFileSync } from 'node:fs'
import { preparaPagina, attendiImmagini } from '../tools/gate/eager.mjs'
import { trovaChromium } from '../tools/gate/chromium.mjs'
const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8263
const slug = '__uiform_tabtop.html'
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
      const B = e => { const r = e.getBoundingClientRect(); return [n(r.x), n(r.y), n(r.width), n(r.height)] }
      const M = e => { const c = getComputedStyle(e); return [c.marginTop, c.marginRight, c.marginBottom, c.marginLeft].map(parseFloat) }
      const P = e => { const c = getComputedStyle(e); return [c.paddingTop, c.paddingRight, c.paddingBottom, c.paddingLeft].map(parseFloat) }
      let pill = null
      document.querySelectorAll('.main-pills').forEach(x => {
        const h2 = x.querySelector('h2.area-heading')
        if (h2 && /GenericForm - Table/.test(h2.textContent)) pill = x
      })
      const wrap = pill.querySelector('.main-pills-wrap')
      const h2 = pill.querySelector('h2.area-heading')
      const fs = pill.querySelector('fieldset')
      const lg = fs.querySelector('legend')
      const righe = [...wrap.children].map(e => ({ tag: e.tagName, cls: e.className, box: B(e), mar: M(e), pad: P(e) }))
      const rigaFs = [...fs.children].map(e => ({ tag: e.tagName, cls: e.className, box: B(e), mar: M(e), pad: P(e) }))
      // primo box-editable-area e il suo h3
      const bea = pill.querySelector('.box-editable-area')
      return {
        pill: { box: B(pill), pad: P(pill), bw: getComputedStyle(pill).borderTopWidth },
        wrap: { box: B(wrap), pad: P(wrap) },
        h2: { box: B(h2), mar: M(h2), fs: getComputedStyle(h2).fontSize, lh: getComputedStyle(h2).lineHeight },
        rigaH2: righe[0],
        fieldset: { box: B(fs), mar: M(fs), pad: P(fs) },
        legend: { box: B(lg), mar: M(lg), cls: lg.className },
        wrapFigli: righe,
        fieldsetFigli: rigaFs,
        boxEditable: bea ? { box: B(bea), mar: M(bea), pad: P(bea) } : null,
      }
    })
    await pg.close()
  }
} finally { await b.close(); srv.kill(); try { rmSync(join(KIT, slug)) } catch {} }
writeFileSync(join(ROOT, 'scratchpad', 'uiform-table-top.json'), JSON.stringify(out, null, 1))
for (const W of Object.keys(out)) {
  const o = out[W]
  console.log('===', W)
  console.log('  pill', o.pill.box, 'pad', o.pill.pad, 'bw', o.pill.bw)
  console.log('  wrap', o.wrap.box, 'pad', o.wrap.pad)
  console.log('  h2  ', o.h2.box, 'mar', o.h2.mar, o.h2.fs + '/' + o.h2.lh)
  o.wrapFigli.forEach((e, i) => console.log('   wrapFiglio', i, e.tag, e.cls, e.box, 'mar', e.mar, 'pad', e.pad))
  console.log('  legend', o.legend.box, 'mar', o.legend.mar, o.legend.cls)
  o.fieldsetFigli.forEach((e, i) => console.log('   fsFiglio', i, e.tag, e.cls, e.box, 'mar', e.mar, 'pad', e.pad))
  console.log('  boxEditable', o.boxEditable && o.boxEditable.box, 'mar', o.boxEditable && o.boxEditable.mar)
}
