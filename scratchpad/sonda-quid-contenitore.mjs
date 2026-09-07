// SONDA — il .btn-container che contiene «Quid nostrur» su ui-elements-form (08/09).
// Serve a prevedere se restringere il link di 8px cambia il punto di wrap.
import { join } from 'node:path'
import { rmSync } from 'node:fs'
import { execFileSync, spawn } from 'node:child_process'
import { preparaPagina, attendiImmagini } from '../tools/gate/eager.mjs'
import { trovaChromium } from '../tools/gate/chromium.mjs'
const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8399
const RACCOGLI = () => {
  const r2 = n => Math.round(n * 100) / 100
  const a = [...document.querySelectorAll('a.btn.btn-link')].find(x => /Quid nostrur/.test(x.textContent))
  if (!a) return { errore: 'non reso' }
  const cont = a.closest('.btn-container') || a.parentElement
  const rc = cont.getBoundingClientRect()
  const figli = [...cont.children].map(c => {
    const r = c.getBoundingClientRect()
    return { tag: c.tagName, cls: (c.className||'').slice(0,42), x: r2(r.x), w: r2(r.width), y: r2(r.y), h: r2(r.height) }
  })
  const righe = [...new Set(figli.map(f => f.y))].length
  return { cont: { cls: (cont.className||'').slice(0,50), x: r2(rc.x), w: r2(rc.width), h: r2(rc.height) }, righe, figli }
}
const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 900))
const br = await chromium.launch({ executablePath: trovaChromium() })
const slug = '__quidcont.html'
const fuori = {}
try {
  execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), '/pages/ui-elements-form.shtml', slug], { cwd: ROOT, stdio: ['ignore','ignore','ignore'] })
  for (const w of [414, 768, 1024, 1334]) {
    const ctx = await br.newContext({ viewport: { width: w, height: 1000 } })
    const pg = await ctx.newPage(); await preparaPagina(pg)
    await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 60000 })
    await attendiImmagini(pg)
    fuori[w] = await pg.evaluate(RACCOGLI)
    await ctx.close()
  }
} finally { await br.close(); srv.kill(); try { rmSync(join(KIT, slug)) } catch {} }
console.log(JSON.stringify(fuori, null, 1))
