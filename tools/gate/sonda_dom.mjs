// SONDA DOM GENERICA — una pagina del kit, N larghezze, N selettori.
//
// PERCHE' ESISTE: ogni schermata del ciclo ha bisogno delle stesse tre cose
// (scatola, stili calcolati, discendenza di un nodo) e finora ognuna se le
// riscriveva. Le sonde vecchie (`riconciliazione/hero-kit.mjs`,
// `misura_forma.mjs`) usano il protocollo SBAGLIATO — scorrono la pagina — e
// lo scroll su questo kit muove `hero-h-scroll`, collassa la CTA dell'hero e
// azzera i `min-height` dell'equalizzazione. Qui il protocollo e' quello
// pagato caro il 09/08 e scritto in PIANO-CONSEGNA §4:
//
//   1. `loading = eager` via `addInitScript`, cioe' PRIMA del parse: le pigre
//      caricano senza doverle portare in viewport e lo scroll non serve;
//   2. NIENTE scroll, di nessun tipo (`scrollIntoView` scorre anche ogni
//      antenato `overflow:hidden`, e ogni offset esce spostato);
//   3. carosello fermato su slide 0 con `slickPause` + `slickGoTo(0,true)`,
//      ripetuto finche' non e' fermo e VERIFICATO (un `slickGoTo` chiamato
//      mentre una transizione e' in volo viene scavalcato da quella);
//   4. animazioni e transizioni spente DOPO il carosello, mai prima.
//
// USO:
//   node tools/gate/sonda_dom.mjs --pagina=banner --larghezze=414,768 \
//        --sel='.hero-h-scroll,.abstract-wrap:first-of-type' [--stili=height,paddingTop]
//        [--figli=2] [--json=FILE]
//
// `--figli=N` stampa anche i primi due livelli di discendenza fino a N figli
// per nodo: serve quando la domanda non e' «quanto e' alto» ma «di che cosa e'
// fatto».
import { readdirSync, existsSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { preparaPagina, attendiImmagini } from './eager.mjs'
import { trovaChromium } from './chromium.mjs'

const ROOT = new URL('../..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const arg = (k, d) => (process.argv.find(a => a.startsWith(`--${k}=`)) || `=${d}`).split('=').slice(1).join('=')
const PORTA = Number(arg('porta', 8190))
const PAGINA = arg('pagina', '')
const LARG = arg('larghezze', '414,768,1024,1334').split(',').map(Number)
const SEL = arg('sel', '').split('|@|').filter(Boolean)
const STILI = arg('stili', '').split(',').filter(Boolean)
const FIGLI = Number(arg('figli', 0))
const JSONOUT = arg('json', '')
// `--js=<espressione>` viene valutata NELLA PAGINA subito prima di misurare, e
// serve agli STATI DINAMICI. Il kit ne ha parecchi che nel markup nascono spenti
// e che nessuna misura statica puo' vedere: i cinque drawer (`.side-offcanvas`
// nasce con `side-offcanvas-close` su tutte e 50 le pagine), la testata scrolled,
// i pannelli dell'accordion. La regola del progetto e' gia' scritta — «gli stati
// sticky esistono solo scrollando» — e questo e' il gancio che la rende eseguibile
// senza scrivere una sonda nuova ogni volta (una sonda parallela e' un secondo
// protocollo che diverge in silenzio dal primo).
//   es. --js="document.querySelectorAll('.side-offcanvas').forEach(e=>e.classList.remove('side-offcanvas-close'))"
const JS = arg('js', '')
// `--percorso=/pages/...` misura una pagina che NON e' fra le 50 di produzione.
// `scratchpad/pagine.tsv` elenca solo quelle, ed e' giusto — e' la base del ciclo
// per schermata. Ma parecchi elementi del kit rendono SOLO su una pagina di
// galleria (le chip `.switch/.lever`, `file-upload`, `Modal`, le `<textarea>`,
// che stanno in `pills-light-genericform.html` e in nessuna pagina di produzione):
// senza questa opzione chi li verifica ripiega sulla lettura del CSS, che dice
// cosa e' POSSIBILE, non cosa il kit RENDE. La stessa opzione esiste gia' su
// `sonda_stati.mjs`, ed e' da li' che sono venute le due prove piu' forti del
// giro sugli stati.
const PERCORSO = arg('percorso', '')
if ((!PAGINA && !PERCORSO) || !SEL.length) { console.error("USO: --pagina=slug | --percorso=/pages/x.shtml --sel='a|@|b' [--stili=...] [--figli=N]"); process.exit(2) }

let sorgente, nome
if (PERCORSO) {
  sorgente = PERCORSO
  nome = PERCORSO.replace(/^.*\//, '').replace(/\.s?html?$/, '')
} else {
  const riga = readFileSync(join(ROOT, 'scratchpad', 'pagine.tsv'), 'utf8').trim().split('\n')
    .map(r => r.split('\t')).find(([n]) => n === PAGINA)
  if (!riga) throw new Error(`pagina «${PAGINA}» assente da scratchpad/pagine.tsv — se e' una pagina di galleria, usa --percorso=/pages/...`)
  sorgente = riga[1]; nome = PAGINA
}
const slug = `__sonda_${nome.replace(/[^a-z0-9]/gi, '_')}.html`
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), sorgente, slug], { cwd: ROOT })

