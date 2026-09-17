// CENSIMENTO DEGLI SPESSORI — quali strokes il kit RENDE davvero.
//
// PERCHE' ESISTE. La scala `stroke/*` di Foundations deve contenere cio' che il
// kit rende, ne' piu' ne' meno (direttiva utente, 26/08). La domanda «quali
// spessori esistono» sembra rispondibile con un grep sui CSS, e non lo e': un
// `grep` dice cosa e' POSSIBILE, non cosa il kit RENDE. Nel kit ci sono regole
// commentate, selettori senza bersaglio (`.panel-cards:hover` non esiste in
// tutto core.css), classi su include morti, e bordi dichiarati che un antenato
// `display:none` non fa mai apparire. Il censimento va quindi fatto sul DOM
// renderizzato delle 50 pagine di produzione, che e' la regola gia' scritta
// per ogni altra misura di questo progetto.
//
// CHE COSA CONTA COME SPESSORE
//   - `border-*-width` con `border-*-style` diverso da none/hidden. Un bordo
//     TRASPARENTE conta: occupa scatola, ed e' il pixel che manca sempre nei
//     conti (Bootstrap lo mette su .panel e .panel-heading). Viene pero'
//     etichettato, perche' «esiste» e «si vede» sono due domande diverse.
//   - `outline-width` con `outline-style` diverso da none. Il ring di focus
//     esiste solo da focus, quindi c'e' un passaggio dedicato (--focus) che lo
//     accende davvero invece di leggerlo dal CSS.
//   - `stroke-width` sugli elementi SVG che hanno una vernice di tratto.
//
// USO
//   node tools/gate/sonda_stroke.mjs [--larghezze=414,768,1024,1334]
//        [--pagine=home,banner] [--focus] [--json=FILE]
import { readFileSync, writeFileSync, unlinkSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { preparaPagina, attendiImmagini } from './eager.mjs'
import { trovaChromium } from './chromium.mjs'

const ROOT = new URL('../..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const arg = (k, d) => (process.argv.find(a => a.startsWith(`--${k}=`)) || `=${d}`).split('=').slice(1).join('=')
const PORTA = Number(arg('porta', 8194))
const LARG = arg('larghezze', '414,768,1024,1334').split(',').map(Number)
const JSONOUT = arg('json', join(ROOT, 'scratchpad', 'stroke', 'censimento-kit.json'))
const FOCUS = process.argv.includes('--focus')
const SOLO = arg('pagine', '').split(',').filter(Boolean)

const pagine = readFileSync(join(ROOT, 'scratchpad', 'pagine.tsv'), 'utf8').trim().split('\n')
  .map(r => r.split('\t')).filter(([n]) => !SOLO.length || SOLO.includes(n))

const RACCOGLI = () => {
  const r3 = n => Math.round(n * 1000) / 1000
  const cls = e => { const c = e.className; return String(c && c.baseVal !== undefined ? c.baseVal : c || '').trim() }
  const sel = e => e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + (cls(e) ? '.' + cls(e).split(/\s+/).slice(0, 3).join('.') : '')
  // ⚠ L'ALFA SI LEGGE COME NUMERO, NON CON UNA REGEX. Il predicato di prima
  // (`!/rgba?\([^)]*,\s*0\s*\)/`) intendeva «alfa zero» e catturava invece
  // QUALUNQUE colore il cui ULTIMO canale sia 0: `rgb(238, 220, 0)` — il giallo
  // Poste — e `rgb(255, 0, 0)` sono opachi e venivano letti come trasparenti.
  const alfa = c => { const m = /^rgba?\(([^)]+)\)/.exec(String(c || '')); if (!m) return String(c) === 'transparent' ? 0 : 1
    const p = m[1].split(/[,\/]/).map(x => parseFloat(x)); return p.length > 3 && isFinite(p[3]) ? p[3] : 1 }
  const trasparente = c => alfa(c) === 0
  const out = {}
  const add = (k, v, s, extra) => {
    const key = `${k}|${r3(v)}`
    ;(out[key] = out[key] || { tipo: k, val: r3(v), n: 0, esempi: [], note: {} }).n++
    if (out[key].esempi.length < 6 && !out[key].esempi.includes(s)) out[key].esempi.push(s)
    if (extra) out[key].note[extra] = (out[key].note[extra] || 0) + 1
  }
  for (const e of document.querySelectorAll('*')) {
    const s = getComputedStyle(e)
    if (s.display === 'none' || s.visibility === 'hidden') continue
    const b = e.getBoundingClientRect()
    if (!b.width && !b.height) continue          // non renderizza: niente scatola
    for (const lato of ['Top', 'Right', 'Bottom', 'Left']) {
      const st = s['border' + lato + 'Style']
      if (st === 'none' || st === 'hidden') continue
      const w = parseFloat(s['border' + lato + 'Width'])
      if (!(w > 0)) continue
      add('border', w, sel(e), trasparente(s['border' + lato + 'Color']) ? 'trasparente' : (st !== 'solid' ? st : null))
    }
    if (s.outlineStyle !== 'none') {
      const w = parseFloat(s.outlineWidth)
      if (w > 0) add('outline', w, sel(e))
    }
    if (e.namespaceURI === 'http://www.w3.org/2000/svg' && s.stroke && s.stroke !== 'none') {
      const w = parseFloat(s.strokeWidth)
      if (w > 0) add('svg-stroke', w, sel(e))
    }
  }
  return out
}

const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })

