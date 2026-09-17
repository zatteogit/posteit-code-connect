// CENSIMENTO DEI PSEUDO-ELEMENTI — che cosa il kit disegna con ::before e ::after.
//
// PERCHE' ESISTE. Il censimento dei colori (giro 375) ha chiuso con un limite
// DICHIARATO: una sonda sugli ELEMENTI non vede i pseudo-elementi, perche'
// `getComputedStyle(e)` descrive l'elemento e non il suo `::before`. Quel limite
// spiegava quindici tinte «non rese» su trentacinque — e in questo kit non e' un
// angolo: i pseudo portano il filetto della tab, i pallini delle liste, la
// freccia del popover, le tracce degli slider, l'overlay dello `stretched-link`.
// Questa sonda misura quella classe di nodo, che il file ha gia' modellato a mano
// piu' di una volta (RESIDUI §103-d).
//
// LE QUATTRO DISTINZIONI
//   1. ⚠ UN PSEUDO-ELEMENTO ESISTE SOLO SE `content` NON E' `none` NE' `normal`.
//      `getComputedStyle(e, '::before')` risponde su OGNI elemento — come il
//      `font-size` del giro 374 — e senza questo predicato si censisce il DOM
//      moltiplicato per due.
//   2. ⚠ ESISTERE NON E' DIPINGERE. Un `content: ""` senza scatola, senza fondo,
//      senza bordo e senza inchiostro non produce un pixel: e' un gancio. Si
//      classifica `dipinge` / `gancio`, ed e' la stessa domanda del giro 372.
//   3. IL `content` E' LUI STESSO UN DATO: una stringa (un «•», una freccia, un
//      «:») e' CONTENUTO che in Figma diventa un TEXT; un `""` e' una FORMA che
//      diventa un frame; un `url(...)` e' un'immagine; un `counter(...)` e' una
//      numerazione che Figma non sa generare.
//   4. LO STATO: molti pseudo vivono solo su `:hover`/`:focus`/`.active`. La
//      sonda misura A RIPOSO e lo DICHIARA — chiudere anche quel perimetro
//      chiede `forcePseudoState`, che e' un altro passaggio.
//
// USO
//   node tools/gate/sonda_pseudo.mjs [--larghezze=414,1334] [--pagine=home]
import { readFileSync, writeFileSync, unlinkSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { preparaPagina, attendiImmagini } from './eager.mjs'
import { trovaChromium } from './chromium.mjs'

const ROOT = new URL('../..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const arg = (k, d) => (process.argv.find(a => a.startsWith(`--${k}=`)) || `=${d}`).split('=').slice(1).join('=')
const PORTA = Number(arg('porta', 8317))
const LARG = arg('larghezze', '414,768,1024,1334').split(',').map(Number)
const JSONOUT = arg('json', join(ROOT, 'scratchpad', 'pseudo', 'censimento-kit.json'))
const SOLO = arg('pagine', '').split(',').filter(Boolean)

const pagine = readFileSync(join(ROOT, 'scratchpad', 'pagine.tsv'), 'utf8').trim().split('\n')
  .map(r => r.split('\t')).filter(([n]) => !SOLO.length || SOLO.includes(n))

const RACCOGLI = () => {
  const cls = e => { const c = e.className; return String(c && c.baseVal !== undefined ? c.baseVal : c || '').trim() }
  const sel = e => e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + (cls(e) ? '.' + cls(e).split(/\s+/).slice(0, 3).join('.') : '')
  // ⚠ L'ALFA SI LEGGE COME NUMERO, NON CON UNA REGEX. Il predicato di prima
  // (`!/rgba?\([^)]*,\s*0\s*\)/`) intendeva «alfa zero» e catturava invece
  // QUALUNQUE colore il cui ULTIMO canale sia 0: `rgb(238, 220, 0)` — il giallo
  // Poste — e `rgb(255, 0, 0)` sono opachi e venivano letti come trasparenti.
  const alfa = c => { const m = /^rgba?\(([^)]+)\)/.exec(String(c || '')); if (!m) return String(c) === 'transparent' ? 0 : 1
    const p = m[1].split(/[,\/]/).map(x => parseFloat(x)); return p.length > 3 && isFinite(p[3]) ? p[3] : 1 }
  const opaco = c => !!c && alfa(c) > 0
  const hex = s => { const m = /rgba?\(([^)]+)\)/.exec(s || ''); if (!m) return null
    const p = m[1].split(',').map(x => parseFloat(x)); const a = p.length > 3 ? p[3] : 1
    if (a === 0) return null
    return '#' + p.slice(0, 3).map(v => Math.round(v).toString(16).padStart(2, '0')).join('').toUpperCase() + (a < 1 ? '@' + a : '') }
  const out = {}
  for (const e of document.querySelectorAll('*')) {
    const se = getComputedStyle(e)
    if (se.display === 'none' || se.visibility === 'hidden') continue
    for (const pz of ['::before', '::after']) {
      const s = getComputedStyle(e, pz)
      const cont = s.content
      if (!cont || cont === 'none' || cont === 'normal') continue      // 1. non esiste
      if (s.display === 'none' || s.visibility === 'hidden') continue
      // 3. che cos'e' il content
      let tipoCont = 'stringa'
      if (cont === '""' || cont === "''") tipoCont = 'vuoto'
      else if (/^url\(/.test(cont)) tipoCont = 'url'
      else if (/counter\(/.test(cont)) tipoCont = 'counter'
      else if (/^attr\(/.test(cont)) tipoCont = 'attr'
      // 2. dipinge?
      let bordo = false
      for (const lato of ['Top', 'Right', 'Bottom', 'Left']) {
        const st = s['border' + lato + 'Style']
        if (st !== 'none' && st !== 'hidden' && parseFloat(s['border' + lato + 'Width']) > 0 && opaco(s['border' + lato + 'Color'])) bordo = true
      }
      const fondo = opaco(s.backgroundColor) || s.backgroundImage !== 'none'
      const ombra = s.boxShadow && s.boxShadow !== 'none'
      const w = s.width, h = s.height
      // ⚠ ESISTERE NON E' DIPINGERE, E `content: " "` NON E' INCHIOSTRO. Il
      // clearfix di Bootstrap (`.container`, `.row`, `.navbar-header`) mette
      // `content: " "` su una scatola `display: table`: eredita il colore del
      // testo, quindi un predicato «ha un content non vuoto» lo conta come
      // inchiostro — 22 136 occorrenze su 34 848, cioe' il censimento di se'
      // stesso. Inchiostro = c'e' un GLIFO non bianco; fondo, bordo e ombra
      // dipingono solo su una scatola di area non nulla.
      const nudo = cont.replace(/^["']|["']$/g, '')
      const glifo = /open-quote|close-quote/.test(cont) || (tipoCont !== 'vuoto' && nudo.trim() !== '')
      const areaZero = parseFloat(w) === 0 || parseFloat(h) === 0
      const inchiostro = glifo
      const dip = glifo || ((fondo || bordo || ombra) && !areaZero)
      const firma = [
        pz, tipoCont, dip ? 'dipinge' : 'gancio',
        s.position, `${w}x${h}`,
        fondo ? 'bg=' + (s.backgroundImage !== 'none' ? 'img' : hex(s.backgroundColor)) : '',
        bordo ? 'bd=' + parseFloat(s.borderTopWidth) + '/' + parseFloat(s.borderRightWidth) + '/' + parseFloat(s.borderBottomWidth) + '/' + parseFloat(s.borderLeftWidth) + ':' + hex(s.borderTopColor || s.borderLeftColor) : '',
        inchiostro ? 'txt=' + hex(s.color) + ' ' + parseFloat(s.fontSize) + '/' + s.lineHeight : '',
        s.borderRadius && s.borderRadius !== '0px' ? 'r=' + s.borderRadius : '',
        ombra ? 'sh' : '',
        s.transform && s.transform !== 'none' ? 'tr' : ''
      ].filter(Boolean).join(' | ')
      const d = (out[firma] = out[firma] || { pz, tipoCont, dipinge: dip, firma, n: 0, contenuti: [], esempi: [] })
      d.n++
      if (d.esempi.length < 6 && !d.esempi.includes(sel(e))) d.esempi.push(sel(e))
      if (tipoCont !== 'vuoto' && d.contenuti.length < 4 && !d.contenuti.includes(cont)) d.contenuti.push(cont.slice(0, 24))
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
    const d = (tot[k] = tot[k] || { ...v, n: 0, pagine: {}, larghezze: {}, esempi: [], contenuti: [] })
    d.n += v.n
    d.pagine[pagina] = (d.pagine[pagina] || 0) + v.n
    d.larghezze[larghezza] = (d.larghezze[larghezza] || 0) + v.n
    for (const e of v.esempi) if (d.esempi.length < 10 && !d.esempi.includes(e)) d.esempi.push(e)
    for (const c of v.contenuti) if (d.contenuti.length < 6 && !d.contenuti.includes(c)) d.contenuti.push(c)
  }
}
const saltate = [], artefatti = []
try {
  for (const [nome, path] of pagine) {
    const slug = `__ps_${nome.replace(/[^a-z0-9]/gi, '_')}.html`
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
const dip = righe.filter(r => r.dipinge)
console.log('firme=' + righe.length + '  occorrenze=' + righe.reduce((s, r) => s + r.n, 0) +
  '  ·  che DIPINGONO: ' + dip.length + ' firme (' + dip.reduce((s, r) => s + r.n, 0) + ')')
if (saltate.length) console.log('\n⚠ SALTATE: ' + saltate.length + '\n' + saltate.slice(0, 8).join('\n'))
