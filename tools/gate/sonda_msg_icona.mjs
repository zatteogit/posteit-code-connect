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
// USO:  node tools/gate/sonda_msg_icona.mjs pages/ui-elements-form.shtml [--tsv]
import { spawn, execFileSync } from 'node:child_process'
import { unlinkSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { trovaChromium } from './chromium.mjs'

const ROOT = '/home/user/posteit-code-connect'
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8741
const argv = process.argv.slice(2)
const TSV = argv.includes('--tsv')
const PAGINE = argv.filter(a => a !== '--tsv')
const BANDE = [['xs', 414], ['sm', 768], ['md', 1024], ['lg', 1334]]

const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
const creati = []
if (TSV) console.log(['pagina','banda','variante','stato','boxH','icoTop','icoH','svgTop','svgH','rigaTop','rigaH','dCentri'].join('\t'))
try {
  for (const path of PAGINE) {
    const slug = `__msgico_${path.replace(/[^a-z0-9]/gi, '_')}.html`
    execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), path, slug], { cwd: ROOT })
    creati.push(join(KIT, slug))
    if (!TSV) console.log('### ' + path)
    for (const [nome, L] of BANDE) {
      const pg = await b.newPage({ viewport: { width: L, height: 1000 } })
      await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 45000 })
      const dati = await pg.evaluate(() => {
        const n = x => Math.round(x * 100) / 100
        const out = []
        for (const box of document.querySelectorAll('.box-messages')) {
          const bb = box.getBoundingClientRect()
          if (!bb.height) continue
          const cls = [...box.classList]
          const variante = cls.find(c => /^box-messages-/.test(c)) || 'box-messages'
          const stato = cls.find(c => /^box-(info|warning|danger|success)$/.test(c)) || '-'
          const ico = box.querySelector('.icon-round, .icon-small-square, .icon')
          if (!ico) continue
          const ib = ico.getBoundingClientRect()
          const svg = ico.querySelector('svg')
          const sb = svg ? svg.getBoundingClientRect() : null
          // LA PRIMA LINE BOX, non il rettangolo del paragrafo: un <p> di tre righe
          // ha un rettangolo alto quanto tutte e tre, e il suo centro non e' il
          // centro della riga con cui l'occhio allinea l'icona.
          let riga = null
          const walker = document.createTreeWalker(box, NodeFilter.SHOW_TEXT)
          let t
          while ((t = walker.nextNode())) {
            if (!t.nodeValue.trim()) continue
            if (ico.contains(t)) continue          // il <title> dell'SVG non e' testo reso
            const r = document.createRange(); r.selectNodeContents(t)
            const rects = [...r.getClientRects()].filter(x => x.height > 0 && x.width > 0)
            if (!rects.length) continue
            riga = rects[0]; break
          }
          if (!riga) continue
          const icoC = ib.top + ib.height / 2, rigaC = riga.top + riga.height / 2
          out.push({ variante, stato, boxH: n(bb.height),
            icoTop: n(ib.top - bb.top), icoH: n(ib.height),
            svgTop: sb ? n(sb.top - bb.top) : null, svgH: sb ? n(sb.height) : null,
            rigaTop: n(riga.top - bb.top), rigaH: n(riga.height),
            dCentri: n(icoC - rigaC) })
        }
        return out
      })
      const visti = new Set()
      for (const d of dati) {
        const k = d.variante + '|' + d.icoTop + '|' + d.rigaTop
        if (visti.has(k)) continue
        visti.add(k)
        if (TSV) console.log([path, nome, d.variante, d.stato, d.boxH, d.icoTop, d.icoH, d.svgTop, d.svgH, d.rigaTop, d.rigaH, d.dCentri].join('\t'))
        else console.log(`  ${nome.padEnd(3)} ${d.variante.padEnd(20)} ico[top ${String(d.icoTop).padEnd(7)} h ${String(d.icoH).padEnd(6)}] svg[top ${String(d.svgTop).padEnd(7)} h ${String(d.svgH).padEnd(6)}] riga[top ${String(d.rigaTop).padEnd(7)} h ${String(d.rigaH).padEnd(6)}]  centri Δ=${d.dCentri}`)
      }
      await pg.close()
    }
  }
} finally {
  await b.close(); srv.kill()
  for (const f of creati) { try { if (existsSync(f)) unlinkSync(f) } catch {} }
}