const tot = {}
const fondi = (dest, src, pagina, larghezza) => {
  for (const [k, v] of Object.entries(src)) {
    const d = (dest[k] = dest[k] || { tipo: v.tipo, val: v.val, n: 0, pagine: {}, esempi: [], note: {} })
    d.n += v.n
    d.pagine[pagina] = (d.pagine[pagina] || 0) + v.n
    for (const e of v.esempi) if (d.esempi.length < 10 && !d.esempi.includes(e)) d.esempi.push(e)
    for (const [nk, nv] of Object.entries(v.note)) d.note[nk] = (d.note[nk] || 0) + nv
    ;(d.larghezze = d.larghezze || {})[larghezza] = (d.larghezze[larghezza] || 0) + v.n
  }
}
const saltate = [], artefatti = []
try {
for (const [nome, path] of pagine) {
  const slug = `__stroke_${nome.replace(/[^a-z0-9]/gi, '_')}.html`
  try { execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), path, slug], { cwd: ROOT }) }
  catch (e) { saltate.push(`${nome}: ssi ${e.message}`); continue }
  artefatti.push(join(KIT, slug))
  for (const L of LARG) {
    const pg = await b.newPage({ viewport: { width: L, height: 1000 }, deviceScaleFactor: 1 })
    try {
      await preparaPagina(pg)
      await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 45000 })
      await attendiImmagini(pg)
      await pg.addStyleTag({ content: '*,*::before,*::after{animation:none!important;transition:none!important}' })
      await pg.waitForTimeout(150)
      fondi(tot, await pg.evaluate(RACCOGLI), nome, L)
      if (FOCUS && L === LARG[LARG.length - 1]) {
        // il ring esiste SOLO da focus: si accende, non si legge dal CSS
        const anelli = await pg.evaluate(() => {
          const v = {}
          const fuoco = [...document.querySelectorAll('a[href],button,input,select,textarea,[tabindex]')].slice(0, 120)
          for (const e of fuoco) {
            try { e.focus() } catch (x) { continue }
            const s = getComputedStyle(e)
            if (s.outlineStyle === 'none') continue
            const w = parseFloat(s.outlineWidth)
            if (w > 0) v[w] = (v[w] || 0) + 1
          }
          return v
        })
        for (const [w, n] of Object.entries(anelli)) {
          const k = `focus-outline|${w}`
          const d = (tot[k] = tot[k] || { tipo: 'focus-outline', val: Number(w), n: 0, pagine: {}, esempi: ['(elemento a fuoco)'], note: {}, larghezze: {} })
          d.n += n; d.pagine[nome] = (d.pagine[nome] || 0) + n
        }
      }
    } catch (e) { saltate.push(`${nome}@${L}: ${e.message}`) }
    await pg.close()
  }
  process.stderr.write(`· ${nome}\n`)
}
} finally {
  // ⚠ GLI ARTEFATTI `__*.html` RESTANO NEL KIT E GONFIANO OGNI CONTEGGIO SUL
  // MARKUP (132 contro 31, classe 1). Questa sonda non li ripuliva: 51 file
  // lasciati dalla corsa del giro 376.
  await b.close(); srv.kill()
  for (const f of artefatti) { try { unlinkSync(f) } catch (e) {} }
}

const righe = Object.values(tot).sort((a, b2) => a.tipo.localeCompare(b2.tipo) || a.val - b2.val)
  .map(r => ({ ...r, pagine: Object.keys(r.pagine).length }))
const esito = { larghezze: LARG, pagine: pagine.length, saltate, valori: righe }
writeFileSync(JSONOUT, JSON.stringify(esito, null, 1))
console.log(righe.map(r => `${r.tipo.padEnd(13)} ${String(r.val).padStart(6)}  n=${String(r.n).padStart(6)}  pagine=${String(r.pagine).padStart(2)}  ${Object.keys(r.note).join(',')}  ${r.esempi.slice(0,3).join(' ')}`).join('\n'))
if (saltate.length) console.log('\n⚠ SALTATE: ' + saltate.length + '\n' + saltate.slice(0, 10).join('\n'))
