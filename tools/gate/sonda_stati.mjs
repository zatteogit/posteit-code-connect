// SONDA DEGLI STATI D'INTERAZIONE — hover, focus (tastiera), active, su un
// selettore del kit, a N larghezze, con CONTROLLO POSITIVO obbligatorio.
//
// PERCHE' ESISTE. Il censimento del 20/08
// (`scratchpad/censimento-stati-nascosti.md`) ha misurato 422 regole
// d'interazione con una sonda usa-e-getta e ha chiuso dichiarandolo:
// «⚠ Non e' stata committata: se il ciclo vorra' un cancello sugli stati, va
// scritta come strumento in `tools/gate/`, non riscritta ogni volta — una sonda
// parallela e' un secondo protocollo che diverge in silenzio dal primo.»
// Questo file e' quella riga eseguita.
//
// LE TRE COSE CHE UNA SONDA INGENUA SBAGLIA, e che qui sono nel codice:
//
//   1. I DUE MECCANISMI DELL'HOVER RISPONDONO A DUE DOMANDE DIVERSE, e vanno
//      misurati tutti e due. `CSS.forcePseudoState(['hover'])` accende
//      l'elemento CHE HAI CHIESTO; il mouse vero accende l'elemento CHE STA
//      SOPRA — e in questo kit sono spesso due cose diverse, perche'
//      `.stretched-link::after` copre l'intera card e intercetta il puntatore.
//      ⚠ Correzione al censimento del 20/08, che aveva scritto «forcePseudoState
//      basta per :focus, non per :hover»: misurato, `forcePseudoState` muove
//      `.list-arrow li a` da #0047BB a #4270E4 esattamente come il mouse. A non
//      funzionare col mouse era il CONTROLLO, perche' stava sotto un overlay —
//      cioe' il negativo era del trasporto, non del meccanismo.
//      Il forzato e' anche l'unico dei due che funziona SOTTO LA PIEGA: il mouse
//      si muove in coordinate di viewport e il protocollo vieta lo scroll,
//      quindi su un elemento a y=3000 il mouse misurerebbe un'altra cosa senza
//      fallire. Qui `hover` = forzato (primario), `hoverMouse` = mouse vero dove
//      l'elemento e' raggiungibile, e la loro DIFFERENZA e' un dato: dice che
//      qualcosa e' dipinto sopra.
//
//   2. Il focus del kit e' SOLO DA TASTIERA. Ogni selettore di `core.css`
//      1367-1400 e' `:focus:not(.focus-mouse)`, e `.focus-mouse` la mette il JS
//      sull'elemento stesso al `focusin` che segue un `mousedown`
//      (`utilita.js:694-700`). Quindi il focus si accende con `el.focus()` da
//      script — che non genera mousedown — e MAI cliccando. Chi modella «focus»
//      copiando il click non vede nulla.
//
//   3. Il CONTROLLO POSITIVO e' obbligatorio, ed e' quello che rende falsificabile
//      ogni negativo del rapporto. `.list-arrow li a` passa da #0047BB a #4270E4
//      col mouse vero: se NON si muove, il meccanismo non e' attivo e tutti i
//      «nessuna differenza» di quel giro sono spazzatura. La sonda si RIFIUTA
//      (uscita 3), non riporta un numero plausibile.
//
// PROTOCOLLO DI MISURA: lo stesso di `sonda_dom.mjs` (loading=eager prima del
// parse, niente scroll, carosello fermo, transizioni spente DOPO il carosello).
// Le transizioni vanno spente perche' una transizione fa misurare un fotogramma:
// tutti i valori intermedi sono plausibili e nessuno e' lo stato.
//
// USO:
//   node tools/gate/sonda_stati.mjs --pagina=brand --sel='.keybtn' \
//        --stili=color,textDecorationLine --pseudo=::after --larghezze=1334
//   node tools/gate/sonda_stati.mjs --pagina=conti --sel='.link-lever' --json=out.json
//   node tools/gate/sonda_stati.mjs --pagina=brand --sel='.keybtn-wrap' --su='.keybtn' --pseudo=::after
//   ... --controllo='.list-arrow li a'   (default)
//   ... --senza-controllo                 (solo se la pagina non ne ha uno: lo DICHIARA)
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { preparaPagina, attendiImmagini } from './eager.mjs'
import { trovaChromium } from './chromium.mjs'

