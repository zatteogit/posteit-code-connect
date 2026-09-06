import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { rmSync } from 'node:fs'
import { preparaPagina, attendiImmagini } from '../tools/gate/eager.mjs'
import { trovaChromium } from '../tools/gate/chromium.mjs'
const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8231
const slug = '__sonda_medium.html'
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), '/pages/ui-elements-form.shtml', slug], { cwd: ROOT })
const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
try {
  for (const W of [768, 1024, 1334]) {
    const pg = await b.newPage({ viewport: { width: W, height: 1000 } })
    await preparaPagina(pg)
    await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 60000 })
    await attendiImmagini(pg)
    const r = await pg.evaluate(() => {
      const out = []
      document.querySelectorAll('.box-messages-medium').forEach((bx, i) => {
        const p = bx.querySelector("p"); const st = bx.querySelector("p strong")
        const btn = bx.querySelector('button.btn')
        const cs = getComputedStyle(p)
        const cols = [...bx.querySelectorAll('.box-body > .row > div')].map(c =>
          c.className + ' ' + Math.round(c.getBoundingClientRect().width*100)/100 + '×' + Math.round(c.getBoundingClientRect().height*100)/100)
        out.push({ i, box: Math.round(bx.getBoundingClientRect().height*100)/100,
          p: Math.round(p.getBoundingClientRect().width*100)/100 + '×' + Math.round(p.getBoundingClientRect().height*100)/100,
          pMar: cs.marginBottom, fs: cs.fontSize, lh: cs.lineHeight, ff: cs.fontFamily.slice(0,20), strongW: st ? getComputedStyle(st).fontWeight : null, strongF: st ? getComputedStyle(st).fontFamily.slice(0,14) : null, pW: cs.fontWeight,
          btn: btn ? Math.round(btn.getBoundingClientRect().width*100)/100 + '×' + Math.round(btn.getBoundingClientRect().height*100)/100 + ' mt=' + getComputedStyle(btn).marginTop : null,
          cols })
      })
      return out
    })
    console.log('=== ' + W); console.log(JSON.stringify(r, null, 1))
    await pg.close()
  }
} finally { await b.close(); srv.kill(); try { rmSync(join(KIT, slug)) } catch {} }
