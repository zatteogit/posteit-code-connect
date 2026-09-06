// Le acceptance marks del primo .box-rack di fs7: il probe generico si ferma a
// profondita' 10 e la «ul» sta piu' sotto.
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { rmSync, writeFileSync } from 'node:fs'
import { preparaPagina, attendiImmagini } from '../tools/gate/eager.mjs'
import { trovaChromium } from '../tools/gate/chromium.mjs'
const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const slug = '__fs7_marks.html'
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), '/pages/ui-elements-form.shtml', slug], { cwd: ROOT })
const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', '8281'], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
const out = {}
try {
  for (const W of [414, 768, 1024, 1334]) {
    const pg = await b.newPage({ viewport: { width: W, height: 1000 } })
    await preparaPagina(pg)
    await pg.goto(`http://localhost:8281/${slug}`, { waitUntil: 'networkidle', timeout: 60000 })
    await attendiImmagini(pg)
    out[W] = await pg.evaluate(() => {
      const n = x => Math.round(x * 10000) / 10000
      const box = document.querySelector('.box-rack.box-recommended')
      const d = box.querySelector('.ms-5.ps-1')
      const ul = d.querySelector('ul')
      const r0 = box.getBoundingClientRect()
      const m = e => { const r = e.getBoundingClientRect(); const c = getComputedStyle(e)
        return { tag: e.tagName, cls: e.className, x: n(r.x - r0.x), y: n(r.y - r0.y), w: n(r.width), h: n(r.height),
          mar: [c.marginTop, c.marginRight, c.marginBottom, c.marginLeft].map(parseFloat),
          pad: [c.paddingTop, c.paddingRight, c.paddingBottom, c.paddingLeft].map(parseFloat), disp: c.display } }
      return { box: m(box), wrap: m(box.querySelector('.box-wrap')), div: m(d), ul: m(ul),
        li: [...ul.children].map(m), img: [...ul.querySelectorAll('img')].map(i => ({ ...m(i), nat: i.naturalWidth + 'x' + i.naturalHeight, src: i.src.split('/').pop() })) }
    })
    await pg.close()
  }
} finally { await b.close(); srv.kill(); try { rmSync(join(KIT, slug)) } catch {} }
writeFileSync(join(ROOT, 'scratchpad', 'uiform-fs7-marks.json'), JSON.stringify(out, null, 1))
console.log('ok')