const ROOT = new URL('../..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const arg = (k, d) => (process.argv.find(a => a.startsWith(`--${k}=`)) || `=${d}`).split('=').slice(1).join('=')
const flag = k => process.argv.includes(`--${k}`)
const PORTA = Number(arg('porta', 8196))
const PAGINA = arg('pagina', '')
const LARG = arg('larghezze', '414,768,1024,1334').split(',').map(Number)
const SEL = arg('sel', '').split('|@|').filter(Boolean)
const PSEUDO = arg('pseudo', '').split(',').filter(Boolean)   // es. ::after,::before
const CONTROLLO = arg('controllo', '.list-arrow li a')
// `--su=<selettore>`: lo stato si accende su un ANTENATO e si misura sul figlio.
// Serve piu' spesso di quanto sembri, perche' in questo kit la regola tipica e'
// `.keybtn:hover .keybtn-wrap::after` o
// `.navbar-object:hover span:nth-child(2)::after`: il nodo che porta la
// pseudo-classe e il nodo che cambia NON sono lo stesso. Forzare `:hover` sul
// nodo misurato in quei casi restituisce «nessuna differenza» — un negativo
// falso che nessuna rilettura del rapporto smaschera.
const SU = arg('su', '')
const SENZA_CONTROLLO = flag('senza-controllo')
const JSONOUT = arg('json', '')
// Proprieta' misurate sempre: sono quelle in cui il kit esprime i suoi stati
// (la palette #0047BB / #4270E4 / #00297A, il ring #E47701, l'underline) piu'
// le quattro che dicono se lo stato SPOSTA IL LAYOUT — che e' la distinzione
// operativa del censimento fra `GEO` e `col`.
const BASE = ['color', 'backgroundColor', 'borderBottomWidth', 'borderBottomColor', 'borderTopWidth',
  'borderRadius', 'outlineWidth', 'outlineColor', 'outlineOffset', 'outlineStyle',
  'textDecorationLine', 'opacity', 'zIndex', 'fontSize', 'lineHeight', 'transform', 'visibility']
const STILI = [...new Set([...BASE, ...arg('stili', '').split(',').filter(Boolean)])]

// `--percorso=/pages/...`: misura una pagina che NON sta in `scratchpad/pagine.tsv`.
// Quel file elenca le 50 pagine di PRODUZIONE, ed e' la base del ciclo per
// schermata; ma la direttiva del 04/08 dice che «tutto cio' che il kit rende,
// demo comprese, va in Figma nella forma corretta», e ci sono famiglie —
// le chip `.switch/.lever`, `file-upload`, `Modal` — la cui unica resa sta su
// una pagina di galleria. Senza questa opzione quelle famiglie non sono
// misurabili con lo strumento, e chi le verifica ripiega sulla LETTURA del CSS:
// che dice cosa e' POSSIBILE, non cosa il kit RENDE.
const PERCORSO = arg('percorso', '')

if ((!PAGINA && !PERCORSO) || !SEL.length) {
  console.error("USO: --pagina=slug|--percorso=/pages/... --sel='.classe' [--pseudo=::after] [--stili=...] [--larghezze=...]")
  process.exit(2)
}

let sorgente = PERCORSO
if (!sorgente) {
  const riga = readFileSync(join(ROOT, 'scratchpad', 'pagine.tsv'), 'utf8').trim().split('\n')
    .map(r => r.split('\t')).find(([n]) => n === PAGINA)
  if (!riga) throw new Error(`pagina «${PAGINA}» assente da scratchpad/pagine.tsv (per una demo usa --percorso=)`)
  sorgente = riga[1]
}
const nome = PAGINA || sorgente.replace(/^.*\//, '').replace(/\.s?html$/, '')
const slug = `__stati_${nome.replace(/[^a-z0-9]/gi, '_')}.html`
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), sorgente, slug], { cwd: ROOT })

const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })

// Legge gli stili di UN elemento (indice `i` del selettore) e dei suoi pseudo.
const LEGGI = ([sel, i, stili, pseudo]) => {
  const n = document.querySelectorAll(sel)[i]
  if (!n) return null
  const r2 = v => Math.round(v * 100) / 100
  const box = n.getBoundingClientRect()
  const uno = ps => {
    const s = getComputedStyle(n, ps || null); const o = {}
    for (const k of stili) o[k] = s[k]
    if (ps) { o.width = s.width; o.height = s.height; o.content = s.content }
    return o
  }
  const o = { w: r2(box.width), h: r2(box.height), x: r2(box.x), y: r2(box.y), self: uno(null) }
  for (const ps of pseudo) o[ps] = uno(ps)
  return o
}

