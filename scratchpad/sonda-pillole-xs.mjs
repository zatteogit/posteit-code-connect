// Albero dei primi livelli del .main-pills-wrap delle pillole indicate, a una larghezza.
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { rmSync } from 'node:fs'
import { preparaPagina, attendiImmagini } from '../tools/gate/eager.mjs'
import { trovaChromium } from '../tools/gate/chromium.mjs'
const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8233, slug = '__sonda_pillole.html'
const W = Number(process.argv[2] || 414)
const IDX = (process.argv[3] || '1').split(',').map(Number)
const PROF = Number(process.argv[4] || 3)
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), '/pages/ui-elements-form.shtml', slug], { cwd: ROOT })
const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
try {
  const pg = await b.newPage({ viewport: { width: W, height: 1000 } })
  await preparaPagina(pg)
  await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 60000 })
  await attendiImmagini(pg)
  const r = await pg.evaluate(([idx, prof]) => {
    const pills = [...document.querySelectorAll('main .main-pills')]
    const T = (e, d) => { const b = e.getBoundingClientRect(), s = getComputedStyle(e)
      const o = { e: e.tagName + (e.className && typeof e.className === 'string' ? '.' + e.className.trim().split(/\s+/).join('.') : ''),
        h: Math.round(b.height*10000)/10000, y: Math.round(b.y*100)/100,
        m: [s.marginTop, s.marginBottom].join('/'), p: [s.paddingTop, s.paddingBottom].join('/'),
        f: s.fontSize + '/' + s.lineHeight }
      if (!e.children.length) o.t = (e.textContent||'').trim().slice(0,30)
      if (d < prof && e.children.length) o.c = [...e.children].map(x => T(x, d+1))
      return o }
    return idx.map(i => { const p = pills[i]; if (!p) return {i, MANCA:1}
      const wrap = p.querySelector('.main-pills-wrap') || p
      return { i, pillH: Math.round(p.getBoundingClientRect().height*10000)/10000, albero: T(wrap, 0) } })
  }, [IDX, PROF])
  console.log(JSON.stringify(r, null, 1))
} finally { await b.close(); srv.kill(); try { rmSync(join(KIT, slug)) } catch {} }
