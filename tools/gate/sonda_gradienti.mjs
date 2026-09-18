// CENSIMENTO DEI GRADIENTI — l'ultima riga aperta di RESIDUI §103-d.
//
// PERCHE' ESISTE. `sonda_colore.mjs` legge `background-color`, e un gradiente sta
// in `background-image`: i 14 token `color/gradient/*` e l'anello conico dell'utente
// erano quindi fuori PERIMETRO, non «non resi» — e il join del giro 375 li ha contati
// fra i 35 difetti che non erano difetti. Questo file chiude quel perimetro.
//
// LE TRE DISTINZIONI CHE CAMBIANO IL RISULTATO
//   1. ⚠ `background-image` PORTA ANCHE LE IMMAGINI: `url(...)` non e' un gradiente.
//      Si registra solo un valore che contiene una funzione `*-gradient(`.
//   2. ⚠ LA LISTA DI STOP NON SI SPEZZA SU `,`: ogni `rgb(a, b, c)` ne contiene tre.
//      E' la stessa lezione del selettore CSS (18/09) e della tupla dell'alfa (17/09):
//      si contano le PARENTESI. Uno split ingenuo produce stop come `rgb(0`.
//   3. UN GRADIENTE PUO' NON DIPINGERE: se l'elemento ha area nulla, o se il
//      `background-image` e' ereditato da una regola spenta, non si vede. Vale la
//      stessa domanda di sempre: questo nodo DIPINGE?
//
// Registra anche `mask-image`/`-webkit-mask-image`, perche' in questo kit una
// sfumatura di scorrimento puo' essere una maschera invece di un fondo, e un
// censimento che guarda solo il fondo risponde «non c'e'» su un pezzo che si vede.
//
// USO
//   node tools/gate/sonda_gradienti.mjs [--larghezze=414,1334] [--pagine=home]
import { readFileSync, writeFileSync, unlinkSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { preparaPagina, attendiImmagini } from './eager.mjs'
import { trovaChromium } from './chromium.mjs'

const ROOT = new URL('../..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const arg = (k, d) => (process.argv.find(a => a.startsWith(`--${k}=`)) || `=${d}`).split('=').slice(1).join('=')
const PORTA = Number(arg('porta', 8311))
const LARG = arg('larghezze', '414,768,1024,1334').split(',').map(Number)
const JSONOUT = arg('json', join(ROOT, 'scratchpad', 'gradienti', 'censimento-kit.json'))
const SOLO = arg('pagine', '').split(',').filter(Boolean)

const pagine = readFileSync(join(ROOT, 'scratchpad', 'pagine.tsv'), 'utf8').trim().split('\n')
  .map(r => r.split('\t')).filter(([n]) => !SOLO.length || SOLO.includes(n))

const RACCOGLI = () => {
  const cls = e => { const c = e.className; return String(c && c.baseVal !== undefined ? c.baseVal : c || '').trim() }
  const sel = e => e.tagName.toLowerCase() + (cls(e) ? '.' + cls(e).split(/\s+/).slice(0, 2).join('.') : '')
  // split sulle virgole di LIVELLO ZERO: `rgb(0, 71, 187) 0%, rgb(...) 100%` -> 2 pezzi
  const spezza = s => {
    const out = []; let liv = 0, da = 0
    for (let i = 0; i < s.length; i++) {
      const ch = s[i]
      if (ch === '(') liv++
      else if (ch === ')') liv--
      else if (ch === ',' && liv === 0) { out.push(s.slice(da, i).trim()); da = i + 1 }
    }
    out.push(s.slice(da).trim())
    return out.filter(Boolean)
  }
  const hex = t => t.replace(/rgba?\(([^)]+)\)/g, (_, p) => {
    const v = p.split(/[,\/]/).map(x => parseFloat(x))
    const a = v.length > 3 && isFinite(v[3]) ? v[3] : 1
    const h = '#' + v.slice(0, 3).map(x => Math.round(x).toString(16).padStart(2, '0')).join('').toUpperCase()
    return a === 1 ? h : h + '@' + a
  })
  // estrae le funzioni gradiente di primo livello da un valore composito
  const funzioni = val => {
    const out = []
    const re = /(repeating-)?(linear|radial|conic)-gradient\(/g
    let m
    while ((m = re.exec(val))) {
      let liv = 1, i = re.lastIndex
      while (i < val.length && liv > 0) { if (val[i] === '(') liv++; else if (val[i] === ')') liv--; i++ }
      out.push({ tipo: m[0].slice(0, -1), dentro: val.slice(re.lastIndex, i - 1) })
      re.lastIndex = i
    }
    return out
  }
  const out = {}
  const add = (ruolo, tipo, dentro, s, dip) => {
    const pezzi = spezza(dentro).map(hex)
    const key = `${ruolo}|${tipo}|${pezzi.join(' | ')}`
    const d = (out[key] = out[key] || { ruolo, tipo, stop: pezzi, n: 0, dipingono: 0, esempi: [] })
    d.n++
    if (dip) d.dipingono++
    if (d.esempi.length < 6 && !d.esempi.includes(s)) d.esempi.push(s)
  }
  for (const e of document.querySelectorAll('*')) {
    const s = getComputedStyle(e)
    if (s.display === 'none' || s.visibility === 'hidden') continue
    const b = e.getBoundingClientRect()
    const dip = b.width > 0 && b.height > 0 && parseFloat(s.opacity) > 0
    for (const [ruolo, val] of [['fondo', s.backgroundImage],
                                ['maschera', s.maskImage && s.maskImage !== 'none' ? s.maskImage : s.webkitMaskImage],
                                ['pseudo-before', getComputedStyle(e, '::before').backgroundImage],
                                ['pseudo-after', getComputedStyle(e, '::after').backgroundImage]]) {
      if (!val || val === 'none') continue
      for (const g of funzioni(val)) add(ruolo, g.tipo, g.dentro, sel(e), dip)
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
    const d = (tot[k] = tot[k] || { ...v, n: 0, dipingono: 0, pagine: {}, larghezze: {}, esempi: [] })
    d.n += v.n
    d.dipingono += v.dipingono
    d.pagine[pagina] = (d.pagine[pagina] || 0) + v.n
    d.larghezze[larghezza] = (d.larghezze[larghezza] || 0) + v.n
    for (const e of v.esempi) if (d.esempi.length < 10 && !d.esempi.includes(e)) d.esempi.push(e)
  }
}
const saltate = [], artefatti = []
try {
  for (const [nome, path] of pagine) {
    const slug = `__grad_${nome.replace(/[^a-z0-9]/gi, '_')}.html`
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
console.log('firme=' + righe.length + '  occorrenze=' + righe.reduce((s, r) => s + r.n, 0) +
            '  dipingono=' + righe.reduce((s, r) => s + r.dipingono, 0))
if (saltate.length) console.log('\n⚠ SALTATE: ' + saltate.length + '\n' + saltate.slice(0, 8).join('\n'))
