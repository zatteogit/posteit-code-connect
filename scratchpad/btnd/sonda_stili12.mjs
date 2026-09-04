// Misura dal DOM le ancore dei 12 stili `.component/*` senza descrizione
// (RESIDUI.md §15). Uno stile senza ancora non e' falsificabile; un'ancora
// scritta senza misura e' peggio, perche' chi la legge la usa come prova.
//
// USO: node scratchpad/btnd/sonda_stili12.mjs
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { preparaPagina, attendiImmagini } from '../../tools/gate/eager.mjs'
import { trovaChromium } from '../../tools/gate/chromium.mjs'

const ROOT = new URL('../..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8231
const PAG = readFileSync(join(ROOT, 'scratchpad', 'pagine.tsv'), 'utf8').trim().split('\n').map(r => r.split('\t'))
const path = s => (PAG.find(([n]) => n === s) || [])[1]

// pagina (slug o percorso) -> { etichetta: selettore }
const PIANO = [
  ['home', path('home'), {
    'hero h2.h1': '#content-abstract-hero h2.h1',
  }],
  ['myposte-index', path('myposte-index'), {
    'consultant name': '.box-frame.box-yellow .box-body .title-extrasmall',
    'consultant label': '.box-frame.box-yellow .box-body span.block.my-2:first-child',
  }],
  ['gamma', path('gamma'), {
    'price-value': '.price-detail .price-value:not(.price-value-text)',
    'price-supvalue': '.price-detail .price-supvalue',
    'price-currency': '.price-detail .price-currency',
    'price-value-text': '.price-detail .price-value-text',
    'previous-offer p': 'p.previous-offer',
    'previous-offer del': 'p.previous-offer del',
    'price-info': '.price-info',
    'price-subinfo': '.price-subinfo',
  }],
  ['scheda-default', path('scheda-default'), {
    'offer-box previous': '.offer-box.previous-offer',
    'offer-box previous s': '.offer-box.previous-offer s',
    'offer-box previous s span': '.offer-box.previous-offer s span',
  }],
  ['ui-elements-form', '/pages/ui-elements-form.shtml', {
    'otp small': '.form-otp small',
    'small.note': 'small.note',
    'span.note': 'span.note',
    'form-control-static': '.form-control-static',
    'fcs uppercase': '.form-control-static.text-uppercase',
    'label-like': '.label-like',
  }],
  ['cerca-spedizioni', path('cerca-spedizioni'), {
    'list-arrow a': '.list-arrow li a',
  }],
]

const LARG = [414, 768, 1024, 1334]
const CAMPI = ['fontSize', 'lineHeight', 'letterSpacing', 'fontWeight', 'fontStyle', 'fontFamily',
  'textDecorationLine', 'textTransform', 'color', 'verticalAlign', 'display']

const LEGGI = ([mappa, campi]) => {
  const out = {}
  for (const [et, sel] of Object.entries(mappa)) {
    const ns = [...document.querySelectorAll(sel)]
    const vis = ns.filter(n => { const r = n.getBoundingClientRect(); return r.width > 0 || r.height > 0 })
    const n = vis[0] || ns[0]
    if (!n) { out[et] = { assente: true, nelDom: ns.length }; continue }
    const s = getComputedStyle(n)
    const o = { n: ns.length, resi: vis.length, testo: (n.textContent || '').trim().slice(0, 24) }
    for (const k of campi) o[k] = s[k]
    const b = n.getBoundingClientRect()
    o.box = [Math.round(b.width * 100) / 100, Math.round(b.height * 100) / 100]
    // lo pseudo che disegna il barrato, se c'e'
    const a = getComputedStyle(n, '::after')
    if (a.content && a.content !== 'none') o.after = { content: a.content, bg: a.backgroundColor, h: a.height, transform: a.transform }
    out[et] = o
  }
  return out
}

const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
const esito = {}
try {
  for (const [nome, sorgente, mappa] of PIANO) {
    if (!sorgente) { esito[nome] = { errore: 'percorso non trovato' }; continue }
    const slug = `__s12_${nome.replace(/[^a-z0-9]/gi, '_')}.html`
    execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), sorgente, slug], { cwd: ROOT })
    esito[nome] = {}
    for (const w of LARG) {
      const ctx = await b.newContext({ viewport: { width: w, height: 1000 }, deviceScaleFactor: 1 })
      const pg = await ctx.newPage()
      await preparaPagina(pg)
      await pg.goto(`http://127.0.0.1:${PORTA}/${slug}`, { waitUntil: 'networkidle' })
      await attendiImmagini(pg)
      esito[nome][w] = await pg.evaluate(LEGGI, [mappa, CAMPI])
      await ctx.close()
    }
  }
} finally {
  await b.close(); srv.kill()
}
console.log(JSON.stringify(esito, null, 1))