const esito = {}
let esitoControllo = null

for (const L of LARG) {
  const pg = await b.newPage({ viewport: { width: L, height: 1000 }, deviceScaleFactor: 1 })
  await preparaPagina(pg)
  await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 45000 })
  const zero = await attendiImmagini(pg)
  if (zero.length) process.stderr.write(`⚠ ${PAGINA}@${L}: ${zero.length} immagini a 0x0\n`)

  // carosello fermo PRIMA di spegnere le transizioni (slick torna alla slide 0
  // ascoltando la fine della transizione: spegnendole prima, non ci torna mai)
  await pg.evaluate(async () => {
    const $ = window.jQuery || window.$; if (!$) return
    const el = $('.slick-initialized'); if (!el.length) return
    for (let g = 0; g < 8; g++) {
      el.each(function () { try { $(this).slick('slickPause'); $(this).slick('slickGoTo', 0, true) } catch (e) {} })
      await new Promise(r => setTimeout(r, 300))
    }
  })
  await pg.addStyleTag({ content: '*,*::before,*::after{animation:none!important;transition:none!important}' })
  await pg.waitForTimeout(300)

  const cdp = await pg.context().newCDPSession(pg)
  await cdp.send('DOM.enable'); await cdp.send('CSS.enable')
  const { root } = await cdp.send('DOM.getDocument')

  // --- misura di un selettore in quattro regimi ---
  const misura = async (sel) => {
    const n = await pg.evaluate(s => document.querySelectorAll(s).length, sel)
    if (!n) return { nessuno: true }     // un selettore che non trova nulla e' un DATO
    const out = []
    for (let i = 0; i < Math.min(n, 4); i++) {
      const riposo = await pg.evaluate(LEGGI, [sel, i, STILI, PSEUDO])
      if (!riposo || (riposo.w === 0 && riposo.h === 0)) { out.push({ i, nonReso: true, riposo }); continue }

      // Il nodo su cui si FORZA lo stato: l'elemento stesso, oppure il primo
      // antenato che combacia con `--su`. Lo si marca con un attributo per
      // poterlo ripescare da CDP senza dover ricostruire la discendenza.
      const marcato = await pg.evaluate(([s, j, su]) => {
        const e = document.querySelectorAll(s)[j]; if (!e) return null
        const t = su ? e.closest(su) : e; if (!t) return null
        t.setAttribute('data-sonda-su', String(j)); return true
      }, [sel, i, SU])
      const selForza = marcato ? `[data-sonda-su="${i}"]` : sel
      const idxForza = marcato ? 0 : i
      const rif = async (pseudo) => {
        const { nodeIds } = await cdp.send('DOM.querySelectorAll', { nodeId: root.nodeId, selector: selForza })
        if (!nodeIds[idxForza]) return null
        await cdp.send('CSS.forcePseudoState', { nodeId: nodeIds[idxForza], forcedPseudoClasses: pseudo })
        const v = await pg.evaluate(LEGGI, [sel, i, STILI, PSEUDO])
        await cdp.send('CSS.forcePseudoState', { nodeId: nodeIds[idxForza], forcedPseudoClasses: [] })
        return v
      }

      // HOVER — primario: forzato sul nodo che porta lo stato
      const hover = await rif(['hover'])
      // HOVER — secondario: mouse vero, SOLO se il centro cade nel viewport.
      // Fuori dal viewport non si finge: si dichiara `fuoriViewport`.
      const cx = riposo.x + riposo.w / 2, cy = riposo.y + riposo.h / 2
      let hoverMouse = null
      if (cy >= 0 && cy <= 995 && cx >= 0 && cx <= L) {
        await pg.mouse.move(cx, cy); await pg.waitForTimeout(120)
        hoverMouse = await pg.evaluate(LEGGI, [sel, i, STILI, PSEUDO])
        await pg.mouse.move(0, 999); await pg.waitForTimeout(60)
      } else hoverMouse = { fuoriViewport: true }

      // FOCUS — da TASTIERA: `el.focus()` non genera mousedown, quindi il JS
      // non aggiunge `.focus-mouse` e le regole `:focus:not(.focus-mouse)` valgono
      const focalizzabile = await pg.evaluate(([s, j, su]) => {
        const e = document.querySelectorAll(s)[j]
        const p = su ? (e.closest(su) || e) : e
        const foc = 'a,button,input,select,textarea,[tabindex]'
        const t = p.matches(foc) ? p : (p.closest(foc) || p.querySelector(foc))
        if (!t) return false
        t.focus(); return document.activeElement === t
      }, [sel, i, SU])
      const focus = focalizzabile ? await pg.evaluate(LEGGI, [sel, i, STILI, PSEUDO]) : null
      await pg.evaluate(() => document.activeElement && document.activeElement.blur())
      await pg.waitForTimeout(60)

      // ACTIVE — forcePseudoState (il mouse vero richiederebbe di tenere premuto
      // durante la lettura, e un mousedown aggiunge `.focus-mouse`)
      const active = await rif(['active'])
      await pg.evaluate(([j]) => {
        const n = document.querySelector(`[data-sonda-su="${j}"]`); if (n) n.removeAttribute('data-sonda-su')
      }, [i])
      // le classi del nodo servono a leggere il campione: due `.link-lever`
      // nella stessa pagina possono differire per una classe di stato (`.active`),
      // e allora l'hover su uno dei due «non fa niente» per una ragione vera
      const classi = await pg.evaluate(([s, j]) => {
        const e = document.querySelectorAll(s)[j]; return e ? e.className : null
      }, [sel, i])
      out.push({ i, classi, riposo, hover, hoverMouse, focus, active, focalizzabile })
    }
    return { n, campioni: out }
  }

  // --- CONTROLLO POSITIVO: senza, ogni negativo di questo giro e' un silenzio ---
  if (!SENZA_CONTROLLO && esitoControllo === null) {
    const c = await misura(CONTROLLO)
    if (c.nessuno) esitoControllo = { stato: 'ASSENTE', selettore: CONTROLLO, larghezza: L }
    else {
      const k = c.campioni.find(x => x.riposo && x.hover)
      const mosso = k && k.hover.self.color !== k.riposo.self.color
      const mouseMosso = k && k.hoverMouse && !k.hoverMouse.fuoriViewport
        && k.hoverMouse.self.color !== k.riposo.self.color
      esitoControllo = {
        stato: mosso ? 'OK' : 'NON REAGISCE', selettore: CONTROLLO, larghezza: L,
        riposo: k && k.riposo.self.color, hoverForzato: k && k.hover.self.color,
        hoverMouse: k && k.hoverMouse && (k.hoverMouse.fuoriViewport ? 'fuori viewport' : k.hoverMouse.self.color),
        // I due meccanismi che divergono NON sono un guasto: vogliono dire che
        // sul controllo c'e' qualcosa dipinto sopra (in questo kit, di solito
        // `.stretched-link::after`). Va detto, perche' cambia come si leggono
        // i negativi col mouse in questo stesso rapporto.
        mouseConcorda: mosso ? mouseMosso : null,
      }
    }
  }

  esito[L] = {}
  for (const s of SEL) esito[L][s] = await misura(s)
  await pg.close()
}
await b.close(); srv.kill()

const rapporto = { pagina: PAGINA || sorgente, larghezze: LARG, controllo: esitoControllo, stili: STILI, pseudo: PSEUDO, su: SU || null, esito }
if (JSONOUT) writeFileSync(JSONOUT, JSON.stringify(rapporto, null, 1))
console.log(JSON.stringify(rapporto, null, 1))

// La sonda si rifiuta invece di riportare un numero plausibile.
if (!SENZA_CONTROLLO) {
  if (!esitoControllo || esitoControllo.stato === 'NON REAGISCE') {
    console.error(`\n⛔ CONTROLLO POSITIVO FALLITO su «${CONTROLLO}»: l'hover non produce nessuna
   differenza. Il meccanismo non e' attivo, quindi TUTTI i «nessuna differenza»
   di questo giro sono silenzi, non prove. Rapporto da buttare.`)
    process.exit(3)
  }
  if (esitoControllo.stato === 'ASSENTE') {
    console.error(`\n⛔ CONTROLLO POSITIVO ASSENTE: «${CONTROLLO}» non esiste su «${PAGINA}».
   Scegline uno presente con --controllo=..., oppure dichiara --senza-controllo
   (e allora i negativi di questo giro NON sono falsificabili).`)
    process.exit(3)
  }
}
