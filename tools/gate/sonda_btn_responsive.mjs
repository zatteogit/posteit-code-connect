// SONDA DI `.btn-responsive` — il raggio e la scatola per banda, su tutta la
// popolazione e non solo sui bottoni di sola icona.
//
// PERCHE' ESISTE. RESIDUI §113 dichiarava il difetto del raggio come una cosa
// del bottone-icona: «a 414 il btn-default responsive rende border-radius 10px
// dove gli altri due tipi rendono 30». Il markup dice che `.btn-responsive
// .btn-default` esiste in 30 file anche SENZA `.btn-cta`, cioe' come bottone
// TESTUALE — e la regola che porta i 10 (`core.min.css`, dentro
// `@media (max-width:767px)` e `@media (min-width:768px) and (max-width:991px)`)
// non nomina `.btn-cta`. Un censimento scritto sui soli `.btn-cta` risponde su
// una fetta della popolazione e si legge come il perimetro intero.
//
// CHE COSA MISURA, dal DOM RENDERIZZATO
//   ogni `.btn-responsive` (icona e testo): firma di classe, scatola, padding
//   risolto, bordo e raggio, a quattro larghezze.
//
// CHE COSA HA DETTO (19/09, giro 406) — 5 pagine x 4 larghezze, 76 firme
//   `.btn-responsive.btn-default`  xs/sm: box 36, padding x  8, raggio 10
//                                  md/lg: box 52, padding x 24, raggio 30 (pillola)
//   `.btn-responsive.btn-primary`  xs/sm: box 36, padding x 20, raggio 30
//   e `-secondary`                 md/lg: box 52, padding x 24, raggio 30
//   Cioe' solo il tipo `default` diverge, e solo sotto i 992, su DUE quantita':
//   il raggio e il padding orizzontale. Sulle 204 bande del ciclo il bottone
//   testuale `btn-responsive btn-default` vive su `menu` (una istanza) e sulla
//   vetrina `ui-elements-form`; il resto e' primary e secondary.
//
// USO
//   node tools/gate/sonda_btn_responsive.mjs
import { unlinkSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { chromium } from 'playwright-core'
import { preparaPagina, attendiImmagini } from './eager.mjs'
import { trovaChromium } from './chromium.mjs'

const ROOT = '/home/user/posteit-code-connect'
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8381
const LARG = [414, 768, 1024, 1334]
const PAGINE = [
  ['ui-elements-form', '/pages/ui-elements-form.shtml'],
  ['login', '/pages/posteit-area/login/login.shtml'],
  ['bacheca', '/pages/posteit-area/private/myposte/bacheca.shtml'],
  ['scheda-default', '/pages/posteit/scheda-default.shtml'],
  ['menu', '/pages/posteit/menu.shtml'],
]

const RACCOGLI = () => {
  const r3 = n => Math.round(n * 1000) / 1000
  const px = v => r3(parseFloat(v) || 0)
  const out = {}
  for (const e of document.querySelectorAll('.btn-responsive, .btn-xs-responsive, .btn-sm-responsive')) {
    const s = getComputedStyle(e)
    const b = e.getBoundingClientRect()
    if (!b.width || !b.height) continue
    const cls = String(e.className || '').split(/\s+/).filter(c => /^btn/.test(c)).sort().join('.')
    const ico = e.querySelector('.icon, svg, img') ? 'icona' : 'testo'
    const k = [cls, ico, 'box=' + r3(b.width) + 'x' + r3(b.height),
      'pad=' + [s.paddingTop, s.paddingRight, s.paddingBottom, s.paddingLeft].map(px).join('/'),
      'r=' + s.borderTopLeftRadius].join(' | ')
    out[k] = (out[k] || 0) + 1
  }
  return out
}

const artefatti = []
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
try {
  await new Promise(r => setTimeout(r, 900))
  const browser = await chromium.launch({ executablePath: trovaChromium() })
  const righe = {}
  try {
    for (const [slug, rel] of PAGINE) {
      const file = '__btnresp_' + slug + '.html'
      execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), rel, file], { cwd: ROOT })
      artefatti.push(join(KIT, file))
      for (const w of LARG) {
        const pg = await browser.newPage({ viewport: { width: w, height: 1000 } })
        await preparaPagina(pg)
        await pg.goto('http://127.0.0.1:' + PORTA + '/' + file, { waitUntil: 'load' })
        await attendiImmagini(pg)
        const r = await pg.evaluate(RACCOGLI)
        for (const k of Object.keys(r)) {
          const kk = slug + '@' + w + ' ' + k
          righe[kk] = (righe[kk] || 0) + r[k]
        }
        await pg.close()
      }
    }
  } finally { await browser.close() }
  const ks = Object.keys(righe).sort()
  console.log('=== .btn-responsive (' + ks.length + ' firme) ===')
  for (const k of ks) console.log(String(righe[k]).padStart(4) + 'x  ' + k)
} finally {
  srv.kill()
  for (const f of artefatti) { try { unlinkSync(f) } catch (e) {} }
}
