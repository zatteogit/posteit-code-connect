// Misura i tre stati di `select.form-control` nel fieldset 5 «Campi selezionabili»
// della pillola GenericForm: bordi PER LATO (il `border` shorthand esce vuoto
// quando i quattro lati divergono, ed e' proprio il caso di `.form-control`),
// freccia (background-image), label flottante e wrapper.
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { rmSync } from 'node:fs'
import { preparaPagina, attendiImmagini } from '../tools/gate/eager.mjs'
import { trovaChromium } from '../tools/gate/chromium.mjs'

const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8291
const slug = '__sel5.html'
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
      const fs = [...document.querySelectorAll('fieldset.separator')]
        .find(f => (f.querySelector('legend') || {}).textContent === 'Campi selezionabili')
      const r = []
      for (const fg of fs.querySelectorAll('.form-group')) {
        const sel = fg.querySelector('select'), lab = fg.querySelector('label'), wr = fg.querySelector('.select-wrapper')
        const cs = getComputedStyle(sel), cl = getComputedStyle(lab), cw = getComputedStyle(wr), cg = getComputedStyle(fg)
        const bb = sel.getBoundingClientRect(), lb = lab.getBoundingClientRect(), wb = wr.getBoundingClientRect()
        r.push({
          cls: fg.className,
          fg: { h: n(fg.getBoundingClientRect().height), pad: [cg.paddingTop, cg.paddingRight, cg.paddingBottom, cg.paddingLeft].join(' '),
                mar: [cg.marginTop, cg.marginRight, cg.marginBottom, cg.marginLeft].join(' ') },
          sel: { w: n(bb.width), h: n(bb.height), x: n(bb.x - wb.x), y: n(bb.y - wb.y),
                 bw: [cs.borderTopWidth, cs.borderRightWidth, cs.borderBottomWidth, cs.borderLeftWidth].join(' '),
                 bc: [cs.borderTopColor, cs.borderRightColor, cs.borderBottomColor, cs.borderLeftColor].join(' | '),
                 bg: cs.backgroundColor, img: cs.backgroundImage.slice(0, 200),
                 bpos: cs.backgroundPosition, bsize: cs.backgroundSize, brep: cs.backgroundRepeat,
                 pad: [cs.paddingTop, cs.paddingRight, cs.paddingBottom, cs.paddingLeft].join(' '),
                 fs: cs.fontSize, lh: cs.lineHeight, fw: cs.fontWeight, col: cs.color, rad: cs.borderRadius,
                 opa: cs.opacity, txt: sel.options[sel.selectedIndex] ? sel.options[sel.selectedIndex].text : '' },
          lab: { w: n(lb.width), h: n(lb.height), x: n(lb.x - wb.x), y: n(lb.y - wb.y),
                 fs: cl.fontSize, lh: cl.lineHeight, fw: cl.fontWeight, col: cl.color,
                 pos: cl.position, top: cl.top, tr: cl.transform, mar: [cl.marginTop, cl.marginRight, cl.marginBottom, cl.marginLeft].join(' '),
                 txt: lab.textContent },
          wrap: { w: n(wb.width), h: n(wb.height), pos: cw.position, disp: cw.display }
        })
      }
      return r
    })
    await pg.close()
  }
} finally {
  await b.close(); srv.kill(); rmSync(join(KIT, slug), { force: true })
}
console.log(JSON.stringify(out, null, 1))
