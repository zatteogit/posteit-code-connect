// CENSIMENTO DEI COLORI — quali tinte il kit RENDE davvero, e in che RUOLO.
//
// PERCHE' ESISTE. Ultima delle quattro sezioni di misura di Foundations (§91-d).
// La verifica del 17/09 aveva confrontato i 197 campioni della tavola col token
// che NOMINANO — cioe' una coerenza INTERNA: dice che l'etichetta e il legame
// concordano, non che il token porti il colore che il kit rende. Questo e' il
// lato kit del join.
//
// LE CINQUE DISTINZIONI CHE CAMBIANO IL RISULTATO
//   1. ⚠ IL RUOLO FA PARTE DELLA FIRMA. Lo stesso `#0047BB` come colore di TESTO
//      e come FONDO sono due decisioni diverse, e il file le tiene su due rami
//      (`color/text/*` contro `color/display/surface/*`). Un censimento che
//      aggrega per sola tinta non puo' vedere la classe di difetto §5, «il valore
//      giusto sul carrier sbagliato».
//   2. ⚠ IL COLORE DI TESTO ESISTE SU OGNI ELEMENTO (come il font-size): si
//      registra solo su chi **dipinge glifi** — un nodo di testo figlio diretto
//      non bianco. Sul fondo vale l'opposto: conta solo se NON e' trasparente.
//   3. ⚠ L'ALFA COMPOSITA: `rgba(0,0,0,.05)` non rende `#000000`, rende cio' che
//      sta sotto schiarito. La tinta dichiarata resta il dato (direttiva 08/08:
//      «conta il KIT»), ma va tenuta in una CATEGORIA a parte, perche' un join
//      sull'esadecimale la confronterebbe con un opaco.
//   4. IL BORDO conta solo se ha spessore e stile: un `border-color` su un lato
//      senza bordo non dipinge niente (stessa domanda del censimento dei raggi).
//   5. IL RING DI FOCUS esiste **solo da tastiera**, quindi `outline-color` letto
//      a riposo misura il caso mouse, dove il kit lo spegne: fuori perimetro qui,
//      e lo copre `sonda_stroke.mjs --focus`.
//
// USO
//   node tools/gate/sonda_colore.mjs [--larghezze=414,1334] [--pagine=home]
import { readFileSync, writeFileSync, unlinkSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { preparaPagina, attendiImmagini } from './eager.mjs'
import { trovaChromium } from './chromium.mjs'

const ROOT = new URL('../..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const arg = (k, d) => (process.argv.find(a => a.startsWith(`--${k}=`)) || `=${d}`).split('=').slice(1).join('=')
const PORTA = Number(arg('porta', 8303))
const LARG = arg('larghezze', '414,768,1024,1334').split(',').map(Number)
const JSONOUT = arg('json', join(ROOT, 'scratchpad', 'colore', 'censimento-kit.json'))
const SOLO = arg('pagine', '').split(',').filter(Boolean)

const pagine = readFileSync(join(ROOT, 'scratchpad', 'pagine.tsv'), 'utf8').trim().split('\n')
  .map(r => r.split('\t')).filter(([n]) => !SOLO.length || SOLO.includes(n))

const RACCOGLI = () => {
  const cls = e => { const c = e.className; return String(c && c.baseVal !== undefined ? c.baseVal : c || '').trim() }
  const sel = e => e.tagName.toLowerCase() + (cls(e) ? '.' + cls(e).split(/\s+/).slice(0, 2).join('.') : '')
  const hex = s => {
    const m = /rgba?\(([^)]+)\)/.exec(s || '')
    if (!m) return null
    const p = m[1].split(',').map(x => parseFloat(x))
    const a = p.length > 3 ? p[3] : 1
    if (a === 0) return null                       // trasparente: non dipinge
    const h = '#' + p.slice(0, 3).map(v => Math.round(v).toString(16).padStart(2, '0')).join('').toUpperCase()
    return { h, a: Math.round(a * 1000) / 1000 }
  }
  const out = {}
  const add = (ruolo, c, s) => {
    const key = `${ruolo}|${c.h}|${c.a}`
    const d = (out[key] = out[key] || { ruolo, hex: c.h, alfa: c.a, n: 0, esempi: [] })
    d.n++
    if (d.esempi.length < 6 && !d.esempi.includes(s)) d.esempi.push(s)
  }
  for (const e of document.querySelectorAll('*')) {
    const s = getComputedStyle(e)
    if (s.display === 'none' || s.visibility === 'hidden') continue
    const b = e.getBoundingClientRect()
    if (!b.width && !b.height) continue
    const svg = e.namespaceURI === 'http://www.w3.org/2000/svg'
    // TESTO: solo chi dipinge glifi
    let scrive = false
    for (const n of e.childNodes) if (n.nodeType === 3 && n.nodeValue && n.nodeValue.trim()) { scrive = true; break }
    if (scrive) { const c = hex(s.color); if (c) add('testo', c, sel(e)) }
    // FONDO: solo se non trasparente
    { const c = hex(s.backgroundColor); if (c) add('fondo', c, sel(e)) }
    // BORDO: solo dove c'e' davvero un bordo
    for (const lato of ['Top', 'Right', 'Bottom', 'Left']) {
      const st = s['border' + lato + 'Style']
      if (st === 'none' || st === 'hidden') continue
      if (!(parseFloat(s['border' + lato + 'Width']) > 0)) continue
      const c = hex(s['border' + lato + 'Color']); if (c) add('bordo', c, sel(e))
    }
    // SVG: vernice di riempimento e di tratto
    if (svg) {
      const f = hex(s.fill); if (f && s.fill !== 'none') add('svg-fill', f, sel(e))
      if (s.stroke && s.stroke !== 'none' && parseFloat(s.strokeWidth) > 0) { const t = hex(s.stroke); if (t) add('svg-stroke', t, sel(e)) }
    }
    // OMBRA: la tinta dichiarata, con la sua alfa
    if (s.boxShadow && s.boxShadow !== 'none') { const c = hex(s.boxShadow); if (c) add('ombra', c, sel(e)) }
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
    const d = (tot[k] = tot[k] || { ...v, n: 0, pagine: {}, larghezze: {}, esempi: [] })
    d.n += v.n
    d.pagine[pagina] = (d.pagine[pagina] || 0) + v.n
    d.larghezze[larghezza] = (d.larghezze[larghezza] || 0) + v.n
    for (const e of v.esempi) if (d.esempi.length < 10 && !d.esempi.includes(e)) d.esempi.push(e)
  }
}
const saltate = [], artefatti = []
try {
  for (const [nome, path] of pagine) {
    const slug = `__col_${nome.replace(/[^a-z0-9]/gi, '_')}.html`
    try { execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), path, slug], { cwd: ROOT }) }
    catch (e) { saltate.push(`${nome}: ssi ${e.message}`); continue }
    artefatti.push(join(KIT, slug))
    for (const L of LARG) {
      const pg = await b.newPage({ viewport: { width: L, height: 1000 }, deviceScaleFactor: 1 })
      try {
        await preparaPagina(pg)
        await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 45000 })
        await attendiImmagini(pg)
        await pg.waitForTimeout(150)
        fondi(await pg.evaluate(RACCOGLI), nome, L)
      } catch (e) { saltate.push(`${nome}@${L}: ${e.message}`) }
      await pg.close()
    }
    process.stderr.write(`· ${nome}\n`)
  }
} finally {
  await b.close(); srv.kill()
  for (const f of artefatti) { try { unlinkSync(f) } catch (e) {} }
}
const righe = Object.values(tot).sort((a, c) => c.n - a.n).map(r => ({ ...r, pagine: Object.keys(r.pagine).length }))
writeFileSync(JSONOUT, JSON.stringify({ larghezze: LARG, pagine: pagine.length, saltate, valori: righe }, null, 1))
console.log('firme=' + righe.length + '  occorrenze=' + righe.reduce((s, r) => s + r.n, 0))
if (saltate.length) console.log('\n⚠ SALTATE: ' + saltate.length + '\n' + saltate.slice(0, 8).join('\n'))
