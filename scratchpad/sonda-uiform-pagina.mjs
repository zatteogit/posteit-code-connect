// Lo scatto a PAGINA INTERA di `ui-elements-form`, a scala 1, per il cancello
// visivo: e' il lato kit da affiancare al render del frame Figma alla stessa
// larghezza. ⚠ Non usa `scatta_pagine.mjs` di proposito — quello riscrive
// `kit-altezze.tsv`, che e' base derivata del ciclo.
//   node scratchpad/sonda-uiform-pagina.mjs 768 1024 1334
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { mkdirSync, rmSync } from 'node:fs'
import { preparaPagina, attendiImmagini } from './../tools/gate/eager.mjs'
import { trovaChromium } from './../tools/gate/chromium.mjs'
const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const DIR = join(ROOT, 'scratchpad', 'uiform-gate')
const BANDE = { 414: 'xs', 768: 'sm', 1024: 'md', 1334: 'lg' }
const LARG = process.argv.slice(2).map(Number)
const PORTA = 8293, slug = '__uiform_pagina.html'
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), '/pages/ui-elements-form.shtml', slug], { cwd: ROOT })
const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
mkdirSync(DIR, { recursive: true })
try {
  for (const W of LARG) {
    const pg = await b.newPage({ viewport: { width: W, height: 1000 } })
    await preparaPagina(pg)
    await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 90000 })
    await attendiImmagini(pg)
    // niente animazioni: uno scatto non riproducibile non e' una misura
    await pg.addStyleTag({ content: '*,*::before,*::after{animation:none !important;transition:none !important}' })
    const h = await pg.evaluate(() => { let f = 0
      for (const c of document.body.children) { const r = c.getBoundingClientRect(); if (r.bottom > f) f = r.bottom }
      return Math.round(f) })
    await pg.screenshot({ path: join(DIR, `kit-${BANDE[W]}.png`), fullPage: true })
    await pg.close()
    console.log(BANDE[W], W, 'fondo', h)
  }
} finally { await b.close(); srv.kill(); try { rmSync(join(KIT, slug)) } catch {} }
