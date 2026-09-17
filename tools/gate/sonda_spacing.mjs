// CENSIMENTO DELLE SPAZIATURE — quali margini, padding e gap il kit RENDE davvero.
//
// PERCHE' ESISTE, e perche' NON e' un inventario. Le sorelle `stroke` (26/08),
// `elevation` (17/09) e `radius` (17/09) si censiscono elencando: sei spessori,
// quattro ombre, sedici firme di raggio. Le spaziature no — sono decine di
// migliaia di occorrenze — quindi la domanda utile si rovescia: non «quali
// valori esistono» ma **«i valori che la tavola DICHIARA, il kit li rende?»**,
// che e' un JOIN. Questa sonda produce il lato kit del join, con la popolazione
// per valore, e lascia il confronto a `confronta.py`.
//
// LE QUATTRO DISTINZIONI CHE CAMBIANO IL RISULTATO
//   1. ⚠ IL GUTTER DELLA GRIGLIA NON STA SULLA SCALA `spacing/*`: nel file lo
//      porta la famiglia `tech/grid/*`, e nel kit e' il `padding: 0 12` di ogni
//      `.col-*` piu' il `margin: 0 -12` di ogni `.row` (piu' il gx-3 a 8). Sono
//      decine di migliaia di lati: contarli insieme al resto significa che il
//      censimento descrive Bootstrap invece del sistema. Classificati a parte,
//      **per classe dell'elemento** (row/col/gx-*), non per valore.
//   2. ⚠ UN MARGINE NEGATIVO E' UN MECCANISMO, NON UN GRADINO: `-12` e' il
//      gutter, `-32` e' la sovrapposizione di `.content-multiwrap`. La scala
//      `spacing/*` e' positiva; i negativi vanno letti come firma.
//   3. LE UTILITY `m*`/`p*` di Bootstrap SONO la scala: se un valore compare
//      solo dentro una `m-3` e mai altrove, e' un gradino usato, non un caso.
//      Si registra se l'elemento porta una classe di utility.
//   4bis. ⚠ UN `margin: auto` NON E' UNA SPAZIATURA, E `getComputedStyle` LO
//      RESTITUISCE IN PIXEL. Su `.container` centrato rende (viewport-container)/2
//      — 30 a 1024, 85 a 1334 — cioe' due numeri PLAUSIBILI su 51 pagine su 51 che
//      la prima stesura ha contato come gradini di scala. In Figma quella quantita'
//      non e' un valore ma una relazione (`primaryAxisAlignItems: CENTER`). Si
//      riconosce dalla firma — margini orizzontali simmetrici che valgono metà
//      dell'avanzo rispetto al genitore — e si classifica `centratura`.
//   4ter. ⚠ IL REM ARROTONDATO VA RIPIEGATO SULL'INTENZIONE: `0.063rem` rende
//      1,008 e l'autore voleva 1 (regola non negoziabile di CLAUDE.md). Senza il
//      ripiegamento la stessa quantita' esce come due firme — `1` e `1,008` — e
//      nessuna delle due porta la popolazione vera.
//   5. IL GAP E' UN'ALTRA PROPRIETA' e in Figma diventa `itemSpacing`: va
//      distinto, perche' un margine di coda non e' un gap (regola dei «N margini
//      di coda ripiegati in UNO stacco solo»).
//
// USO
//   node tools/gate/sonda_spacing.mjs [--larghezze=414,768,1024,1334]
//        [--pagine=home] [--json=FILE]
import { readFileSync, writeFileSync, unlinkSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { preparaPagina, attendiImmagini } from './eager.mjs'
import { trovaChromium } from './chromium.mjs'

const ROOT = new URL('../..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const arg = (k, d) => (process.argv.find(a => a.startsWith(`--${k}=`)) || `=${d}`).split('=').slice(1).join('=')
const PORTA = Number(arg('porta', 8263))
const LARG = arg('larghezze', '414,768,1024,1334').split(',').map(Number)
const JSONOUT = arg('json', join(ROOT, 'scratchpad', 'spacing', 'censimento-kit.json'))
const SOLO = arg('pagine', '').split(',').filter(Boolean)

const pagine = readFileSync(join(ROOT, 'scratchpad', 'pagine.tsv'), 'utf8').trim().split('\n')
  .map(r => r.split('\t')).filter(([n]) => !SOLO.length || SOLO.includes(n))

const RACCOGLI = () => {
  const r3 = n => Math.round(n * 1000) / 1000
  const cls = e => { const c = e.className; return String(c && c.baseVal !== undefined ? c.baseVal : c || '').trim() }
  const sel = e => e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + (cls(e) ? '.' + cls(e).split(/\s+/).slice(0, 3).join('.') : '')
  const RXGRID = /^(row|col-(xs|sm|md|lg)-\d+|col-\d+|col)$|^col-(xs|sm|md|lg)-(push|pull|offset)-\d+$/
  const RXUTIL = /^[mp][tbsexy]?-(sm-|md-|lg-)?\d+$/
  // ripiega il rem arrotondato sull'intero: 1.008 -> 1, 3.008 -> 3, 7.008 -> 7.
  // Il discriminante e' aritmetico (CLAUDE.md): se il rem esatto per quel pixel e'
  // piu' semplice di quello scritto, il valore scritto e' un arrotondamento.
  const piega = v => { const i = Math.round(v); return (i !== 0 && Math.abs(v - i) <= 0.02) ? i : v }
  const out = {}
  const add = (fam, val0, cat, s, util) => {
    const val = piega(val0)
    const key = `${fam}|${r3(val)}|${cat}`
    const d = (out[key] = out[key] || { fam, val: r3(val), cat, n: 0, conUtility: 0, esempi: [] })
    d.n++
    if (util) d.conUtility++
    if (d.esempi.length < 6 && !d.esempi.includes(s)) d.esempi.push(s)
  }
  for (const e of document.querySelectorAll('*')) {
    const s = getComputedStyle(e)
    if (s.display === 'none' || s.visibility === 'hidden') continue
    const b = e.getBoundingClientRect()
    if (!b.width && !b.height) continue
    const classi = cls(e).split(/\s+/).filter(Boolean)
    const griglia = classi.some(c => RXGRID.test(c))
    const gx = classi.some(c => /^gx-\d+$/.test(c)) || !!e.closest('[class*="gx-"]')
    const util = classi.some(c => RXUTIL.test(c))
    // firma del `margin: auto`: orizzontali simmetrici e pari a metà dell'avanzo
    const ml = parseFloat(s.marginLeft), mr = parseFloat(s.marginRight)
    let centrato = false
    if (ml > 0 && Math.abs(ml - mr) < 0.51 && e.parentElement) {
      const pb = e.parentElement.getBoundingClientRect()
      const ps = getComputedStyle(e.parentElement)
      const dispo = pb.width - parseFloat(ps.paddingLeft) - parseFloat(ps.paddingRight)
      if (Math.abs(ml - (dispo - b.width) / 2) < 1.01) centrato = true
    }
    for (const lato of ['Top', 'Right', 'Bottom', 'Left']) {
      for (const p of ['margin', 'padding']) {
        const v = parseFloat(s[p + lato])
        if (!v) continue                                   // 0 e NaN fuori
        const orizz = lato === 'Right' || lato === 'Left'
        let cat = 'scala'
        if (p === 'margin' && orizz && centrato) cat = 'centratura'
        else if (griglia && orizz) cat = gx ? 'griglia-gx' : 'griglia'
        else if (v < 0) cat = 'negativo'
        add(p, v, cat, sel(e), util)
      }
    }
    for (const g of ['rowGap', 'columnGap']) {
      const v = parseFloat(s[g])
      if (!v) continue
      add('gap', v, griglia ? 'griglia' : 'scala', sel(e), util)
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
    const d = (tot[k] = tot[k] || { fam: v.fam, val: v.val, cat: v.cat, n: 0, conUtility: 0, pagine: {}, larghezze: {}, esempi: [] })
    d.n += v.n; d.conUtility += v.conUtility
    d.pagine[pagina] = (d.pagine[pagina] || 0) + v.n
    d.larghezze[larghezza] = (d.larghezze[larghezza] || 0) + v.n
    for (const e of v.esempi) if (d.esempi.length < 10 && !d.esempi.includes(e)) d.esempi.push(e)
  }
}
const saltate = [], artefatti = []
try {
  for (const [nome, path] of pagine) {
    const slug = `__spacing_${nome.replace(/[^a-z0-9]/gi, '_')}.html`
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
  for (const f of artefatti) { try { unlinkSync(f) } catch (e) {} }
}

const righe = Object.values(tot).sort((a, c) => a.fam.localeCompare(c.fam) || a.val - c.val)
  .map(r => ({ ...r, pagine: Object.keys(r.pagine).length }))
writeFileSync(JSONOUT, JSON.stringify({ larghezze: LARG, pagine: pagine.length, saltate, valori: righe }, null, 1))
console.log('firme=' + righe.length + '  lati=' + righe.reduce((s, r) => s + r.n, 0))
if (saltate.length) console.log('\n⚠ SALTATE: ' + saltate.length + '\n' + saltate.slice(0, 8).join('\n'))
