// SONDA — .label-like fuori da un form vero: che corpo rende, e dove sta.
import { join } from 'node:path'
import { rmSync } from 'node:fs'
import { execFileSync, spawn } from 'node:child_process'
import { preparaPagina, attendiImmagini } from '../tools/gate/eager.mjs'
import { trovaChromium } from '../tools/gate/chromium.mjs'
const ROOT = '/home/user/posteit-code-connect/', KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8277
const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 900))
const br = await chromium.launch({ executablePath: trovaChromium() })
const PAGINE = [
  ['/pages/posteit-area/cerca/cerca-risultati-luoghi.shtml', '__lbl1.html'],
  ['/pages/posteit-area/private/myposte/bpol/conti.shtml', '__lbl2.html'],
  ['/pages/posteit-area/private/myposte/bpol/carte.shtml', '__lbl3.html'],
  ['/pages/posteit-area/iniziative/posteid/posteid.shtml', '__lbl4.html'],
  ['/pages/posteit-area/private/myposte/index.shtml', '__lbl5.html'],
  ['/pages/posteit-area/private/myposte/profilo.shtml', '__lbl6.html'],
  ['/pages/ui-elements-form.shtml', '__lbl7.html'],
]
for (const [src, sl] of PAGINE)
  execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), src, sl], { cwd: ROOT })
const fuori = {}
try {
  for (const [src, slug] of PAGINE) for (const w of [414, 1334]) {
    const ctx = await br.newContext({ viewport: { width: w, height: 1000 } })
    const pg = await ctx.newPage(); await preparaPagina(pg)
    await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 60000 })
    await attendiImmagini(pg)
    fuori[slug + ' @' + w] = await pg.evaluate(() => {
      const r2 = n => Math.round(n * 100) / 100
      return [...document.querySelectorAll('.label-like')].map(e => {
        const s = getComputedStyle(e)
        const fg = e.closest('.form-group')
        return { cls: e.className, tag: e.tagName, testo: e.textContent.replace(/\s+/g,' ').trim().slice(0,26),
          fs: s.fontSize, lh: s.lineHeight, w: s.fontWeight, mb: s.marginBottom, col: s.color,
          inForm: !!fg, fgCls: fg ? fg.className : null, h: r2(e.getBoundingClientRect().height) }
      })
    })
    await ctx.close()
  }
} finally { await br.close(); srv.kill(); for (const [, sl] of PAGINE) try { rmSync(join(KIT, sl)) } catch {} }
console.log(JSON.stringify(fuori, null, 1))
