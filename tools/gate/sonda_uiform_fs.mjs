// Un fieldset qualunque della pillola «GenericForm» di ui-elements-form, misurato
// dal DOM alle quattro bande, in profondita' e con le coordinate RELATIVE al
// fieldset — che e' l'unica forma in cui il modello Figma si verifica: la pagina
// e' alta 40k px e le y assolute non dicono niente.
//
//   node tools/gate/sonda_uiform_fs.mjs 3        → scratchpad/uiform-fs3.json
//   node tools/gate/sonda_uiform_fs.mjs 3 --scatti=scratchpad/fs3
//
// Con `--scatti` salva anche lo SCATTO DELL'ELEMENTO a scala 1, una banda per
// file (`<dir>/kit-<W>.png`): e' il lato kit del cancello visivo, e va
// confrontato col render del nodo Figma alla stessa larghezza. Uno scatto a
// pagina intera non serve — la pagina e' alta 40k px e il fieldset ci si perde.
//
// ⚠ Le pagine si servono da `kit_posteit_current`, e la sonda ripulisce il file
// assemblato in un `finally`: un artefatto `__*.html` che sopravvive a una corsa
// fallita resta li' per giorni e gonfia OGNI conteggio sul markup di chi viene dopo.
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { preparaPagina, attendiImmagini } from './eager.mjs'
import { trovaChromium } from './chromium.mjs'

const N = Number(process.argv[2])
if (!Number.isInteger(N)) { console.error('uso: sonda_uiform_fs.mjs <indice del fieldset, 0..9> [--scatti=<dir>]'); process.exit(2) }
const scatti = (process.argv.slice(3).find(a => a.startsWith('--scatti=')) || '').slice(9)

const ROOT = new URL('../..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8274
const slug = `__uiform_fs${N}.html`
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
    out[W] = await pg.evaluate(idx => {
      const n = x => Math.round(x * 10000) / 10000
      let pill = null
      document.querySelectorAll('.main-pills').forEach(x => {
        const h2 = x.querySelector('h2.area-heading')
        if (h2 && h2.textContent.trim() === 'GenericForm') pill = x
      })
      if (!pill) throw new Error('pillola GenericForm non trovata')
      const form = pill.querySelector('form')
      const fs = [...form.children].filter(c => c.tagName === 'FIELDSET')[idx]
      const r0 = fs.getBoundingClientRect()
      const desc = (e, d) => {
        const r = e.getBoundingClientRect(); const c = getComputedStyle(e)
        const o = { tag: e.tagName, cls: e.className, x: n(r.x - r0.x), y: n(r.y - r0.y), w: n(r.width), h: n(r.height),
          mar: [c.marginTop, c.marginRight, c.marginBottom, c.marginLeft].map(parseFloat),
          pad: [c.paddingTop, c.paddingRight, c.paddingBottom, c.paddingLeft].map(parseFloat),
          disp: c.display, fs: c.fontSize, lh: c.lineHeight, fw: c.fontWeight, col: c.color,
          bg: c.backgroundColor, bor: c.border, rad: c.borderRadius, flt: c.float, ta: c.textAlign }
        if (!e.children.length) o.txt = (e.textContent || '').trim().slice(0, 80)
        if (d > 0 && e.children.length) o.figli = [...e.children].map(k => desc(k, d - 1))
        return o
      }
      fs.setAttribute('data-scatto', '1')
      return desc(fs, 10)
    }, N)
    if (scatti) {
      // ⚠ lo scatto va preso SULL'ELEMENTO: la pagina e' alta 40k px, e un
      // ritaglio per coordinate su un documento cosi' lungo sbaglia di un
      // pixel senza fallire.
      mkdirSync(join(ROOT, scatti), { recursive: true })
      const el = await pg.$('[data-scatto="1"]')
      await el.screenshot({ path: join(ROOT, scatti, `kit-${W}.png`) })
    }
    await pg.close()
  }
} finally { await b.close(); srv.kill(); try { rmSync(join(KIT, slug)) } catch {} }
const dest = join(ROOT, 'scratchpad', `uiform-fs${N}.json`)
writeFileSync(dest, JSON.stringify(out, null, 1))
console.log('ok', dest, '— altezze', [414, 768, 1024, 1334].map(w => out[w].h).join(' · '))
