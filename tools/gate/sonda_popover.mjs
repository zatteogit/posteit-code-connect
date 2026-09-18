// Quanto e' GRANDE un popover del kit, e quante misure diverse ne rende?
//
// PERCHE' ESISTE. In Figma il set `popover` (11830:83) e' quattro varianti
// FIXED: il palloncino e' un `BOOLEAN_OPERATION` 140x118 e il `Text` dentro e'
// `textAutoResize: HEIGHT`, cioe' CRESCE mentre il palloncino no. E' la classe
// «contenitore congelato al valore giusto»: rende bene sulla stringa su cui e'
// stato calibrato e si rompe su una piu' lunga (RESIDUI §88-a).
//
// La domanda che §88-a lasciava aperta era se il kit il popover lo renda mai con
// un testo diverso. Il markup dice di si' — `pills-light-popover.html` ha quattro
// demo col testo singolo e DUE «eliminabili al click» col testo DOPPIO, piu' una
// con template custom che ha titolo e due paragrafi — ma il markup dice cosa e'
// scritto, non cosa il kit RENDE: il pannello `.popover` non esiste nel DOM al
// primo paint, lo inietta Bootstrap quando il trigger riceve click o focus.
// Quindi la misura chiede una sonda che APRA i popover, non una che legga la
// pagina a riposo.
//
// Che cosa misura: per ogni trigger `[data-toggle=popover]` lo apre, aspetta il
// pannello, e registra la scatola di `.popover`, di `.popover-content`, del
// `.popover-title` se c'e' e della `.arrow`. Poi lo richiude, perche' Bootstrap
// ne tiene aperto uno per volta e due aperti si misurano male.
//
// ⚠ E LA PILLOLA DEL POPOVER E' UN TAGLIO DICHIARATO. `tools/ssi_inline.py`
// toglie da `ui-elements-form.shtml` il `.main-pills` che include
// `pills-light-popover.html` (decisione dell'utente, 05/09: la vetrina mostra
// l'innesco, non il pannello). Il taglio serve al cancello delle altezze, non a
// una misura di componente: senza saperlo la prima corsa di questa sonda ha
// trovato TRE trigger invece di nove e ha concluso «il kit rende una sola
// misura», che e' esattamente la risposta che §88-a stava cercando di evitare.
// Quindi il frammento si RI-INIETTA a runtime, preso dal server del kit: il
// markup e' quello del kit, il CSS e il JS pure, e l'unica cosa che cambia e'
// che il blocco tagliato torna dov'era.
//
// USO: node tools/gate/sonda_popover.mjs [--json=FILE]
import { readFileSync, writeFileSync, unlinkSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { trovaChromium } from './chromium.mjs'

const ROOT = new URL('../..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const arg = (k, d) => (process.argv.find(a => a.startsWith(`--${k}=`)) || `=${d}`).split('=').slice(1).join('=')
const PORTA = Number(arg('porta', 8271))
const JSONOUT = arg('json', '')
const LARG = [414, 768, 992, 1334]

// Le due pagine del kit che rendono un popover: la vetrina dei form (che include
// `pills-light-popover.html`, sei trigger) e quella dei componenti applicativi.
const PAGINE = [
  ['ui-elements-form', '/pages/ui-elements-form.shtml'],
  ['ui-elements-applicative-components', '/pages/ui-elements-applicative-components.shtml'],
]

const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 900))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })

