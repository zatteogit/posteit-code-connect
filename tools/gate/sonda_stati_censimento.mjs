// CENSIMENTO DEGLI STATI D'INTERAZIONE — che cosa il kit dipinge solo su
// :hover, :focus, :active, e quali di quelle regole NESSUNA pagina esercita.
//
// PERCHE' ESISTE. E' l'ultima riga del perimetro che RESIDUI §103-d dichiarava.
// Il giro 375 (colori) e il 376 (pseudo-elementi) misurano il kit A RIPOSO:
// la freccia del popover non compare fra le 113 firme che dipingono perche' il
// popover esiste solo da interazione. Questo censimento misura quella classe.
//
// ⚠ NON E' `sonda_stati.mjs`, E NON LO SOSTITUISCE. Quella risponde su UN
// selettore che tu sospetti, con il controllo positivo e le due misure
// dell'hover (forzato e mouse vero): e' lo strumento del caso singolo. Questa
// risponde «che cosa c'e'», e per farlo deve rinunciare al mouse vero (che sotto
// la piega misurerebbe un altro elemento) e al per-pagina. Le tre lezioni
// codificate in `sonda_stati.mjs` restano e sono ripetute qui: forzato come
// primario, focus da TASTIERA (`core.css:1367-1400` e' `:focus:not(.focus-mouse)`,
// e `.focus-mouse` la mette il JS al focusin dopo un mousedown), controllo
// positivo obbligatorio o la sonda si RIFIUTA.
//
// LE QUATTRO DECISIONI DI PREDICATO
//
//   1. ⚠ IL LATO SINISTRO DEL JOIN E' L'INSIEME DICHIARATO DAL CSS, non un elenco
//      di tag che sembrano interattivi. Si leggono i `document.styleSheets` —
//      cioe' i fogli che la pagina INCLUDE davvero, non `core.css` sul disco — e
//      si tengono tutti i selettori che contengono `:hover`, `:focus`,
//      `:focus-visible`, `:focus-within` o `:active`. Il selettore BASE e' quello
//      con la pseudo-classe rimossa: e' lui che si interroga nel DOM.
//
//   2. DUE PASSATE, PERCHE' SONO DUE DOMANDE. La passata A conta, su ogni pagina
//      e a due larghezze, quanti elementi ogni regola aggancia: e' la mappa di
//      ESERCIZIO, e una regola con zero agganci su 51 pagine e' la classe
//      `ctrl-btn-*` — viva nel CSS e senza nessuno che la attivi. La passata B
//      accende lo stato e misura la DIFFERENZA, e lo fa una volta per regola
//      (la prima pagina che la esercita), perche' forzare ogni elemento di ogni
//      pagina costa il prodotto e risponde alla stessa domanda.
//
//   3. SI MISURA LA DIFFERENZA, NON LO STATO. Un valore a riposo e uno a stato
//      acceso sono due letture: quella che conta e' il campo che cambia. Un
//      censimento che stampa lo stato acceso ristampa il kit.
//
//   4. LE TRANSIZIONI SI SPENGONO, o si misura un FOTOGRAMMA: tutti i valori
//      intermedi sono plausibili e nessuno e' lo stato.
//
//   5. ⚠⚠ IL NODO CHE PORTA LA PSEUDO-CLASSE E IL NODO CHE CAMBIA NON SONO LO
//      STESSO, e in questo kit e' la REGOLA, non l'eccezione (`CLAUDE.md`, Vendor
//      e stati). `.btn-primary:hover svg` chiede di accendere l'hover sul BOTTONE
//      e di misurare l'SVG: una sonda che forza e misura lo stesso nodo risponde
//      «nessun effetto» su ogni regola discendente — nella prima corsa erano
//      **77 regole esercitate senza effetto**, e le prime venticinque erano tutte
//      di questa forma. Quindi il selettore si SPEZZA in due: `forza` e' il
//      prefisso fino al compound che porta la pseudo-classe, `misura` e' il
//      selettore intero senza pseudo-classi, e il portatore si trova con
//      `closest(forza)` dal bersaglio. Dove il portatore non e' un antenato — un
//      combinatore di FRATELLO, `a:hover + span` — la sonda lo DICHIARA invece di
//      rispondere zero.
//
// USO
//   node tools/gate/sonda_stati_censimento.mjs [--larghezze=414,1334] [--pagine=home]
import { readFileSync, writeFileSync, unlinkSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { preparaPagina, attendiImmagini } from './eager.mjs'
import { trovaChromium } from './chromium.mjs'

const ROOT = new URL('../..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const arg = (k, d) => (process.argv.find(a => a.startsWith(`--${k}=`)) || `=${d}`).split('=').slice(1).join('=')
const PORTA = Number(arg('porta', 8329))
const LARG = arg('larghezze', '414,1334').split(',').map(Number)
const JSONOUT = arg('json', join(ROOT, 'scratchpad', 'stati', 'censimento-kit.json'))
const SOLO = arg('pagine', '').split(',').filter(Boolean)
const CONTROLLO = arg('controllo', '.list-arrow li a')

const pagine = readFileSync(join(ROOT, 'scratchpad', 'pagine.tsv'), 'utf8').trim().split('\n')
  .map(r => r.split('\t')).filter(([n]) => !SOLO.length || SOLO.includes(n))

// I campi che si confrontano. Non c'e' `width`/`height` sull'elemento: uno stato
// che muove il layout sarebbe un difetto del kit, e il file ne conosce uno solo
// (`.form-control:focus`, che NON lo muove perche' e' border-box).
const CAMPI = ['color', 'backgroundColor', 'backgroundImage', 'borderTopColor', 'borderTopWidth',
  'borderBottomColor', 'borderBottomWidth', 'borderLeftColor', 'borderLeftWidth', 'borderRightColor',
  'borderRightWidth', 'outlineColor', 'outlineWidth', 'outlineStyle', 'outlineOffset',
  'textDecorationLine', 'textDecorationColor', 'boxShadow', 'opacity', 'transform', 'visibility',
  'fill', 'stroke', 'filter', 'borderTopLeftRadius', 'content', 'width', 'height']

// --- passata A: le regole dichiarate dai fogli INCLUSI, e quanti elementi agganciano
const REGOLE = () => {
  const PC = /:(hover|focus-visible|focus-within|focus|active)\b/
  const PCg = /:(hover|focus-visible|focus-within|focus|active)\b/g
  const out = []
  const visti = new Set()
  for (const fg of document.styleSheets) {
    let regole
    try { regole = fg.cssRules } catch (e) { out.push({ err: 'cross-origin', href: fg.href }); continue }
    // ⚠ `if (r.cssRules) { scendi; continue }` PER DISTINGUERE UN @media DA UNA
    // REGOLA NORMALE NON DISCRIMINA PIU': da quando Chrome supporta il CSS
    // annidato, CSSStyleRule implementa CSSGroupingRule e porta un `cssRules`
    // VUOTO. Scritto in quell'ordine, il ramo del `continue` prende OGNI regola e
    // `selectorText` non viene mai letto: 1575 regole di `core.min.css` e ZERO
    // selettori con `:hover`, mentre il controllo positivo si muoveva. Si guarda
    // PRIMA il selettore, e si scende solo dove ci sono figli DAVVERO.
    const scendi = rs => {
      for (const r of rs) {
        if (r.cssRules && r.cssRules.length) scendi(r.cssRules)   // @media, @supports, annidato
        const sel = r.selectorText
        if (!sel || !PC.test(sel)) continue
        // ⚠ UNA LISTA DI SELETTORI NON SI SPEZZA SU `,`: `:not(a, .b)`, `:is()`,
        // `:where()` e `:has()` ne contengono, e lo split produce `a:not(` —
        // una stringa non bilanciata che `querySelectorAll` rifiuta. Si spezza
        // sulle virgole di LIVELLO ZERO.
        const pezzi = []
        { let liv = 0, da = 0
          for (let k = 0; k < sel.length; k++) {
            const ch = sel[k]
            if (ch === '(') liv++
            else if (ch === ')') liv--
            else if (ch === ',' && liv === 0) { pezzi.push(sel.slice(da, k)); da = k + 1 }
          }
          pezzi.push(sel.slice(da)) }
        for (const pezzo of pezzi) {
          const s = pezzo.trim()
          if (!PC.test(s)) continue
          if (visti.has(s)) continue
          visti.add(s)
          const m = PC.exec(s)
          // togliere una pseudo-classe da DENTRO una funzionale lascia la virgola:
          // `a:not(:hover, .x)` → `a:not(, .x)`, che non e' un selettore valido.
          const senza = x => x.replace(/:(hover|focus-visible|focus-within|focus|active)\b/g, '')
            .replace(/\(\s*,\s*/g, '(').replace(/,\s*\)/g, ')').replace(/,\s*,/g, ',')
            .replace(/:(not|is|where|has)\(\s*\)/g, '')
          const base = senza(s).trim() || '*'      // `:focus` da solo: il bersaglio e' universale
          // ⚠ LA PSEUDO-CLASSE PUO' STARE DENTRO UN `:not(...)`, e allora NON e' lo
          // stato da accendere: `a:not(:hover)` e' una regola di RIPOSO. Quindi la
          // si cerca a LIVELLO ZERO di parentesi, scandendo dall'inizio; e il
          // prefisso finisce al primo combinatore, anche lui a livello zero,
          // perche' `:not(a > b)` ne contiene.
          let liv = 0, idxPC = -1
          for (let k = 0; k < s.length; k++) {
            const ch = s[k]
            if (ch === '(') liv++
            else if (ch === ')') liv--
            else if (liv === 0 && ch === ':' && /^:(hover|focus-visible|focus-within|focus|active)\b/.test(s.slice(k))) { idxPC = k; break }
          }
          if (idxPC < 0) {
            out.push({ sel: s, stato: m[1], base, forza: null, stati: [], dentroNot: true,
              foglio: (fg.href || '(inline)').replace(/^.*\//, '') })
            continue
          }
          let fine = s.length
          liv = 0
          for (let k = idxPC; k < s.length; k++) {
            const ch = s[k]
            if (ch === '(') liv++
            else if (ch === ')') liv--
            else if (liv === 0 && (ch === ' ' || ch === '>' || ch === '+' || ch === '~')) { fine = k; break }
          }
          const forza = senza(s.slice(0, fine)).trim() || '*'
          const stati = [...new Set((s.slice(0, fine).match(PCg) || []).map(x => x.slice(1)))]
          out.push({ sel: s, stato: m[1], base, forza, stati, discendente: forza !== base,
            foglio: (fg.href || '(inline)').replace(/^.*\//, '') })
        }
      }
    }
    scendi(regole)
  }
  // quanti elementi aggancia il selettore BASE, e il primo indice utile
  for (const r of out) {
    if (!r.base) continue
    try {
      const n = document.querySelectorAll(r.base)
      r.n = n.length
      r.primo = -1
      for (let i = 0; i < n.length; i++) {
        const s = getComputedStyle(n[i])
        if (s.display === 'none' || s.visibility === 'hidden') continue
        const b = n[i].getBoundingClientRect()
        if (!b.width && !b.height) continue
        r.primo = i; r.esempio = n[i].tagName.toLowerCase() +
          (n[i].className && typeof n[i].className === 'string' ? '.' + n[i].className.trim().split(/\s+/).slice(0, 2).join('.') : '')
        break
      }
    } catch (e) { r.n = -1; r.err = 'selettore non valido' }
  }
  return out
}

const LEGGI = ([base, i, campi]) => {
  const n = document.querySelectorAll(base)[i]
  if (!n) return null
  const uno = ps => { const s = getComputedStyle(n, ps || null); const o = {}; for (const k of campi) o[k] = s[k]; return o }
  return { self: uno(null), before: uno('::before'), after: uno('::after') }
}

const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })

const regole = {}          // sel -> { stato, base, foglio, pagine:{}, effetto, misuratoSu }
const saltate = [], artefatti = []
let controlloOk = null

const diff = (a, c) => {
  const d = {}
  for (const parte of ['self', 'before', 'after']) {
    for (const k of Object.keys(a[parte])) {
      if (a[parte][k] !== c[parte][k]) d[(parte === 'self' ? '' : parte + '.') + k] = a[parte][k] + ' → ' + c[parte][k]
    }
  }
  return d
}

try {
  for (const [nome, path] of pagine) {
    const slug = `__st_${nome.replace(/[^a-z0-9]/gi, '_')}.html`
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

        const rs = await pg.evaluate(REGOLE)
        const cdp = await pg.context().newCDPSession(pg)
        await cdp.send('DOM.enable'); await cdp.send('CSS.enable')
        const { root } = await cdp.send('DOM.getDocument', { depth: -1 })

        // CONTROLLO POSITIVO, una volta sola: `.list-arrow li a` da #0047BB a #4270E4
        if (controlloOk === null) {
          const n = await pg.evaluate(s => document.querySelectorAll(s).length, CONTROLLO)
          if (n) {
            const prima = await pg.evaluate(LEGGI, [CONTROLLO, 0, ['color']])
            const { nodeIds } = await cdp.send('DOM.querySelectorAll', { nodeId: root.nodeId, selector: CONTROLLO })
            if (nodeIds.length) {
              await cdp.send('CSS.forcePseudoState', { nodeId: nodeIds[0], forcedPseudoClasses: ['hover'] })
              const dopo = await pg.evaluate(LEGGI, [CONTROLLO, 0, ['color']])
              await cdp.send('CSS.forcePseudoState', { nodeId: nodeIds[0], forcedPseudoClasses: [] })
              controlloOk = prima.self.color !== dopo.self.color
              process.stderr.write(`· controllo su ${nome}@${L}: ${prima.self.color} → ${dopo.self.color} ${controlloOk ? 'OK' : 'FERMO'}\n`)
            }
          }
        }

        for (const r of rs) {
          if (r.err && !r.sel) { saltate.push(`${nome}: foglio ${r.href} ${r.err}`); continue }
          if (!r.sel) continue
          const d = (regole[r.sel] = regole[r.sel] || { stato: r.stato, base: r.base, foglio: r.foglio, pagine: {}, effetto: null, misuratoSu: null })
          if (r.n > 0) d.pagine[nome] = Math.max(d.pagine[nome] || 0, r.n)
          if (r.err) d.err = r.err
          if (r.esempio && !d.esempio) d.esempio = r.esempio
          // passata B: una volta per regola, sulla prima pagina che la esercita
          if (d.effetto !== null || r.primo < 0) continue
          if (r.dentroNot) { d.effetto = {}; d.notaB = 'pseudo-classe dentro :not() — e una regola di RIPOSO'; continue }
          // si MARCA il portatore, che puo' essere un antenato del bersaglio
          const segna = await pg.evaluate(([mis, forza, i]) => {
            for (const e of document.querySelectorAll('[data-sonda-forza]')) e.removeAttribute('data-sonda-forza')
            const t = document.querySelectorAll(mis)[i]; if (!t) return { err: 'bersaglio assente' }
            let p = null
            try { p = t.closest(forza) } catch (x) { return { err: 'selettore di forzatura non valido' } }
            if (!p) return { err: 'portatore non e un antenato' }
            p.setAttribute('data-sonda-forza', '1')
            return { stesso: p === t, portatore: p.tagName.toLowerCase() }
          }, [r.base, r.forza, r.primo])
          if (segna.err) { d.effetto = {}; d.misuratoSu = `${nome}@${L}`; d.notaB = segna.err; continue }
          let ids
          try { ids = (await cdp.send('DOM.querySelectorAll', { nodeId: root.nodeId, selector: '[data-sonda-forza]' })).nodeIds }
          catch (e) { d.effetto = {}; d.misuratoSu = `${nome}@${L}`; d.notaB = 'CDP non risolve il portatore'; continue }
          if (!ids || !ids.length) { d.effetto = {}; d.misuratoSu = `${nome}@${L}`; d.notaB = 'portatore non risolto da CDP'; continue }
          const prima = await pg.evaluate(LEGGI, [r.base, r.primo, CAMPI])
          if (!prima) continue
          const soloFuoco = r.stati.every(x => x.startsWith('focus'))
          let dopo
          if (soloFuoco) {
            // il focus del kit e' SOLO DA TASTIERA: `el.focus()` non genera mousedown.
            // Si mette il fuoco sul PORTATORE, non sul bersaglio.
            await pg.evaluate(() => { const e = document.querySelector('[data-sonda-forza]'); try { e.focus() } catch (x) {} })
            dopo = await pg.evaluate(LEGGI, [r.base, r.primo, CAMPI])
            await pg.evaluate(() => { try { document.activeElement.blur() } catch (x) {} })
          } else {
            await cdp.send('CSS.forcePseudoState', { nodeId: ids[0], forcedPseudoClasses: r.stati })
            dopo = await pg.evaluate(LEGGI, [r.base, r.primo, CAMPI])
            await cdp.send('CSS.forcePseudoState', { nodeId: ids[0], forcedPseudoClasses: [] })
          }
          d.effetto = dopo ? diff(prima, dopo) : {}
          d.misuratoSu = `${nome}@${L}`
          d.portatore = segna.stesso ? 'se stesso' : segna.portatore
          await pg.evaluate(() => { for (const e of document.querySelectorAll('[data-sonda-forza]')) e.removeAttribute('data-sonda-forza') })
        }
        await cdp.detach()
      } catch (e) { saltate.push(`${nome}@${L}: ${e.message}`) }
      await pg.close()
    }
    process.stderr.write(`· ${nome}\n`)
  }
} finally {
  await b.close(); srv.kill()
  for (const f of artefatti) { try { unlinkSync(f) } catch (e) {} }
}

if (controlloOk === false) {
  console.error('⛔ CONTROLLO POSITIVO FERMO: `' + CONTROLLO + '` non cambia colore con lo stato forzato.\n' +
    'Ogni «nessuna differenza» di questa corsa sarebbe spazzatura. Niente JSON.')
  process.exit(3)
}

const righe = Object.entries(regole).map(([sel, d]) => ({
  sel, stato: d.stato, base: d.base, foglio: d.foglio, esempio: d.esempio || null,
  pagine: Object.keys(d.pagine).length, elementi: Object.values(d.pagine).reduce((s, v) => s + v, 0),
  misuratoSu: d.misuratoSu, portatore: d.portatore || null, campi: d.effetto ? Object.keys(d.effetto).length : null,
  effetto: d.effetto, nota: d.notaB || d.err || null
})).sort((a, c) => c.pagine - a.pagine || c.elementi - a.elementi)

writeFileSync(JSONOUT, JSON.stringify({
  larghezze: LARG, pagine: pagine.length, controlloPositivo: { selettore: CONTROLLO, muove: controlloOk },
  saltate, valori: righe
}, null, 1))

const esercitate = righe.filter(r => r.pagine > 0)
const morte = righe.filter(r => r.pagine === 0)
const conEffetto = righe.filter(r => r.campi > 0)
console.log(`regole dichiarate=${righe.length}  ·  esercitate da almeno una pagina=${esercitate.length}` +
  `  ·  MAI agganciate=${morte.length}  ·  con un effetto misurato=${conEffetto.length}`)
if (saltate.length) console.log('\n⚠ SALTATE/NOTE: ' + saltate.length + '\n' + [...new Set(saltate)].slice(0, 8).join('\n'))
