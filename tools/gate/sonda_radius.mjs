// CENSIMENTO DEI RAGGI — quali border-radius il kit RENDE davvero.
//
// PERCHE' ESISTE. La scala `radius/*` di Foundations e' l'ultima delle sezioni
// «di misura» mai confrontata col DOM del kit: `stroke/*` e' stata censita cosi'
// il 26/08 (`sonda_stroke.mjs`) e le ombre il 17/09 (`sonda_ombre.mjs`), mentre
// i raggi sono stati scritti guardando il CSS. Un grep dice cosa e' POSSIBILE,
// non cosa il kit RENDE — e su Foundations vale la direttiva del 26/08: cio' che
// non e' nel kit non va scritto qui, nei due versi.
//
// CHE COSA CONTA COME RAGGIO, e le tre distinzioni che servono
//   1. ⚠ UN RAGGIO SU UN NODO CHE NON DIPINGE NON SI VEDE. E' la prima domanda
//      di ogni censimento di questo progetto. Un raggio si vede se l'elemento ha
//      un fondo non trasparente, un bordo visibile, un'ombra, oppure RITAGLIA
//      (`overflow` diverso da visible) o e' un rimpiazzato (img/svg/video/canvas).
//      Gli altri sono INERTI: esistono nel CSS e non producono un pixel. Contati
//      a parte, non buttati: un inerte e' un'ancora debole, non un'assenza.
//   2. LE PERCENTUALI NON SONO GRADINI DI UNA SCALA: `50%` e' la CATEGORIA
//      «cerchio», e il suo valore in px cambia con la scatola. Si contano per
//      categoria.
//   3. UN RAGGIO PIU' GRANDE DI META' SCATOLA E' LA CATEGORIA «pillola», non un
//      numero: `border-radius: 30px` su un bottone alto 24 rende 12, e scrivere
//      30 in una scala e' scrivere un valore che nessun pixel porta. Si registra
//      il valore DICHIARATO e la categoria, cosi' la tavola puo' dire «pillola»
//      invece di inventare un gradino.
//
// USO
//   node tools/gate/sonda_radius.mjs [--larghezze=414,768,1024,1334]
//        [--pagine=home,banner] [--json=FILE]
import { readFileSync, writeFileSync, unlinkSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { preparaPagina, attendiImmagini } from './eager.mjs'
import { trovaChromium } from './chromium.mjs'

const ROOT = new URL('../..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const arg = (k, d) => (process.argv.find(a => a.startsWith(`--${k}=`)) || `=${d}`).split('=').slice(1).join('=')
const PORTA = Number(arg('porta', 8251))
const LARG = arg('larghezze', '414,768,1024,1334').split(',').map(Number)
const JSONOUT = arg('json', join(ROOT, 'scratchpad', 'radius', 'censimento-kit.json'))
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
  const opaco = c => !!c && alfa(c) > 0
  const RIMPIAZZATI = new Set(['IMG', 'SVG', 'VIDEO', 'CANVAS', 'IFRAME', 'INPUT', 'SELECT', 'TEXTAREA', 'BUTTON'])
  const out = {}
  const add = (val, cat, dip, s) => {
    const key = `${cat}|${val}|${dip ? 'dipinge' : 'inerte'}`
    ;(out[key] = out[key] || { cat, val, dipinge: dip, n: 0, esempi: [] }).n++
    if (out[key].esempi.length < 6 && !out[key].esempi.includes(s)) out[key].esempi.push(s)
  }
  for (const e of document.querySelectorAll('*')) {
    const s = getComputedStyle(e)
    if (s.display === 'none' || s.visibility === 'hidden') continue
    const b = e.getBoundingClientRect()
    if (!b.width && !b.height) continue
    // dipinge?
    let bordoVisibile = false
    for (const lato of ['Top', 'Right', 'Bottom', 'Left']) {
      const st = s['border' + lato + 'Style']
      if (st === 'none' || st === 'hidden') continue
      if (parseFloat(s['border' + lato + 'Width']) > 0 && opaco(s['border' + lato + 'Color'])) bordoVisibile = true
    }
    const ritaglia = s.overflow !== 'visible' || s.overflowX !== 'visible' || s.overflowY !== 'visible'
    const dip = opaco(s.backgroundColor) || s.backgroundImage !== 'none' || bordoVisibile ||
                (s.boxShadow && s.boxShadow !== 'none') || ritaglia || RIMPIAZZATI.has(e.tagName)
    for (const ang of ['TopLeft', 'TopRight', 'BottomRight', 'BottomLeft']) {
      const raw = s['border' + ang + 'Radius']       // es. "8px", "50%", "10px 20px"
      if (!raw || raw === '0px' || raw === '0' || raw === '0px 0px') continue
      const parti = raw.split(/\s+/)
      for (const p of parti) {
        if (p.endsWith('%')) { add(p, 'percentuale', dip, sel(e)); continue }
        const v = parseFloat(p)
        if (!(v > 0)) continue
        const meta = Math.min(b.width, b.height) / 2
        // pillola: il raggio dichiarato satura il lato corto (Chrome lo scala)
        if (meta > 0 && v >= meta) add(r3(v), 'pillola', dip, sel(e) + ' [lato corto ' + r3(Math.min(b.width, b.height)) + ']')
        else add(r3(v), 'px', dip, sel(e))
      }
    }
  }
  return out
}

const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })

const tot = {}
const fondi = (src, pagina, larghezza) => {
  for (const [k, v] of Object.entries(src)) {
    const d = (tot[k] = tot[k] || { cat: v.cat, val: v.val, dipinge: v.dipinge, n: 0, pagine: {}, larghezze: {}, esempi: [] })
    d.n += v.n
    d.pagine[pagina] = (d.pagine[pagina] || 0) + v.n
    d.larghezze[larghezza] = (d.larghezze[larghezza] || 0) + v.n
    for (const e of v.esempi) if (d.esempi.length < 10 && !d.esempi.includes(e)) d.esempi.push(e)
  }
}
const saltate = []
const artefatti = []
try {
  for (const [nome, path] of pagine) {
    const slug = `__radius_${nome.replace(/[^a-z0-9]/gi, '_')}.html`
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
        fondi(await pg.evaluate(RACCOGLI), nome, L)
      } catch (e) { saltate.push(`${nome}@${L}: ${e.message}`) }
      await pg.close()
    }
    process.stderr.write(`· ${nome}\n`)
  }
} finally {
  await b.close(); srv.kill()
  // ⚠ gli artefatti __*.html gonfiano ogni conteggio sul markup: si ripuliscono sempre
  for (const f of artefatti) { try { unlinkSync(f) } catch (e) {} }
}

const righe = Object.values(tot).sort((a, c) => a.cat.localeCompare(c.cat) || (Number(a.val) || 0) - (Number(c.val) || 0))
  .map(r => ({ ...r, pagine: Object.keys(r.pagine).length }))
writeFileSync(JSONOUT, JSON.stringify({ larghezze: LARG, pagine: pagine.length, saltate, valori: righe }, null, 1))
console.log(righe.map(r => `${r.cat.padEnd(11)} ${String(r.val).padStart(7)} ${(r.dipinge ? 'DIPINGE' : 'inerte ')}  n=${String(r.n).padStart(6)}  pagine=${String(r.pagine).padStart(2)}  ${r.esempi.slice(0, 3).join(' ')}`).join('\n'))
if (saltate.length) console.log('\n⚠ SALTATE: ' + saltate.length + '\n' + saltate.slice(0, 8).join('\n'))
