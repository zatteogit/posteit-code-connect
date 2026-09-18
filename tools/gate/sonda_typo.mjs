// CENSIMENTO DELLA TIPOGRAFIA — quali combinazioni il kit RENDE davvero.
//
// PERCHE' ESISTE. Terza delle quattro sezioni «di misura» di Foundations mai
// confrontate col DOM (§91-d). Come per le spaziature la domanda e' un JOIN e
// non un inventario, ma l'unita' e' diversa: **la tipografia non e' un numero,
// e' una COMBINAZIONE** — famiglia + corpo + interlinea + peso. Un censimento
// dei soli `font-size` risponde a una domanda che il sistema non pone, perche'
// uno stile di testo lega tutti e quattro insieme.
//
// LE CINQUE DISTINZIONI CHE CAMBIANO IL RISULTATO
//   1. ⚠⚠ `getComputedStyle` DA' UN `font-size` A OGNI ELEMENTO, ANCHE A UN DIV
//      VUOTO. Contare tutti gli elementi significa censire il DOM, non la
//      tipografia: su una pagina ci sono migliaia di contenitori che ereditano
//      16/24 e non scrivono una lettera. Il predicato e' **ha almeno un nodo di
//      testo figlio DIRETTO con contenuto non bianco**, cioe' e' l'elemento che
//      dipinge i glifi. E' la stessa domanda di «questo nodo DIPINGE?».
//   2. `line-height: normal` NON E' UN NUMERO: e' derivata dal font (~1,2×), e
//      in Figma si esprime con `AUTO`. Categoria a parte, non un valore.
//   3. IL TESTO `sr-only` E' RESO ma non si VEDE (1×1 ritagliato): esiste per lo
//      screen reader e la sua tipografia non e' una decisione di disegno.
//   4. IL REM ARROTONDATO va ripiegato sull'intero (regola non negoziabile), o
//      la stessa quantita' esce come due firme.
//   5. IL PESO che il DOM riporta e' quello RISOLTO (400/600/700): un `bold`
//      nominale su un font che non ha quel taglio rende comunque il numero, e
//      la coppia (famiglia, peso) e' cio' che Figma chiama `fontName.style`.
//
// USO
//   node tools/gate/sonda_typo.mjs [--larghezze=414,768,1024,1334] [--pagine=home]
import { readFileSync, writeFileSync, unlinkSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { preparaPagina, attendiImmagini } from './eager.mjs'
import { trovaChromium } from './chromium.mjs'

const ROOT = new URL('../..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const arg = (k, d) => (process.argv.find(a => a.startsWith(`--${k}=`)) || `=${d}`).split('=').slice(1).join('=')
const PORTA = Number(arg('porta', 8277))
const LARG = arg('larghezze', '414,768,1024,1334').split(',').map(Number)
const JSONOUT = arg('json', join(ROOT, 'scratchpad', 'typo', 'censimento-kit.json'))
const SOLO = arg('pagine', '').split(',').filter(Boolean)

const pagine = readFileSync(join(ROOT, 'scratchpad', 'pagine.tsv'), 'utf8').trim().split('\n')
  .map(r => r.split('\t')).filter(([n]) => !SOLO.length || SOLO.includes(n))

const RACCOGLI = () => {
  const r3 = n => Math.round(n * 1000) / 1000
  const piega = v => { const i = Math.round(v); return (i !== 0 && Math.abs(v - i) <= 0.02) ? i : v }
  const cls = e => { const c = e.className; return String(c && c.baseVal !== undefined ? c.baseVal : c || '').trim() }
  const sel = e => e.tagName.toLowerCase() + (cls(e) ? '.' + cls(e).split(/\s+/).slice(0, 2).join('.') : '')
  const out = {}
  for (const e of document.querySelectorAll('*')) {
    // 1. dipinge glifi? un nodo di testo figlio diretto, non bianco
    let scrive = false
    for (const n of e.childNodes) if (n.nodeType === 3 && n.nodeValue && n.nodeValue.trim()) { scrive = true; break }
    if (!scrive) continue
    const s = getComputedStyle(e)
    if (s.display === 'none' || s.visibility === 'hidden') continue
    const b = e.getBoundingClientRect()
    if (!b.width && !b.height) continue
    // 3. sr-only: reso ma non visibile
    const srClass = /(^|\s)(sr-only|sr-xs-only|sr-sm-only|sr-md-only|sr-lg-only)(\s|$)/.test(cls(e))
    const ritagliato = (b.width <= 1 || b.height <= 1) && s.overflow !== 'visible'
    const cat = (srClass || ritagliato) ? 'sr-only' : 'visibile'
    const fam = (s.fontFamily || '').split(',')[0].replace(/["']/g, '').trim()
    const size = piega(parseFloat(s.fontSize))
    const lhRaw = s.lineHeight
    const lh = lhRaw === 'normal' ? 'normal' : piega(parseFloat(lhRaw))
    const peso = s.fontWeight
    const ls = piega(parseFloat(s.letterSpacing) || 0)
    const key = `${cat}|${fam}|${r3(size)}|${lh === 'normal' ? 'normal' : r3(lh)}|${peso}|${r3(ls)}`
    const d = (out[key] = out[key] || { cat, fam, size: r3(size), lh: lh === 'normal' ? 'normal' : r3(lh), peso, ls: r3(ls), n: 0, esempi: [] })
    d.n++
    if (d.esempi.length < 6) { const x = sel(e); if (!d.esempi.includes(x)) d.esempi.push(x) }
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
    const slug = `__typo_${nome.replace(/[^a-z0-9]/gi, '_')}.html`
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
console.log('firme=' + righe.length + '  elementi=' + righe.reduce((s, r) => s + r.n, 0))
if (saltate.length) console.log('\n⚠ SALTATE: ' + saltate.length + '\n' + saltate.slice(0, 8).join('\n'))
