// DOVE CADE L'ICONA DI `.box-messages`, sul DOM RENDERIZZATO e alle quattro bande.
//
// PERCHE' ESISTE (commento Figma 1921341569, «check allineamento icone», 10/09 —
// e la risposta del 12/09 rifiutata dall'utente con «io li vedo ancora disallineati»).
//
// ⚠ IL CSS DA' SOLO META' DELLA STORIA. `core.css:11318-11331` dice
//     .box-messages-large  .icon.icon-round { position: absolute; left: 1rem; top: 1.35rem }
//     .box-messages-medium .icon.icon-round { position: absolute; left: 1rem; top: 1.15rem }
// ma il MARKUP aggiunge utility sullo stesso elemento — su `medium` la span porta
// `pt-2 mt-1` — e su un elemento assoluto il `margin-top` sposta la scatola mentre il
// `padding-top` sposta il contenuto DENTRO la scatola. Un calcolo fatto sul solo CSS
// sbaglia di quanto valgono quelle due utility, e sbaglia in modo plausibile.
//
// ⚠ E il blocco contenitore di un assoluto e' il PADDING BOX del `.box-messages`
// (che ha `position: relative` e `border: 1px`): il `top` dichiarato va quindi letto
// a partire da 1px sotto il bordo. Misurare dal border box da' +1 e «torna» a chiunque
// riverifichi leggendo il CSS.
//
// COSA STAMPA, per ogni `.box-messages` che rende:
//   · la scatola dell'icona (`.icon-round` / `.icon-small-square`) e quella del suo SVG,
//     tutt'e due relative al border box del messaggio;
//   · la prima LINE BOX del testo (via Range, non il rettangolo del paragrafo: un `<p>`
//     con piu' righe ha un rettangolo alto quanto tutte);
//   · lo scarto fra il CENTRO dell'icona e il CENTRO della prima riga, che e' la
//     quantita' su cui si dice «allineato» guardando.
//
// ⚠ E LE CINQUE FAMIGLIE SORELLE NON HANNO LA STESSA RICETTA (§86-b, 12/09). `.box-frame`
// e `.box-rack` non sono `.box-messages`: la prima mette l'icona in ASSOLUTO e centrata in
// verticale sul box, la seconda la tiene IN FLUSSO dentro un flex row con `gap`. Cioe' la
// domanda «l'icona e' allineata alla prima riga?» ha senso su tutt'e tre, ma la quantita' che
// risponde e' prodotta da tre meccanismi diversi — e un solo selettore non le vede. Da qui
// `--sel`, che prende i selettori dei contenitori da misurare.
//
// USO:  node tools/gate/sonda_msg_icona.mjs pages/ui-elements-form.shtml [--tsv]
//       node tools/gate/sonda_msg_icona.mjs --sel=.box-frame,.box-rack pages/...shtml
import { spawn, execFileSync } from 'node:child_process'
import { unlinkSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { trovaChromium } from './chromium.mjs'

const ROOT = '/home/user/posteit-code-connect'
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8741
const argv = process.argv.slice(2)
const TSV = argv.includes('--tsv')
const argSel = argv.find(a => a.startsWith('--sel='))
const SELETTORI = argSel ? argSel.slice(6).split(',').map(x => x.trim()).filter(Boolean) : ['.box-messages']
const PAGINE = argv.filter(a => a !== '--tsv' && !a.startsWith('--sel='))
const BANDE = [['xs', 414], ['sm', 768], ['md', 1024], ['lg', 1334]]

const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
const creati = []
if (TSV) console.log(['pagina','banda','variante','stato','firma','display','alignItems','pos','boxH','icoTop','icoH','svgTop','svgH','rigaTop','rigaH','dCentri','dBox'].join('\t'))
try {
  for (const path of PAGINE) {
    const slug = `__msgico_${path.replace(/[^a-z0-9]/gi, '_')}.html`
    execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), path, slug], { cwd: ROOT })
    creati.push(join(KIT, slug))
    if (!TSV) console.log('### ' + path)
    for (const [nome, L] of BANDE) {
      const pg = await b.newPage({ viewport: { width: L, height: 1000 } })
      await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 45000 })
      const dati = await pg.evaluate((SEL) => {
        const n = x => Math.round(x * 100) / 100
        const out = []
        for (const box of document.querySelectorAll(SEL.join(','))) {
          const bb = box.getBoundingClientRect()
          if (!bb.height) continue
          const cls = [...box.classList]
          // La «variante» e' il modificatore della famiglia: `-large` per `.box-messages`,
          // il colore per `.box-frame`/`.box-rack` (`box-yellow`, `box-cyan`, `bg-cyan`).
          // Senza, tutte le righe di una pagina escono col nome della classe base e il
          // dedup piu' sotto ne butta via meta'.
          const variante = cls.find(c => /^box-messages-/.test(c))
            || cls.find(c => /^(box|bg)-(yellow|cyan|green|red|grey|gray)$/.test(c))
            || cls.find(c => /^box-(frame|rack)$/.test(c))
            || 'box-messages'
          const stato = cls.find(c => /^box-(info|warning|danger|success)$/.test(c)) || '-'
          // ⚠ «LA PRIMA `.icon` DEL BOX» NON E' L'ICONA DEL MESSAGGIO. Su `.box-rack` e
          // `.box-frame` il box contiene anche le icone dei LINK in coda, e una `.icon`
          // puo' essere SPENTA (scatola 0×0, `hidden-*`): prendendo la prima in ordine di
          // documento si misura un chevron, e lo scarto che ne esce (106, 309) ha la forma
          // di un difetto enorme mentre e' il predicato. Si prende la prima icona che
          // RENDE, e il testo si cerca DOPO di lei.
          let ico = null
          for (const cand of box.querySelectorAll('.icon-round, .icon-small-square, .icon')) {
            const r = cand.getBoundingClientRect()
            if (r.height > 0 && r.width > 0) { ico = cand; break }
          }
          if (!ico) continue
          const ib = ico.getBoundingClientRect()
          const svg = ico.querySelector('svg')
          const sb = svg ? svg.getBoundingClientRect() : null
          // LA PRIMA LINE BOX, non il rettangolo del paragrafo: un <p> di tre righe
          // ha un rettangolo alto quanto tutte e tre, e il suo centro non e' il
          // centro della riga con cui l'occhio allinea l'icona.
          // ⚠ E va cercata DOPO l'icona in ordine di documento: su `.box-rack` il primo
          // testo del box puo' precedere l'icona, e allora l'allineamento misurato
          // e' quello fra due elementi che non si guardano.
          let riga = null
          const walker = document.createTreeWalker(box, NodeFilter.SHOW_TEXT)
          let t
          while ((t = walker.nextNode())) {
            if (!t.nodeValue.trim()) continue
            if (ico.contains(t)) continue          // il <title> dell'SVG non e' testo reso
            const dopo = ico.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_FOLLOWING
            if (!dopo) continue
            const r = document.createRange(); r.selectNodeContents(t)
            const rects = [...r.getClientRects()].filter(x => x.height > 0 && x.width > 0)
            if (!rects.length) continue
            riga = rects[0]; break
          }
          if (!riga) continue
          // ⚠ IL MECCANISMO, non solo la quantita'. Le tre famiglie allineano con tre
          // leve diverse — `.box-messages` mette l'icona in ASSOLUTO e la posa con `top`
          // + le utility del markup; `.box-frame` la mette in assoluto e la CENTRA SUL
          // BOX; `.box-rack` la lascia IN FLUSSO dentro un flex row. Uno scarto dalla
          // prima riga si legge come un difetto su tutt'e tre, e su `.box-frame` e'
          // invece la resa voluta: quando la leva e' il centro del box, la quantita' da
          // guardare e' `dBox`, non `dCentri`.
          const sCont = getComputedStyle(box), sIco = getComputedStyle(ico)
          const icoC = ib.top + ib.height / 2, rigaC = riga.top + riga.height / 2
          const boxC = bb.top + bb.height / 2
          out.push({ variante, stato, firma: cls.join('.'), boxH: n(bb.height),
            display: sCont.display, alignItems: sCont.alignItems,
            pos: sIco.position, dBox: n(icoC - boxC),
            icoTop: n(ib.top - bb.top), icoH: n(ib.height),
            svgTop: sb ? n(sb.top - bb.top) : null, svgH: sb ? n(sb.height) : null,
            rigaTop: n(riga.top - bb.top), rigaH: n(riga.height),
            dCentri: n(icoC - rigaC) })
        }
        return out
      }, SELETTORI)
      const visti = new Set()
      for (const d of dati) {
        const k = d.firma + '|' + d.icoTop + '|' + d.rigaTop
        if (visti.has(k)) continue
        visti.add(k)
        if (TSV) console.log([path, nome, d.variante, d.stato, d.firma, d.display, d.alignItems, d.pos, d.boxH, d.icoTop, d.icoH, d.svgTop, d.svgH, d.rigaTop, d.rigaH, d.dCentri, d.dBox].join('\t'))
        else console.log(`  ${nome.padEnd(3)} ${d.variante.padEnd(20)} ${d.stato.padEnd(12)} ico[top ${String(d.icoTop).padEnd(7)} h ${String(d.icoH).padEnd(6)}] svg[top ${String(d.svgTop).padEnd(7)} h ${String(d.svgH).padEnd(6)}] riga[top ${String(d.rigaTop).padEnd(7)} h ${String(d.rigaH).padEnd(6)}]  centri Δ=${String(d.dCentri).padEnd(8)} box Δ=${String(d.dBox).padEnd(8)} ${d.pos}/${d.display}/${d.alignItems}`)
      }
      await pg.close()
    }
  }
} finally {
  await b.close(); srv.kill()
  for (const f of creati) { try { if (existsSync(f)) unlinkSync(f) } catch {} }
}
