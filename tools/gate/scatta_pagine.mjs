// Rende TUTTE le 50 pagine d'esempio del kit alle quattro larghezze dei frame
// Figma (414 · 768 · 1024 · 1334, più 1200 dove il frame lg è 1200), a scala 1,
// pagina intera, con le immagini lazy forzate in caricamento.
//
// È il lato kit del cancello visivo (SHOWCASE §4-ter passo 8): il confronto va
// fatto sullo screenshot, non sui delta di altezza.
//
// PERCHÉ FORZA `loading=eager` E SCORRE: un <img loading="lazy"> mai portato in
// viewport non ha altezza, e la sonda restituisce comunque un numero dal DOM.
// Qui lo stesso difetto produrrebbe uno screenshot con buchi bianchi.
//
// LE LARGHEZZE SONO QUELLE DI `tech/viewport/default-width` (414 · 768 · 1024 ·
// 1334), cioè quelle a cui i frame Figma sono legati: solo così il confronto è a
// scala 1. Le tre sezioni che tengono `lg` a 1200 (Assistenza, Cerca, Login) si
// coprono con `--larghezze=1200`.
//
// LA CARTELLA È STABILE E GLI SCATTI SI RIUSANO. Il kit non cambia fra un giro e
// l'altro: di default lo script SALTA i file già presenti. `--rifai` li rifà.
//
// `--fermo` RENDE LO SCATTO DETERMINISTICO, e serve a confrontarlo con Figma.
// Alcune parti del kit non hanno una posa: le bollicine di
// `.animation-objgroup` girano con `animate-DownUp 25s linear INFINITE`, e
// l'hero è uno slick in autoplay. Uno scatto senza `--fermo` ne fotografa UN
// FOTOGRAMMA, diverso a ogni corsa e a ogni larghezza: confrontarlo con un file
// di design statico misura il caso. Con `--fermo` le animazioni e le
// transizioni sono spente (a riposo le bollicine stanno a `bottom: -180px`,
// cioè fuori dalla banda) e il carosello è fissato sulla slide 0.
//
// USO: node tools/gate/scatta_pagine.mjs [--out=DIR] [--pagine=a,b] [--larghezze=414,768] [--rifai] [--fermo]
import { readdirSync, existsSync, mkdirSync, readFileSync, writeFileSync, unlinkSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { preparaPagina, attendiImmagini } from './eager.mjs'
import { trovaChromium } from './chromium.mjs'

const ROOT = new URL('../..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const arg = (k, d) => (process.argv.find(a => a.startsWith(`--${k}=`)) || `=${d}`).split('=').slice(1).join('=')
// parametrico perche' piu' corse in parallelo (una per lotto di pagine) non
// possono condividere la stessa porta: la seconda `http.server` muore in
// silenzio e la corsa fallisce con ERR_CONNECTION_REFUSED su ogni pagina
const PORTA = Number(arg('porta', 8177))
const OUT = arg('out', join(ROOT, 'scratchpad', 'kit-render'))
const RIFAI = process.argv.includes('--rifai')
const FERMO = process.argv.includes('--fermo')
// `--solo-misure` rifa' le ALTEZZE senza riscrivere i PNG. Esiste perche' la
// tentazione, quando servono solo i numeri, e' scrivere una sonda parallela — e
// una sonda parallela e' un secondo protocollo che diverge in silenzio dal
// primo. Qui il protocollo e' lo stesso (eager, carosello sulla slide 0,
// animazioni spente dopo), cambia solo se si scrive l'immagine.
const SOLO_MISURE = process.argv.includes('--solo-misure')
const LISTA = arg('lista', join(ROOT, 'scratchpad', 'pagine.tsv'))
const SOLO = arg('pagine', '') ? arg('pagine', '').split(',') : null
const LARG = (arg('larghezze', '414,768,1024,1334')).split(',').map(Number)
mkdirSync(OUT, { recursive: true })


const pagine = readFileSync(LISTA, 'utf8').trim().split('\n')
  .map(r => r.split('\t')).filter(([n]) => !SOLO || SOLO.includes(n))

const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
const esito = []
// ⚠ GLI ARTEFATTI SI RIPULISCONO, E QUESTO SCRIPT NON LO FACEVA (aggiunto il 18/09).
// `ssi_inline.py` scrive un `__gate_pag_*.html` DENTRO il kit, e finora nessuno li
// toglieva: il 18/09 ce n'erano 36 fermi lì. È il difetto che CLAUDE.md registra come
// «132 accusati, 31 veri» — un censimento sul markup li conta come pagine del kit, e
// nessuno sospetta un file che sembra generato da qualcuno.
const artefatti = new Set()

for (const [nome, path] of pagine) {
  if (!SOLO_MISURE && !RIFAI && LARG.every(L => existsSync(join(OUT, `${nome}-${L}.png`)))) {
    process.stderr.write(`${nome}: già presente a tutte le larghezze, salto\n`); continue
  }
  const slug = `__gate_pag_${nome.replace(/[^a-z0-9]/gi, '_')}.html`
  artefatti.add(join(KIT, slug))
  try {
    execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), path, slug], { cwd: ROOT })
  } catch (e) { esito.push({ nome, errore: 'ssi_inline: ' + e.message }); continue }

  for (const L of LARG) {
    if (!SOLO_MISURE && !RIFAI && existsSync(join(OUT, `${nome}-${L}.png`))) continue
    const pg = await b.newPage({ viewport: { width: L, height: 1000 }, deviceScaleFactor: 1 })
    try {
      let zero = []
      if (FERMO) {
        // Le pigre vanno caricate PRIMA del parse, cosi' lo scroll — che su
        // questo kit muove l'hero — non serve piu'. ⚠ Non basta ridefinire la
        // proprieta' `loading`: il browser legge l'ATTRIBUTO. Ragione,
        // costo e verifica in `eager.mjs`.
        await preparaPagina(pg)
      }
      await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 45000 })
      if (FERMO) {
        zero = await attendiImmagini(pg)
        if (zero.length) process.stderr.write(`  ⚠ ${nome}@${L}: ${zero.length} immagini a 0x0\n`)
      }
      await pg.evaluate(() => document.querySelectorAll('img').forEach(i => { i.loading = 'eager' }))
      if (!FERMO) {
        // lazy → eager, poi scorro tutta la pagina e torno in cima (uno screenshot
        // fullPage non fa scattare da solo gli osservatori di intersezione)
        await pg.evaluate(async () => {
          const h = document.body.scrollHeight
          for (let y = 0; y < h; y += 600) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 40)) }
          window.scrollTo(0, 0)
          document.querySelectorAll('*').forEach(n => { n.scrollTop = 0; n.scrollLeft = 0 })
        })
      }
      let fermato = null
      if (FERMO) {
        // PRIMA il carosello, POI le animazioni: slick torna alla slide 0
        // ascoltando la fine della transizione, e con `transition:none` non
        // arriva mai — a 414 restava sulla slide 1 e lo scatto mostrava un'altra
        // offerta. L'ordine inverso e' un no-op silenzioso.
        // Un `slickGoTo` chiamato mentre una transizione e' in volo viene
        // scavalcato da quella: a 414 la slide finiva a 1. Si insiste finche'
        // non e' ferma sulla 0.
        fermato = await pg.evaluate(async () => {
          const $ = window.jQuery || window.$
          if (!$) return 'jQuery assente'
          const el = $('.slick-initialized')
          if (!el.length) return 'nessun carosello'
          const attesa = ms => new Promise(r => setTimeout(r, ms))
          let giri = 0
          for (; giri < 8; giri++) {
            el.each(function () { try { $(this).slick('slickPause'); $(this).slick('slickGoTo', 0, true) } catch (e) {} })
            await attesa(400)
            const fermi = [...document.querySelectorAll('.slick-initialized')].every(s => {
              const a = s.querySelector('.slick-slide.slick-current')
              return !a || a.getAttribute('data-slick-index') === '0'
            })
            if (fermi) return 'ok in ' + (giri + 1) + ' giri'
          }
          return 'non fermato in ' + giri + ' giri'
        })
        await pg.waitForTimeout(400)
        await pg.addStyleTag({ content: '*,*::before,*::after{animation:none!important;transition:none!important}' })
        await pg.waitForTimeout(300)
        // verifica: la posa dev'essere la slide 0, altrimenti lo scatto non e' riproducibile
        const attive = await pg.evaluate(() => [...document.querySelectorAll('.slick-initialized')]
          .map(s => { const a = s.querySelector('.slick-slide.slick-current'); return a ? a.getAttribute('data-slick-index') : '?' }).join(','))
        fermato += ' | slide correnti ' + attive
        if (/[^0,?]/.test(attive)) throw new Error('--fermo: carosello non sulla slide 0 (' + attive + ')')
      }
      await pg.waitForTimeout(600)
      const misure = await pg.evaluate(() => {
        const q = s => document.querySelector(s)
        const box = n => n ? { h: Math.round(n.getBoundingClientRect().height * 100) / 100 } : null
        // ⚠ `scrollHeight` SI AGGANCIA ALL'ALTEZZA DEL VIEWPORT: su una pagina
        // piu' corta della finestra restituisce l'altezza della finestra, non
        // quella del contenuto. Con viewport 1000, `banner` misurava 1000 a
        // sm/md/lg dove il contenuto e' 793/866/866 — un numero plausibile,
        // costante fra le bande, e sbagliato. Il fondo vero e' il bordo
        // inferiore piu' basso fra i figli del body (nessuno scroll in corso).
        const fondo = Math.max(0, ...[...document.body.children]
          .filter(n => n.getBoundingClientRect().height > 0)
          .map(n => n.getBoundingClientRect().bottom))
        // ⚠ NON arrotondare a intero: il kit produce fondi FRAZIONARI, e il
        // frazionario e' proprio la firma che serve a nominare un residuo.
        // `approfondimento` a 1024 misura 2297,1875 — il ,1875 e' la discesa
        // della riga del breadcrumb con `data-trim` (core.css:14224). Salvato
        // come 2297, il confronto con Figma dava −1 e la causa restava fuori
        // dal numero; con la frazione, Figma esce esatto. Un arrotondamento
        // non e' una semplificazione: e' la cancellazione dell'unica cifra che
        // distingue «giusto» da «vicino».
        return {
          doc: Math.round(fondo * 10000) / 10000,
          docScroll: Math.round(document.documentElement.scrollHeight),
          header: box(q('header')), main: box(q('main')), footer: box(q('footer')),
          nImg: document.querySelectorAll('main img').length,
          nContent: document.querySelectorAll('main > .content').length,
          blocchi: [...document.querySelectorAll('main > .content')].map(n => ({
            cls: n.className, id: n.id || null,
            h: Math.round(n.getBoundingClientRect().height * 100) / 100,
          })),
        }
      })
      // ⚠ `fullPage` di Playwright ritaglia a `document.documentElement.scrollHeight`,
      // cioe' ESATTAMENTE la quantita' che sopra abbiamo dimostrato agganciata al
      // viewport: su una pagina piu' corta della finestra lo scatto esce alto quanto
      // la finestra, con una fascia vuota in fondo. La correzione era stata applicata
      // alla MISURA e non all'IMMAGINE — stesso difetto, due portatori. Si ritaglia
      // all'altezza misurata.
      if (!SOLO_MISURE)
        await pg.screenshot({ path: join(OUT, `${nome}-${L}.png`), fullPage: true,
                              clip: { x: 0, y: 0, width: L, height: misure.doc } })
      esito.push({ nome, larghezza: L, fermato, immaginiAZero: zero, ...misure })
      process.stderr.write(`${nome} @${L} h=${misure.doc}\n`)
    } catch (e) {
      esito.push({ nome, larghezza: L, errore: e.message })
      process.stderr.write(`ERRORE ${nome} @${L}: ${e.message}\n`)
    }
    await pg.close()
  }
}
await b.close(); srv.kill()
for (const f of artefatti) { try { unlinkSync(f) } catch (e) {} }
// il rapporto di questa esecuzione, non un rimpiazzo di quello completo: uno
// script che salta i già fatti ha per forza un esito parziale
writeFileSync(join(OUT, esito.length ? 'misure-ultima-corsa.json' : 'misure-vuoto.json'), JSON.stringify(esito, null, 1))
{
  // le righe di `kit-altezze.tsv` che questa corsa ha rimisurato: si FONDONO con
  // quelle esistenti, mai sostituite in blocco (una corsa su `--pagine=a,b`
  // cancellerebbe le altre 48).
  //
  // ⚠ FINO AL 21/08 QUESTO BLOCCO ERA DIETRO `if (SOLO_MISURE)`. Una corsa
  // `--rifai` misurava le altezze con lo stesso identico protocollo, le
  // stampava a schermo e poi le BUTTAVA: il PNG si aggiornava e il numero no.
  // Cioe' la forma piu' pura del difetto che questo progetto ha gia' pagato tre
  // volte — una base che non marcisce quando la si scrive, ma quando si scrive
  // altrove. Se la misura c'e', si scrive.
  const TSV = join(ROOT, 'scratchpad', 'ciclo-schermate', 'kit-altezze.tsv')
  const righe = new Map()
  if (existsSync(TSV)) for (const r of readFileSync(TSV, 'utf8').trim().split('\n')) {
    const [n, w, h] = r.split('\t'); righe.set(`${n}\t${w}`, h)
  }
  let mosse = 0
  for (const e of esito) if (!e.errore) {
    const k = `${e.nome}\t${e.larghezza}`
    if (righe.get(k) !== String(e.doc)) mosse++
    righe.set(k, String(e.doc))
  }
  // ⚠ L'ordine e' per NOME e poi per larghezza NUMERICA. Con `localeCompare`
  // sulla chiave intera le larghezze si ordinavano come stringhe (1024 · 1334 ·
  // 414 · 768) e ogni corsa riscriveva 204 righe: un diff senza contenuto che
  // nasconde quelli veri.
  const chiave = (k) => { const [n, w] = k.split('\t'); return [n, Number(w)] }
  writeFileSync(TSV, [...righe].sort(([a], [b]) => {
    const [na, wa] = chiave(a), [nb, wb] = chiave(b)
    return na.localeCompare(nb) || wa - wb
  }).map(([k, v]) => `${k}\t${v}`).join('\n') + '\n')
  console.error(`kit-altezze.tsv: ${righe.size} righe, ${mosse} mosse in questa corsa`)
}
const err = esito.filter(e => e.errore)
console.error(`\n${esito.length} scatti, ${err.length} errori`)
if (err.length) console.error(err.map(e => `  ${e.nome}@${e.larghezza}: ${e.errore}`).join('\n'))
