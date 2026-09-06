// Il modello di bordo/fondo dei tre `.box-rack` di fs7, che NON si legge dalla
// cascata: il bordo visibile lo disegna `.box-wrap::before` e la specificita' fra
// «recommended» e «checked» e' una gara che va vinta sul reso, non contata a mano.
// Misura anche la label, il `.tag` e i sei asset di pagamento (naturale e reso).
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { rmSync, writeFileSync } from 'node:fs'
import { preparaPagina, attendiImmagini } from '../tools/gate/eager.mjs'
import { trovaChromium } from '../tools/gate/chromium.mjs'

const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8283
const slug = '__fs7_box.html'
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), '/pages/ui-elements-form.shtml', slug], { cwd: ROOT })
const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
const out = {}
try {
  for (const W of [414, 1334]) {
    const pg = await b.newPage({ viewport: { width: W, height: 1000 } })
    await preparaPagina(pg)
    await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 60000 })
    await attendiImmagini(pg)
    out[W] = await pg.evaluate(() => {
      const n = x => Math.round(x * 10000) / 10000
      let pill = null
      document.querySelectorAll('.main-pills').forEach(x => {
        const h2 = x.querySelector('h2.area-heading')
        if (h2 && h2.textContent.trim() === 'GenericForm') pill = x
      })
      const form = pill.querySelector('form')
      const fs = [...form.children].filter(c => c.tagName === 'FIELDSET')[7]
      const boxes = [...fs.querySelectorAll('.box-rack')]
      const cs = (e, p) => { const c = getComputedStyle(e, p || null); return {
        bor: c.border, borCol: c.borderColor, borW: c.borderWidth, rad: c.borderRadius,
        bg: c.backgroundColor, col: c.color, fs: c.fontSize, lh: c.lineHeight, fw: c.fontWeight,
        pad: [c.paddingTop, c.paddingRight, c.paddingBottom, c.paddingLeft].map(parseFloat),
        mar: [c.marginTop, c.marginRight, c.marginBottom, c.marginLeft].map(parseFloat),
        pos: c.position, top: c.top, left: c.left, w: c.width, h: c.height, disp: c.display,
        content: c.content, transform: c.transform, z: c.zIndex, boxSizing: c.boxSizing } }
      return boxes.map((box, i) => {
        const wrap = box.querySelector('.box-wrap')
        const lab = box.querySelector('label.control-label')
        const tag = box.querySelector('span.tag')
        const inp = box.querySelector('input')
        const imgs = [...box.querySelectorAll('img')]
        const rb = box.getBoundingClientRect(), rl = lab.getBoundingClientRect()
        return { i, cls: box.className,
          box: { ...cs(box), rw: n(rb.width), rh: n(rb.height) },
          wrapBefore: cs(wrap, '::before'),
          label: { ...cs(lab), rw: n(rl.width), rh: n(rl.height), txt: lab.textContent.trim().slice(0,60) },
          labBefore: cs(lab, '::before'), labAfter: cs(lab, '::after'),
          checked: inp.checked,
          tag: tag ? { ...cs(tag), rw: n(tag.getBoundingClientRect().width), rh: n(tag.getBoundingClientRect().height) } : null,
          imgs: imgs.map(m => ({ src: m.getAttribute('src'), nat: [m.naturalWidth, m.naturalHeight],
            res: [n(m.getBoundingClientRect().width), n(m.getBoundingClientRect().height)] })) }
      })
    })
    await pg.close()
  }
} finally { await b.close(); srv.kill(); try { rmSync(join(KIT, slug)) } catch {} }
writeFileSync(join(ROOT, 'scratchpad', 'uiform-fs7-box.json'), JSON.stringify(out, null, 1))
console.log('ok scratchpad/uiform-fs7-box.json')
