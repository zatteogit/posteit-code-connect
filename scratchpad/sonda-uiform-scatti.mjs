// Il lato KIT del cancello visivo di `ui-elements-form`: uno scatto a scala 1
// PER PILLOLA, una banda per file. La pagina e' alta 40k px, quindi uno scatto a
// pagina intera non e' confrontabile — e un ritaglio per coordinate su un
// documento cosi' lungo sbaglia di un pixel senza fallire: si scatta
// l'ELEMENTO.
//   node scratchpad/sonda-uiform-scatti.mjs        → scratchpad/uiform-scatti/kit-<banda>-<i>.png
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { preparaPagina, attendiImmagini } from './../tools/gate/eager.mjs'
import { trovaChromium } from './../tools/gate/chromium.mjs'
const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const DIR = join(ROOT, 'scratchpad', 'uiform-scatti')
const PORTA = 8291, slug = '__uiform_scatti.html'
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), '/pages/ui-elements-form.shtml', slug], { cwd: ROOT })
const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
mkdirSync(DIR, { recursive: true })
const bande = { 414: 'xs', 768: 'sm', 1024: 'md', 1334: 'lg' }
const meta = {}
try {
  for (const W of [414, 768, 1024, 1334]) {
    const pg = await b.newPage({ viewport: { width: W, height: 1000 } })
    await preparaPagina(pg)
    await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 60000 })
    await attendiImmagini(pg)
    const n = await pg.evaluate(() => {
      const p = [...document.querySelector('#main').children].filter(c => c.classList.contains('main-pills'))
      p.forEach((x, i) => x.setAttribute('data-pill', String(i)))
      return p.map(x => { const r = x.getBoundingClientRect(); return { w: Math.round(r.width * 100) / 100, h: Math.round(r.height * 100) / 100 } })
    })
    meta[bande[W]] = n
    for (let i = 0; i < n.length; i++) {
      const el = await pg.$(`[data-pill="${i}"]`)
      await el.screenshot({ path: join(DIR, `kit-${bande[W]}-${i}.png`) })
    }
    await pg.close()
    console.log(bande[W], n.length, 'pillole', n.map(x => x.h).join(' · '))
  }
} finally { await b.close(); srv.kill(); try { rmSync(join(KIT, slug)) } catch {} }
writeFileSync(join(DIR, 'kit.json'), JSON.stringify(meta, null, 1))
