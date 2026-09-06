// L'inchiostro dei tre dischi `input-state-*` sul RESO, campionato a dsf 4:
// la scatola dell'`<img>` non e' l'inchiostro (`label .icon img` ha
// `padding-bottom: 4` e `width: 1.25rem`), quindi la misura che serve al
// componente Figma e' quella dei pixel, non quella del box.
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { rmSync } from 'node:fs'
import { preparaPagina, attendiImmagini } from '../tools/gate/eager.mjs'
import { trovaChromium } from '../tools/gate/chromium.mjs'
const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8317, slug = '__inputstate.html'
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), '/pages/ui-elements-form.shtml', slug], { cwd: ROOT })
const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
try {
  const pg = await b.newPage({ viewport: { width: 1334, height: 1000 }, deviceScaleFactor: 4 })
  await preparaPagina(pg)
  await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 60000 })
  await attendiImmagini(pg)
  const dati = await pg.evaluate(() => [...document.querySelectorAll('.has-error, .has-warning, .has-success')]
    .map(fg => { const img = fg.querySelector('.icon img'); if (!img) return null
      const r = img.getBoundingClientRect(); const c = getComputedStyle(img)
      return { cl: [...fg.classList].find(x => x.startsWith('has-')), src: img.src.split('/').pop(),
               box: [r.width, r.height].map(v => Math.round(v * 100) / 100),
               nat: [img.naturalWidth, img.naturalHeight],
               pad: c.padding, w: c.width, h: c.height, bs: c.boxSizing } })
    .filter(Boolean))
  console.log(JSON.stringify(dati.slice(0, 3), null, 1))
  for (const sel of ['.has-error', '.has-warning', '.has-success']) {
    const el = await pg.$(`${sel} .icon img`)
    if (el) await el.screenshot({ path: join(ROOT, 'scratchpad', `__is${sel.slice(5)}.png`) })
  }
} finally { await b.close(); srv.kill(); try { rmSync(join(KIT, slug)) } catch {} }
