// Il box saldo di conti/carte: il bottone «Nascondi saldi» ha l'etichetta
// `hidden-xs`, quindi a xs rende icon-only e da sm cresce. La domanda che decide
// la correzione in Figma non e' la larghezza del bottone (gia' misurata) ma
// l'ALTEZZA della riga che lo contiene: se il bottone e' lui a dettarla, portarlo
// dalla famiglia sbagliata a quella giusta muove la pagina.
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { preparaPagina, attendiImmagini } from '../../tools/gate/eager.mjs'
import { trovaChromium } from '../../tools/gate/chromium.mjs'

const ROOT = new URL('../..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8253
const PAG = new Map(readFileSync(join(ROOT, 'scratchpad', 'pagine.tsv'), 'utf8')
  .trim().split('\n').map(r => r.split('\t')))
const LARG = [414, 768, 1024, 1334]
const MIE = ['conti', 'carte', 'myposte-index']

const LEGGI = () => {
  const box = (e) => { const r = e.getBoundingClientRect()
    return { w: Math.round(r.width*100)/100, h: Math.round(r.height*100)/100,
             x: Math.round(r.x*100)/100, y: Math.round(r.y*100)/100 } }
  const out = []
  for (const b of document.querySelectorAll('button.btn.btn-default, a.btn.btn-default')) {
    const et = b.querySelector('span.hidden-xs, span.hidden-md, span[class*="hidden"]')
    if (!et) continue
    const s = getComputedStyle(et)
    const cont = b.closest('.btn-container')
    const col = cont ? cont.parentElement : null
    out.push({ cls: b.className, testo: (et.textContent||'').trim(),
      etDisplay: s.display, btn: box(b),
      cont: cont ? { cls: cont.className, ...box(cont) } : null,
      col: col ? { cls: col.className, ...box(col) } : null,
      icona: b.querySelector('span.icon') ? box(b.querySelector('span.icon')) : null })
  }
  return out
}

const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 900))
const br = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
const res = {}
try {
  for (const slug of MIE) {
    const rel = PAG.get(slug); if (!rel) { console.error('slug ignoto', slug); continue }
    const tmp = `__bs_${slug.replace(/[^a-z0-9]/gi,'_')}.html`
    execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), rel, tmp], { cwd: ROOT })
    res[slug] = {}
    for (const w of LARG) {
      const pg = await br.newPage({ viewport: { width: w, height: 1000 } })
      await preparaPagina(pg)
      await pg.goto(`http://127.0.0.1:${PORTA}/${tmp}`, { waitUntil: 'networkidle' })
      await attendiImmagini(pg)
      res[slug][w] = await pg.evaluate(LEGGI)
      await pg.close()
    }
    execFileSync('rm', ['-f', join(KIT, tmp)])
  }
} finally { await br.close(); srv.kill() }
console.log(JSON.stringify(res, null, 1))
