import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { rmSync } from 'node:fs'
import { preparaPagina, attendiImmagini } from '/home/user/posteit-code-connect/tools/gate/eager.mjs'
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs'
const ROOT = '/home/user/posteit-code-connect/'
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8319, slug = '__fr.html'
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), '/pages/ui-elements-form.shtml', slug], { cwd: ROOT })
const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
try {
  for (const W of [414, 768, 1024, 1334]) {
    const pg = await b.newPage({ viewport: { width: W, height: 1000 } })
    await preparaPagina(pg)
    await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 60000 })
    await attendiImmagini(pg)
    await pg.waitForTimeout(1200)
    const o = await pg.evaluate(() => {
      const n = x => Math.round(x * 100) / 100
      return [...document.querySelectorAll('.container-range-slider')].map((cs, i) => {
        const fr = cs.querySelector('.form-range'); const rf = fr.getBoundingClientRect()
        const inp = fr.querySelector('input[type=range]')
        const out = fr.querySelector('output'); const ro = out.getBoundingClientRect(); const co = getComputedStyle(out)
        const tr = fr.querySelector('.form-range-track'); const rt = tr.getBoundingClientRect(); const ct = getComputedStyle(tr)
        const lab = cs.querySelector('label'); const rl = lab.getBoundingClientRect()
        const rcs = cs.getBoundingClientRect()
        return { i, cs: n(rcs.width)+'x'+n(rcs.height), cls: fr.className,
          lab: { t: lab.textContent.trim(), box: n(rl.width)+'x'+n(rl.height), dy: n(rl.y-rcs.y), mb: getComputedStyle(lab).marginBottom },
          fr: { box: n(rf.width)+'x'+n(rf.height), dy: n(rf.y-rcs.y), m: co && getComputedStyle(fr).margin },
          val: inp.value, step: inp.step,
          out: { txt: out.textContent, box: n(ro.width)+'x'+n(ro.height),
                 dx: n(ro.x-rf.x), dy: n(ro.y-rf.y), left: co.left, top: co.top, tr: co.transform,
                 fs: co.fontSize, lh: co.lineHeight, fw: co.fontWeight, col: co.color, pad: co.padding, br: co.borderRadius },
          track: { box: n(rt.width)+'x'+n(rt.height), dx: n(rt.x-rf.x), dy: n(rt.y-rf.y), bg: ct.backgroundColor, left: ct.left, w: ct.width },
          inp: { box: n(inp.getBoundingClientRect().width)+'x'+n(inp.getBoundingClientRect().height),
                 dy: n(inp.getBoundingClientRect().y-rf.y) } }
      })
    })
    console.log('=== ' + W); for (const x of o) console.log(JSON.stringify(x))
    await pg.close()
  }
} finally { await b.close(); srv.kill(); try { rmSync(join(KIT, slug)) } catch {} }