const esito = {}
const artefatti = []
try {
  for (const [nome, percorso] of PAGINE) {
    const slug = `__pop_${nome.replace(/[^a-z0-9]/gi, '_')}.html`
    artefatti.push(join(KIT, slug))
    try { execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), percorso, slug], { cwd: ROOT }) }
    catch (e) { esito[nome] = { errore: String(e).slice(0, 160) }; continue }

    const perBanda = {}
    for (const w of LARG) {
      const pg = await b.newPage({ viewport: { width: w, height: 1000 } })
      await pg.goto(`http://127.0.0.1:${PORTA}/${slug}`, { waitUntil: 'networkidle' })
      // Bootstrap si aggancia in un `$(document).ready` inline: gli si da' un giro di event loop.
      await pg.waitForTimeout(600)
      // Ri-inietta la pillola tagliata, se questa pagina la include nel sorgente.
      const reinserito = await pg.evaluate(async (url) => {
        try {
          const r = await fetch(url); if (!r.ok) return 'fetch ' + r.status
          const html = await r.text()
          const host = document.createElement('div')
          host.className = 'main-pills'
          host.setAttribute('data-sonda', 'popover-reinserito')
          host.innerHTML = html
          const main = document.querySelector('main') || document.body
          main.appendChild(host)
          window.jQuery('[data-toggle="popover"]', host).popover()
          return 'ok ' + host.querySelectorAll('[data-toggle="popover"]').length
        } catch (e) { return 'errore ' + e.message }
      }, `http://127.0.0.1:${PORTA}/includes-da/object/pills-light-popover.html`)
      await pg.waitForTimeout(300)
      const misure = await pg.evaluate(async () => {
        const out = []
        const trig = Array.from(document.querySelectorAll('[data-toggle="popover"]'))
        const box = (e) => { if (!e) return null; const r = e.getBoundingClientRect()
          return { w: Math.round(r.width * 100) / 100, h: Math.round(r.height * 100) / 100 } }
        for (let i = 0; i < trig.length; i++) {
          const t = trig[i]
          const testo = t.getAttribute('data-content') || ''
          try { window.jQuery(t).popover('show') } catch (e) { out.push({ i, errore: 'show: ' + e.message }); continue }
          await new Promise(r => setTimeout(r, 250))
          const p = document.querySelector('.popover')
          out.push({
            i,
            placement: t.getAttribute('data-placement') || '(auto)',
            custom: t.classList.contains('popover-custom-template'),
            nChar: testo.length,
            popover: box(p),
            content: box(p && p.querySelector('.popover-content')),
            title: box(p && p.querySelector('.popover-title')),
            arrow: box(p && p.querySelector('.arrow')),
            cs: p ? (function () { const s = getComputedStyle(p)
              return { maxW: s.maxWidth, w: s.width, pad: s.padding, bord: s.borderWidth, radius: s.borderRadius,
                bg: s.backgroundColor, bordColore: s.borderColor, ombra: s.boxShadow } })() : null,
            csContent: (function () { const c = p && p.querySelector('.popover-content'); if (!c) return null
              const s = getComputedStyle(c)
              return { pad: s.padding, font: s.fontSize + '/' + s.lineHeight, peso: s.fontWeight, col: s.color, w: s.width } })(),
            csTitle: (function () { const t = p && p.querySelector('.popover-title'); if (!t) return null
              const s = getComputedStyle(t)
              return { pad: s.padding, font: s.fontSize + '/' + s.lineHeight, peso: s.fontWeight, col: s.color,
                bg: s.backgroundColor, bordBottom: s.borderBottomWidth + ' ' + s.borderBottomColor } })(),
            csArrow: (function () { const a = p && p.querySelector('.arrow'); if (!a) return null
              const s = getComputedStyle(a)
              return { bordW: s.borderWidth, bordC: s.borderColor, pos: s.position, left: s.left, top: s.top, bottom: s.bottom } })(),
          })
          try { window.jQuery(t).popover('hide') } catch (e) {}
          await new Promise(r => setTimeout(r, 120))
        }
        return out
      })
      perBanda[w] = { reinserito, misure }
      await pg.close()
    }
    esito[nome] = perBanda
  }
} finally {
  await b.close(); srv.kill()
  // Gli artefatti `__*.html` restano nel kit e gonfiano ogni conteggio sul markup: si tolgono sempre.
  for (const a of artefatti) { try { if (existsSync(a)) unlinkSync(a) } catch (e) {} }
}

// La firma che risponde a §88-a: quante ALTEZZE distinte rende il palloncino.
const altezze = {}
for (const pag in esito) {
  const b = esito[pag]; if (b.errore) continue
  for (const w in b) for (const m of (b[w].misure || [])) {
    if (!m.popover) continue
    const k = m.popover.w + 'x' + m.popover.h
    altezze[k] = altezze[k] || { n: 0, char: new Set(), bande: new Set() }
    altezze[k].n++; altezze[k].char.add(m.nChar); altezze[k].bande.add(w)
  }
}
const firma = Object.keys(altezze).map(k => ({ scatola: k, n: altezze[k].n,
  nChar: Array.from(altezze[k].char), bande: Array.from(altezze[k].bande) }))
const risultato = { firma, dettaglio: esito }
if (JSONOUT) writeFileSync(JSONOUT, JSON.stringify(risultato, null, 2))
console.log(JSON.stringify(firma, null, 2))
