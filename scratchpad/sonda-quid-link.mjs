import { join } from 'node:path'
import { rmSync } from 'node:fs'
import { execFileSync, spawn } from 'node:child_process'
import { preparaPagina, attendiImmagini } from '../tools/gate/eager.mjs'
import { trovaChromium } from '../tools/gate/chromium.mjs'
const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8255
const R = () => {
  const r2 = n => Math.round(n * 100) / 100
  return [...document.querySelectorAll('a.btn-link')].filter(a => /Quid nostrur/.test(a.textContent)).map(a => {
    const sp = a.querySelector('.icon'); const sv = a.querySelector('svg')
    const cs = getComputedStyle(a), ci = sp ? getComputedStyle(sp) : null
    const ra = a.getBoundingClientRect(), rs = sp ? sp.getBoundingClientRect() : null
    // il nodo di testo prima dello span
    const rng = document.createRange(); rng.setStart(a.firstChild, 0)
    rng.setEnd(a.firstChild, a.firstChild.textContent.length)
    const rt = rng.getBoundingClientRect()
    return { cls: a.className, boxA: [r2(ra.width), r2(ra.height)],
      padA: [cs.paddingTop, cs.paddingRight, cs.paddingBottom, cs.paddingLeft],
      display: cs.display,
      testoBox: [r2(rt.left - ra.left), r2(rt.right - ra.left), r2(rt.width)],
      spanCls: sp ? sp.className : null,
      spanBox: rs ? [r2(rs.left - ra.left), r2(rs.width), r2(rs.height)] : null,
      spanMargin: ci ? [ci.marginTop, ci.marginRight, ci.marginBottom, ci.marginLeft] : null,
      svgBox: sv ? [r2(sv.getBoundingClientRect().left - ra.left), r2(sv.getBoundingClientRect().width)] : null,
      gap: rs ? r2(rs.left - rt.right) : null }
  })
}
const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 900))
const br = await chromium.launch({ executablePath: trovaChromium() })
const slug = '__quid_uiform.html'
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), '/pages/ui-elements-form.shtml', slug], { cwd: ROOT })
try {
  const ctx = await br.newContext({ viewport: { width: 1334, height: 1000 } })
  const pg = await ctx.newPage(); await preparaPagina(pg)
  await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 60000 })
  await attendiImmagini(pg)
  console.log(JSON.stringify(await pg.evaluate(R), null, 1)); await ctx.close()
} finally { await br.close(); srv.kill(); try { rmSync(join(KIT, slug)) } catch {} }
