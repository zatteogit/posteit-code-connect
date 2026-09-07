// SONDA — tutti i .btn-primary di ui-elements-form, col contesto della pillola.
import { join } from 'node:path'
import { rmSync } from 'node:fs'
import { execFileSync, spawn } from 'node:child_process'
import { preparaPagina, attendiImmagini } from '../tools/gate/eager.mjs'
import { trovaChromium } from '../tools/gate/chromium.mjs'
const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8253

const RACCOGLI = () => {
  const r2 = n => Math.round(n * 100) / 100
  return [...document.querySelectorAll('a.btn-primary, button.btn-primary')].map(b => {
    const pil = b.closest('.main-pills')
    const h2 = pil ? pil.querySelector('h2, .h2') : null
    const r = b.getBoundingClientRect()
    return {
      pillola: h2 ? h2.textContent.replace(/\s+/g,' ').trim().slice(0,34) : '?',
      cls: String(b.className),
      testo: b.textContent.replace(/\s+/g,' ').trim().slice(0,30),
      icone: b.querySelectorAll('.icon, svg, img').length,
      box: [r2(r.width), r2(r.height)],
    }
  })
}

const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 900))
const br = await chromium.launch({ executablePath: trovaChromium() })
const slug = '__btnprim_uiform.html'
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), '/pages/ui-elements-form.shtml', slug], { cwd: ROOT })
try {
  const ctx = await br.newContext({ viewport: { width: 1334, height: 1000 } })
  const pg = await ctx.newPage()
  await preparaPagina(pg)
  await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 60000 })
  await attendiImmagini(pg)
  console.log(JSON.stringify(await pg.evaluate(RACCOGLI), null, 1))
  await ctx.close()
} finally { await br.close(); srv.kill(); try { rmSync(join(KIT, slug)) } catch {} }