const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
const esito = {}

for (const L of LARG) {
  const pg = await b.newPage({ viewport: { width: L, height: 1000 }, deviceScaleFactor: 1 })
  await preparaPagina(pg)
  await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 45000 })
  const zero = await attendiImmagini(pg)
  if (zero.length) process.stderr.write(`⚠ ${nome}@${L}: ${zero.length} immagini a 0x0 → ${zero.slice(0, 3).join(' ')}\n`)
  const fermo = await pg.evaluate(async () => {
    const $ = window.jQuery || window.$
    if (!$) return 'jQuery assente'
    const el = $('.slick-initialized')
    if (!el.length) return 'nessun carosello'
    const attesa = ms => new Promise(r => setTimeout(r, ms))
    for (let g = 0; g < 8; g++) {
      el.each(function () { try { $(this).slick('slickPause'); $(this).slick('slickGoTo', 0, true) } catch (e) {} })
      await attesa(400)
      const fermi = [...document.querySelectorAll('.slick-initialized')].every(s => {
        const a = s.querySelector('.slick-slide.slick-current')
        return !a || a.getAttribute('data-slick-index') === '0'
      })
      if (fermi) return `slide 0 in ${g + 1} giri`
    }
    return 'NON FERMATO'
  })
  if (fermo === 'NON FERMATO') throw new Error(`${nome}@${L}: carosello non fissabile — la misura non sarebbe riproducibile`)
  await pg.addStyleTag({ content: '*,*::before,*::after{animation:none!important;transition:none!important}' })
  await pg.waitForTimeout(400)
  // lo stato dinamico si accende DOPO aver spento le transizioni, altrimenti si
  // misura un fotogramma dell'apertura invece dello stato aperto
  if (JS) { await pg.evaluate(JS); await pg.waitForTimeout(200) }

  esito[L] = await pg.evaluate(([SEL, STILI, FIGLI]) => {
    const r2 = n => Math.round(n * 100) / 100
    const cls = e => { const c = e.className; return String(c && c.baseVal !== undefined ? c.baseVal : c || '').trim() }
    const descrivi = (e, prof) => {
      const b = e.getBoundingClientRect(), s = getComputedStyle(e)
      const o = {
        tag: e.tagName.toLowerCase(), cls: cls(e), id: e.id || null,
        x: r2(b.x), y: r2(b.y), w: r2(b.width), h: r2(b.height),
        m: [s.marginTop, s.marginRight, s.marginBottom, s.marginLeft].map(v => parseFloat(v) || 0).join('/'),
        p: [s.paddingTop, s.paddingRight, s.paddingBottom, s.paddingLeft].map(v => parseFloat(v) || 0).join('/'),
      }
      for (const k of STILI) o[k] = s[k]
      if (prof < FIGLI) o.figli = [...e.children].map(c => descrivi(c, prof + 1))
      return o
    }
    const out = {}
    for (const s of SEL) {
      let nodi = []
      try { nodi = [...document.querySelectorAll(s)] } catch (e) { out[s] = { errore: e.message }; continue }
      // un selettore che non trova nulla e' un DATO, non un silenzio: va detto
      out[s] = nodi.length ? nodi.map(n => descrivi(n, 0)) : { nessuno: true }
    }
    return out
  }, [SEL, STILI, FIGLI])
  esito[L].__fermo = fermo
  await pg.close()
}
await b.close(); srv.kill()
if (JSONOUT) writeFileSync(JSONOUT, JSON.stringify(esito, null, 1))
console.log(JSON.stringify(esito, null, 1))
