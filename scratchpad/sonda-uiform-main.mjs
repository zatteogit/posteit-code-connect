// Le dieci pillole di `#main` su ui-elements-form, misurate dal DOM alle quattro
// bande: e' la scomposizione che dice DOVE sta il residuo di pagina, e senza la
// quale un delta di frame e' la somma di tutti i difetti e non ne nomina nessuno.
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { rmSync, writeFileSync } from 'node:fs'
import { preparaPagina, attendiImmagini } from './../tools/gate/eager.mjs'
import { trovaChromium } from './../tools/gate/chromium.mjs'
const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8281, slug = '__uiform_main.html'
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
      const main = document.querySelector('#main')
      const r0 = main.getBoundingClientRect()
      const pills = [...main.children].filter(c => c.classList.contains('main-pills'))
      const doc = document.body
      let fondo = 0
      for (const c of doc.children) { const r = c.getBoundingClientRect(); if (r.bottom > fondo) fondo = r.bottom }
      return {
        doc: n(fondo),
        main: { h: n(r0.height), pad: getComputedStyle(main).padding, figli: main.children.length },
        pillole: pills.map(p => {
          const r = p.getBoundingClientRect(); const c = getComputedStyle(p)
          const h2 = p.querySelector('h2.area-heading, h3.area-heading')
          return { t: h2 ? h2.textContent.trim() : '?', h: n(r.height), y: n(r.y - r0.y),
                   mb: parseFloat(c.marginBottom), mt: parseFloat(c.marginTop) }
        })
      }
    })
    await pg.close()
  }
} finally { await b.close(); srv.kill(); try { rmSync(join(KIT, slug)) } catch {} }
writeFileSync(join(ROOT, 'scratchpad', 'uiform-main.json'), JSON.stringify(out, null, 1))
for (const w of [414, 768, 1024, 1334])
  console.log(w, 'doc', out[w].doc, '· main', out[w].main.h, '·', out[w].pillole.map(p => p.t + '=' + p.h).join(' '))
