// Prova dei controlli «Date: periodo e scadenza» (nuovi/date). Stampa righe OK … / NO … e un totale.
//
// Monta la pagina di prova da sola: copia scratchpad/campi-boxati/modulo/prova.html in __date.html, mette il
// frammento in testa al <form class="form-ui-boxed">, il CSS dopo tema-scuro-proposta.css e lo script dopo
// form-boxed.js (come __date.css e __date.js). Poi la apre sul server della pagina di prova.
//
// USO (dalla radice del repo; il server: python3 -m http.server 8091 -d scratchpad/campi-boxati/modulo):
//   NODE_PATH=$(npm root -g) node consegna/nuova-ui-moduli/nuovi/date/prova.mjs
// Variabili: PROVA_URL (default http://localhost:8091/__date.html), AXE (percorso di axe.min.js).
import { createRequire } from 'node:module'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { readFileSync, writeFileSync, copyFileSync, existsSync } from 'node:fs'

const QUI = dirname(fileURLToPath(import.meta.url))
const RADICE = join(QUI, '../../../..')
const MODULO = join(RADICE, 'scratchpad/campi-boxati/modulo')
const URL = process.env.PROVA_URL || 'http://localhost:8091/__date.html'
const AXE = process.env.AXE || '/tmp/claude-0/-home-user-posteit-code-connect/09fbc9b3-329c-5f24-ad24-5ef594508ad0/scratchpad/axe/node_modules/axe-core/axe.min.js'
const { trovaChromium } = await import(join(RADICE, 'tools/gate/chromium.mjs'))
const require = createRequire(join(process.env.NODE_PATH || '', 'x'))
const { chromium } = require('playwright')

// --- la pagina di prova -------------------------------------------------------------------------------
{
  let s = readFileSync(join(MODULO, 'prova.html'), 'utf8')
  const frammento = readFileSync(join(QUI, 'frammento.html'), 'utf8')
  const ancora = /(<form id="form-1" class="form-ui-boxed"[^>]*>\s*<div class="col-sm-12">\n)/
  if (!ancora.test(s)) throw new Error('prova.html: non trovo il <form class="form-ui-boxed">')
  s = s.replace(ancora, (m) => m + frammento)
  s = s.replace('<link type="text/css" rel="stylesheet" href="assets-da/core/css/tema-scuro-proposta.css">', (m) => m + '\n<link type="text/css" rel="stylesheet" href="__date.css">')
  s = s.replace('<script src="assets-da/core/js/form-boxed.js" charset="utf-8"></script>', (m) => m + '\n        <script src="__date.js" charset="utf-8"></script>')
  if (!s.includes('__date.css') || !s.includes('__date.js')) throw new Error('prova.html: punti di innesto cambiati')
  writeFileSync(join(MODULO, '__date.html'), s)
  copyFileSync(join(QUI, 'stile.css'), join(MODULO, '__date.css'))
  copyFileSync(join(QUI, 'script.js'), join(MODULO, '__date.js'))
}

let ok = 0, no = 0
const esito = (cond, testo, dettaglio) => {
  if (cond) { ok++; console.log('OK ' + testo) } else { no++; console.log('NO ' + testo + (dettaglio !== undefined ? ' — ' + JSON.stringify(dettaglio) : '')) }
}

const browser = await chromium.launch({ executablePath: trovaChromium() })
const erroriJS = []
async function pagina(larghezza = 1024, scuro = false) {
  const p = await browser.newPage({ viewport: { width: larghezza, height: 900 } })
  p.on('pageerror', (e) => erroriJS.push(e.message))
  await p.addInitScript((s) => { try { localStorage.setItem('modulo-prova-tema', s ? 'scuro' : 'chiaro') } catch (e) {} }, scuro)
  await p.goto(URL, { waitUntil: 'load' })
  await p.waitForTimeout(300)
  // giorni visibili strettamente fra l'inizio e una data (per contare la fascia, anche a cavallo di due mesi)
  await p.evaluate(() => { window.attesaBanda = (sel, fine) => { const v = document.querySelector(sel + ' [data-intervallo-inizio]').value.split('/'); const i = v[2] + '-' + v[1] + '-' + v[0]; if (v.length !== 3 || !fine) return -1;
    return [...document.querySelectorAll(sel + ' [data-data]')].filter((b) => b.dataset.data > i && b.dataset.data < fine).length } })
  return p
}
const attivo = (p) => p.evaluate(() => { const a = document.activeElement; return a.dataset.data || a.id || a.className })
const aperto = (p, id) => p.evaluate((id) => !document.querySelector('#' + id + ' .calendario-intervallo').hidden, id)
const val = (p, sel) => p.$eval(sel, (e) => e.value)
// data di oggi e date utili, calcolate nella pagina
const date = async (p) => p.evaluate(() => {
  const o = new Date(); o.setHours(0, 0, 0, 0)
  const iso = (d) => d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2)
  const gma = (d) => ('0' + d.getDate()).slice(-2) + '/' + ('0' + (d.getMonth() + 1)).slice(-2) + '/' + d.getFullYear()
  const meno = (n) => { const d = new Date(o); d.setDate(d.getDate() - n); return d }
  const domani = new Date(o); domani.setDate(o.getDate() + 1)
  const troppo = new Date(o); troppo.setMonth(o.getMonth() - 13)
  return { oggi: iso(o), oggiG: gma(o), domaniG: gma(domani), troppoG: gma(troppo), m40: gma(meno(40)), m20: gma(meno(20)), m40iso: iso(meno(40)) }
})

// ========================================================================================================
// 1. Intervallo: apertura, ARIA, tastiera
// ========================================================================================================
{
  const p = await pagina(1024)
  const D = await date(p)
  // ARIA a riposo
  const aria = await p.evaluate(() => {
    const fs = document.querySelector('#estratto'), dlg = fs.querySelector('.calendario-intervallo'), g = dlg.querySelector('[role=grid]')
    const lbl = dlg.getAttribute('aria-labelledby').split(' ').map((i) => document.getElementById(i)?.textContent).join(' ')
    return { role: dlg.getAttribute('role'), modal: dlg.getAttribute('aria-modal'), lbl, multi: g.getAttribute('aria-multiselectable'), hidden: dlg.hidden,
      req: document.querySelector('#estratto-dal').getAttribute('aria-required'), desc: document.querySelector('#estratto-dal').getAttribute('aria-describedby') }
  })
  esito(aria.role === 'dialog' && aria.modal === 'true' && aria.hidden, 'intervallo: un calendario per gruppo, role=dialog aria-modal, chiuso a riposo', aria)
  esito(/Periodo dell’estratto conto/.test(aria.lbl), 'intervallo: il dialogo prende il nome dalla legenda', aria.lbl)
  esito(aria.multi === 'true', 'intervallo: la griglia è role=grid aria-multiselectable (inizio e fine scelti)')
  esito(aria.req === 'true' && aria.desc === 'estratto-nota', 'intervallo: campo richiesto e descritto dalla nota', aria)

  // barre automatiche (form-boxed.js, data-data-testo)
  await p.click('#estratto-dal'); await p.keyboard.press('Escape')
  await p.focus('#estratto-dal'); await p.keyboard.type('01072026')
  esito(await val(p, '#estratto-dal') === '01/07/2026', 'scrivere in cifre: le barre le mette il campo (01072026 → 01/07/2026)', await val(p, '#estratto-dal'))
  await p.fill('#estratto-dal', '')

  // apertura col tocco sul box
  await p.click('#estratto .form-group:first-child .input-group')
  esito(await aperto(p, 'estratto'), 'tocco sul box di «Dal»: si apre il calendario')
  esito(await attivo(p) === D.oggi, 'il focus va su oggi (nessuna data scritta)', await attivo(p))
  const statoTesto = await p.$eval('#estratto .intervallo-stato', (e) => e.textContent)
  esito(statoTesto === 'Scegli il giorno di inizio', 'riga di stato: «Scegli il giorno di inizio»', statoTesto)
  const oggiCell = await p.$eval('#estratto [data-data="' + D.oggi + '"]', (b) => ({ cur: b.getAttribute('aria-current'), lbl: b.getAttribute('aria-label') }))
  esito(oggiCell.cur === 'date', 'oggi ha aria-current="date"', oggiCell)
  // limite max: dopo oggi i giorni sono barrati e non si raggiungono
  const domani = await p.evaluate(() => { const b = document.querySelector('#estratto .calendario-giorno[aria-current] ')?.closest('td')?.nextElementSibling?.querySelector('button'); return b && { dis: b.getAttribute('aria-disabled'), cls: b.className, lbl: b.getAttribute('aria-label'), td: b.closest('td').getAttribute('role') } })
  if (domani) esito(domani.dis === 'true' && /is-chiusa/.test(domani.cls) && /non disponibile/.test(domani.lbl), 'dopo oggi: giorno barrato, aria-disabled, «non disponibile» nel nome', domani)
  const td = await p.$eval('#estratto td[role=gridcell]', (t) => ({ sel: t.getAttribute('aria-selected') }))
  esito(td.sel === 'false', 'le celle portano aria-selected')
  await p.keyboard.press('ArrowRight')
  esito(await attivo(p) === D.oggi, 'Freccia destra oltre il massimo: il focus resta sull’ultimo giorno ammesso')
  // un giorno barrato non si sceglie
  const barrato = await p.$('#estratto .calendario-giorno.is-chiusa')
  if (barrato) {
    await barrato.click({ force: true })
    const s = await p.$eval('#estratto .intervallo-stato', (e) => e.textContent)
    esito(await aperto(p, 'estratto') && (await val(p, '#estratto-dal')) === '' && /non è disponibile/.test(s), 'tocco su un giorno barrato: non si sceglie, lo dice la riga di stato', s)
  }
  // tastiera: frecce, Home/Fine, PagSu/PagGiù, Maiusc+PagSu
  await p.click('#estratto [data-data="' + D.oggi + '"]').catch(() => {})   // riporta il focus nella griglia (oggi si sceglie: è l'inizio)
  await p.keyboard.press('Escape')
  await p.focus('#estratto-dal')
  await p.keyboard.press('ArrowDown')
  esito(await aperto(p, 'estratto') && await attivo(p) === D.oggi, 'Freccia giù dal campo apre il calendario col focus su un giorno')
  const giorno = async () => p.evaluate(() => document.activeElement.dataset.data)
  const add = (s, n) => { const [a, m, g] = s.split('-').map(Number); const d = new Date(a, m - 1, g + n); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2) }
  await p.keyboard.press('ArrowUp'); esito(await giorno() === add(D.oggi, -7), 'Freccia su: una settimana prima', await giorno())
  await p.keyboard.press('ArrowLeft'); esito(await giorno() === add(D.oggi, -8), 'Freccia sinistra: il giorno prima', await giorno())
  await p.keyboard.press('ArrowDown'); esito(await giorno() === add(D.oggi, -1), 'Freccia giù: una settimana dopo', await giorno())
  await p.keyboard.press('Home')
  const home = await p.evaluate(() => new Date(document.activeElement.dataset.data + 'T00:00').getDay())
  esito(home === 1, 'Home: lunedì della settimana', home)
  await p.keyboard.press('End')
  const fineSett = await p.evaluate(() => { const d = document.activeElement.dataset.data; return { dow: new Date(d + 'T00:00').getDay(), d } })
  // la domenica può stare dopo il massimo: in quel caso il focus resta sul massimo
  esito(fineSett.dow === 0 || fineSett.d === D.oggi, 'Fine: domenica della settimana (o il massimo ammesso)', fineSett)
  const titolo0 = await p.$eval('#estratto .calendario-titolo', (e) => e.textContent)
  await p.keyboard.press('PageUp')
  const titolo1 = await p.$eval('#estratto .calendario-titolo', (e) => e.textContent)
  esito(titolo1 !== titolo0 && /^\d{4}-\d{2}-\d{2}$/.test(await giorno()), 'PagSu: mese precedente, il focus resta su un giorno', [titolo0, titolo1])
  await p.keyboard.press('PageDown')
  esito(await p.$eval('#estratto .calendario-titolo', (e) => e.textContent) === titolo0, 'PagGiù: mese successivo')
  await p.keyboard.press('Shift+PageUp')
  const anno = await p.$eval('#estratto .calendario-titolo', (e) => e.textContent)
  esito(anno !== titolo0 && +anno.slice(-4) <= +titolo0.slice(-4), 'Maiusc+PagSu: un anno indietro (fino al minimo, 12 mesi)', anno)
  const navPrec = await p.$eval('#estratto [data-mese="-1"]', (b) => b.disabled)
  esito(navPrec, 'al minimo (12 mesi indietro) «Mese precedente» è disabilitato')
  // Tab resta nel dialogo
  const giri = []
  for (let i = 0; i < 5; i++) { await p.keyboard.press('Tab'); giri.push(await p.evaluate(() => !!document.activeElement.closest('.calendario-intervallo'))) }
  esito(giri.every(Boolean), 'Tab gira dentro il calendario (focus intrappolato nel dialogo modale)', giri)
  // Esc: chiude, rimette il valore e il focus
  await p.keyboard.press('Escape')
  esito(!(await aperto(p, 'estratto')) && await attivo(p) === 'estratto-dal' && await val(p, '#estratto-dal') === '', 'Esc chiude, rimette i valori di prima e il focus su «Dal»')

  // --- due tocchi da tastiera, con anteprima al focus ---
  await p.fill('#estratto-dal', D.m40); await p.fill('#estratto-al', '')
  await p.focus('#estratto-dal'); await p.keyboard.press('ArrowDown')
  esito(await giorno() === D.m40iso, 'il calendario si apre sulla data scritta nel campo', await giorno())
  await p.keyboard.press('Enter')
  const s1 = await p.$eval('#estratto .intervallo-stato', (e) => e.textContent)
  esito(/^Inizio \d+ \w+, scegli la fine$/.test(s1), 'primo tocco (Invio): «Inizio <giorno>, scegli la fine»', s1)
  esito(await val(p, '#estratto-dal') === D.m40 && await val(p, '#estratto-al') === '', 'primo tocco: «Dal» si riempie, «Al» si svuota')
  const sel1 = await p.$eval('#estratto [data-data="' + D.m40iso + '"]', (b) => ({ sel: b.closest('td').getAttribute('aria-selected'), cls: b.className, lbl: b.getAttribute('aria-label') }))
  esito(sel1.sel === 'true' && /is-inizio/.test(sel1.cls) && /inizio del periodo/.test(sel1.lbl), 'l’inizio è aria-selected e lo dice il nome', sel1)
  for (let i = 0; i < 10; i++) await p.keyboard.press('ArrowRight')
  const ant = await p.evaluate(() => ({ banda: document.querySelectorAll('#estratto td.is-banda.is-anteprima').length, attesa: attesaBanda('#estratto', document.activeElement.dataset.data), fine: document.activeElement.className, lbl: document.activeElement.getAttribute('aria-label') }))
  esito(ant.banda === ant.attesa && ant.banda > 0 && /is-anteprima-fine/.test(ant.fine) && /periodo di 11 giorni/.test(ant.lbl), 'anteprima al focus: fascia sui giorni in mezzo visibili, contorno sulla fine possibile, «periodo di 11 giorni» nel nome', ant)
  // secondo tocco prima del primo → nuovo inizio
  for (let i = 0; i < 14; i++) await p.keyboard.press('ArrowLeft')
  await p.keyboard.press(' ')
  const s2 = await p.$eval('#estratto .intervallo-stato', (e) => e.textContent)
  const nuovoInizio = await giorno()
  esito(/^Inizio/.test(s2) && await aperto(p, 'estratto') && nuovoInizio === add(D.m40iso, -4), 'secondo tocco prima del primo (Spazio): diventa il nuovo inizio, il calendario resta aperto', [s2, nuovoInizio])
  for (let i = 0; i < 7; i++) await p.keyboard.press('ArrowRight')
  await p.keyboard.press('Enter')
  const dal1 = await val(p, '#estratto-dal'), al1 = await val(p, '#estratto-al')
  esito(!(await aperto(p, 'estratto')) && /^\d{2}\/\d{2}\/\d{4}$/.test(dal1) && /^\d{2}\/\d{2}\/\d{4}$/.test(al1), 'secondo tocco: «Al» si riempie e il calendario si chiude', [dal1, al1])
  esito(await attivo(p) === 'estratto-al', 'dopo la scelta il focus torna al campo «Al»', await attivo(p))
  const ann = await p.evaluate(() => new Promise((r) => setTimeout(() => r([...document.querySelectorAll('[aria-live=polite].sr-only')].map((e) => e.textContent).join(' | ')), 150)))
  esito(/Periodo scelto: dal \d+ \w+ \d{4} al \d+ \w+ \d{4}/.test(ann), 'annuncio per i lettori di schermo: «Periodo scelto: dal … al …»', ann)
  // riaperto: fascia e fine, nomi
  await p.click('#estratto-al')
  const ria = await p.evaluate(() => ({ sel: document.querySelectorAll('#estratto td[aria-selected=true]').length, banda: document.querySelectorAll('#estratto td.is-banda').length, attesa: attesaBanda('#estratto', document.querySelector('#estratto .is-fine')?.dataset.data),
    fine: document.querySelector('#estratto .calendario-giorno.is-fine')?.getAttribute('aria-label'), mezzo: document.querySelector('#estratto td.is-banda button')?.getAttribute('aria-label'),
    stato: document.querySelector('#estratto .intervallo-stato').textContent }))
  esito(ria.sel >= 1 && ria.banda === ria.attesa && /fine del periodo, 8 giorni/.test(ria.fine) && /nel periodo/.test(ria.mezzo), 'riaperto: inizio e fine scelti, fascia sui giorni in mezzo, nomi «fine del periodo, 8 giorni» e «nel periodo»', ria)
  esito(/^Periodo dal .* Scegli il giorno di inizio per cambiarlo$/.test(ria.stato), 'riaperto: la riga di stato dice il periodo e che cosa fare', ria.stato)
  // Annulla: valori di prima, focus al campo da cui si è aperto
  await p.keyboard.press('Enter')   // primo tocco: cambia l'inizio
  await p.click('#estratto [data-chiudi]')
  esito(!(await aperto(p, 'estratto')) && await val(p, '#estratto-dal') === dal1 && await val(p, '#estratto-al') === al1 && await attivo(p) === 'estratto-al', '«Annulla»: chiude, rimette i due valori e il focus sul campo da cui si era aperto')

  // --- col puntatore: due tocchi, anteprima in hover, clic fuori ---
  await p.fill('#movimenti-dal', ''); await p.fill('#movimenti-al', '')
  await p.click('#movimenti-dal')
  await p.click('#movimenti [data-mese="-1"]')
  const liberi = p.locator('#movimenti .calendario-giorno:not(.is-chiusa)')
  await liberi.nth(9).click()
  await liberi.nth(4).hover()
  const h0 = await p.evaluate(() => document.querySelectorAll('#movimenti td.is-banda').length)
  await liberi.nth(15).hover(); await p.waitForTimeout(250)
  const h1 = await p.evaluate(() => ({ banda: document.querySelectorAll('#movimenti td.is-banda.is-anteprima').length, fine: document.querySelectorAll('#movimenti .is-anteprima-fine').length }))
  esito(h0 === 0 && h1.banda === 5 && h1.fine === 1, 'anteprima in hover: sopra un giorno dopo l’inizio la fascia arriva lì; prima dell’inizio niente fascia', [h0, h1])
  const colori = await p.evaluate(() => {
    const cs = (s) => getComputedStyle(document.querySelector(s))
    return { banda: cs('#movimenti td.is-banda').backgroundColor, inizio: cs('#movimenti .calendario-giorno.is-inizio').backgroundColor, testoInizio: cs('#movimenti .calendario-giorno.is-inizio').color }
  })
  esito(colori.banda === 'rgb(242, 248, 255)' && colori.inizio === 'rgb(0, 71, 187)' && colori.testoInizio === 'rgb(255, 255, 255)', 'chiaro: fascia #F2F8FF, inizio pieno #0047BB col testo bianco', colori)
  await liberi.nth(15).click()
  esito(!(await aperto(p, 'movimenti')) && (await val(p, '#movimenti-al')) !== '', 'col puntatore: secondo clic fissa la fine e chiude')
  const focusMouse = await p.evaluate(() => document.activeElement.id + ' ' + document.activeElement.classList.contains('focus-mouse'))
  esito(focusMouse === 'movimenti-al true', 'dopo il clic il focus torna senza focus ring (focus-mouse)', focusMouse)
  const prima = [await val(p, '#movimenti-dal'), await val(p, '#movimenti-al')]
  await p.click('#movimenti-al'); await liberi.nth(2).click()
  await p.mouse.click(5, 5)
  esito(!(await aperto(p, 'movimenti')) && (await val(p, '#movimenti-dal')) === prima[0] && (await val(p, '#movimenti-al')) === prima[1], 'clic fuori dal calendario: chiude e rimette i valori (come «Annulla»)')
  // disabilitato
  await p.click('#spese .input-group', { force: true })
  esito(!(await p.evaluate(() => !document.querySelector('#spese .calendario-intervallo').hidden)), 'disabilitato: il tocco non apre il calendario')
  await p.close()
}

// ========================================================================================================
// 2. Intervallo: errori
// ========================================================================================================
{
  const p = await pagina(1024)
  const D = await date(p)
  const err = (id) => p.evaluate((id) => {
    const c = document.getElementById(id), g = c.closest('.form-group')
    const ids = (c.getAttribute('aria-describedby') || '').split(' ')
    const msg = ids.map((i) => document.getElementById(i)).filter((m) => m && m.classList.contains('date-errore')).map((m) => m.textContent)
    return { inv: c.getAttribute('aria-invalid'), cls: g.classList.contains('has-error'), msg: msg.join(' | '), icona: !!document.querySelector('label[for="' + id + '"] .icon[data-stato] img[alt="Errore:"]'),
      n: c.closest('fieldset').querySelectorAll(':scope > .help-block').length }
  }, id)
  // errore già nel markup (risposta del server)
  const r = await err('ricevute-al')
  esito(r.inv === 'true' && r.cls && r.msg === 'La data di fine viene prima di quella di inizio' && r.icona && r.n === 1, 'errore dal server («Al» prima di «Dal»): riletto, un messaggio, aria-invalid, aria-describedby, icona nell’etichetta', r)
  const casi = [
    ['31/02/2026', 'Scrivi una data che esiste, come 01/07/2026', 'data che non esiste'],
    ['0107', 'Scrivi la data per intero: gg/mm/aaaa', 'data incompleta'],
    [D.domaniG, 'La data non può essere dopo oggi', 'dopo oggi'],
    [D.troppoG, 'Puoi andare indietro al massimo di 12 mesi', 'oltre i 12 mesi'],
  ]
  for (const [v, atteso, nome] of casi) {
    await p.fill('#estratto-dal', v); await p.press('#estratto-dal', 'Tab')
    if (await aperto(p, 'estratto')) await p.keyboard.press('Escape')
    const e = await err('estratto-dal')
    esito(e.inv === 'true' && e.msg === atteso && e.icona, 'errore ' + nome + ': «' + atteso + '»', e)
  }
  // l'errore sparisce mentre si corregge
  await p.fill('#estratto-dal', D.m40)
  const c = await err('estratto-dal')
  esito(c.inv === null && !c.cls && c.msg === '' && !c.icona && c.n === 0, 'correggendo, l’errore sparisce subito (aria-invalid, messaggio, icona)', c)
  await p.fill('#estratto-dal', D.m20); await p.press('#estratto-dal', 'Tab')
  await p.fill('#estratto-al', D.m40); await p.press('#estratto-al', 'Tab')
  const o = await err('estratto-al'), od = await err('estratto-dal')
  esito(o.msg === 'La data di fine viene prima di quella di inizio' && od.inv === null, '«Al» prima di «Dal»: errore solo su «Al»', [o, od])
  // form-boxed.js all'uscita da un campo segnato toglie i segni (non conosce questo controllo): devono restare
  await p.focus('#ricevute-al'); await p.keyboard.press('Tab')
  const dopo = await err('ricevute-al')
  esito(dopo.inv === 'true' && dopo.cls && dopo.msg && dopo.n === 1, 'uscendo da un campo in errore, l’errore resta (non lo cancella il validatore del modulo)', dopo)
  // invio: campi vuoti richiesti → riepilogo
  await p.fill('#estratto-dal', ''); await p.fill('#estratto-al', '')
  await p.fill('#scadenza-m', ''); await p.fill('#scadenza-a', '')
  await p.click('button[type=submit][form=form-1]')
  await p.waitForTimeout(200)
  const rie = await p.evaluate(() => {
    const r = document.querySelector('[data-riepilogo-errori]')
    return { vis: !r.hidden, att: document.activeElement === r, voci: [...r.querySelectorAll('a[data-date-campo]')].map((a) => a.getAttribute('data-date-campo') + ': ' + a.textContent), titolo: r.querySelector('[data-riepilogo-titolo]').textContent, tutte: r.querySelectorAll('li').length }
  })
  esito(rie.vis && rie.att, 'invio: il riepilogo si apre e prende il focus', rie)
  esito(rie.voci.includes('estratto-dal: Inserisci la data di inizio') && rie.voci.includes('estratto-al: Inserisci la data di fine') && rie.voci.includes('scadenza-m: Inserisci la data di scadenza della carta'), 'invio: le voci dei campi vuoti richiesti entrano nel riepilogo', rie.voci)
  esito(new RegExp('Controlla ' + rie.tutte + ' campi').test(rie.titolo), 'il conteggio del riepilogo comprende le voci nuove', rie.titolo)
  await p.click('[data-riepilogo-errori] a[data-date-campo="estratto-dal"]')
  esito(await attivo(p) === 'estratto-dal', 'la voce del riepilogo porta al campo')
  await p.fill('#estratto-dal', D.m40); await p.fill('#estratto-al', D.m20); await p.press('#estratto-al', 'Tab')
  if (await aperto(p, 'estratto')) await p.keyboard.press('Escape')
  const rie2 = await p.evaluate(() => [...document.querySelectorAll('[data-riepilogo-errori] a[data-date-campo^="estratto"]')].length)
  esito(rie2 === 0, 'corretto il periodo, le sue voci escono dal riepilogo', rie2)
  await p.close()
}

// ========================================================================================================
// 3. Mese e anno
// ========================================================================================================
{
  const p = await pagina(414)
  const attr = await p.evaluate(() => ['scadenza-m', 'scadenza-a'].map((i) => { const c = document.getElementById(i); return [c.autocomplete, c.inputMode, c.maxLength, document.querySelector('label[for=' + i + ']').textContent.trim()] }))
  esito(attr[0][0] === 'cc-exp-month' && attr[1][0] === 'cc-exp-year' && attr[0][1] === 'numeric' && attr[0][2] === 2 && attr[1][2] === 4, 'mese e anno: due box, autocomplete cc-exp-month / cc-exp-year, tastiera numerica', attr)
  esito(attr[0][3] === 'Mese' && attr[1][3] === 'Anno', 'ogni box ha la sua etichetta («Mese», «Anno»)')
  const fs = await p.evaluate(() => { const f = document.querySelector('#scadenza'); return [f.tagName, f.querySelector('legend').textContent] })
  esito(fs[0] === 'FIELDSET' && fs[1] === 'Scadenza della carta', 'gruppo: fieldset con la legenda «Scadenza della carta»')
  const err = (id) => p.evaluate((id) => { const c = document.getElementById(id); const ids = (c.getAttribute('aria-describedby') || '').split(' ');
    return { inv: c.getAttribute('aria-invalid'), msg: ids.map((i) => document.getElementById(i)).filter((m) => m && m.classList.contains('date-errore')).map((m) => m.textContent).join(' | ') } }, id)
  await p.focus('#scadenza-m'); await p.keyboard.type('a1')
  esito(await val(p, '#scadenza-m') === '1', 'solo cifre: le lettere non entrano', await val(p, '#scadenza-m'))
  await p.keyboard.press('Tab')
  esito(await val(p, '#scadenza-m') === '01', 'mese a una cifra: prende lo zero, come sulla carta (1 → 01)', await val(p, '#scadenza-m'))
  esito((await err('scadenza-m')).inv === null && (await err('scadenza-a')).inv === null, 'nessun errore finché manca solo l’anno non ancora scritto')
  await p.fill('#scadenza-m', '13'); await p.press('#scadenza-m', 'Tab')
  let e = await err('scadenza-m')
  esito(e.inv === 'true' && e.msg === 'Il mese deve essere un numero da 1 a 12' && (await err('scadenza-a')).inv === null, 'mese che non esiste (13): errore solo sul mese', e)
  await p.fill('#scadenza-m', '09');
  esito((await err('scadenza-m')).inv === null, 'correggendo il mese, l’errore sparisce mentre si scrive')
  await p.focus('#scadenza-a'); await p.keyboard.type('2'); await p.keyboard.press('Tab')
  e = await err('scadenza-a')
  esito(e.msg === 'Scrivi l’anno con 2 cifre, come sulla carta', 'anno a una cifra: «Scrivi l’anno con 2 cifre, come sulla carta»', e)
  const scaduto = await p.evaluate(() => { const o = new Date(); const d = new Date(o.getFullYear(), o.getMonth() - 1, 1); return [('0' + (d.getMonth() + 1)).slice(-2), String(d.getFullYear()).slice(-2), d.getMonth()] })
  await p.fill('#scadenza-m', scaduto[0]); await p.press('#scadenza-m', 'Tab'); await p.fill('#scadenza-a', scaduto[1]); await p.press('#scadenza-a', 'Tab')
  const em = await err('scadenza-m'), ea = await err('scadenza-a')
  esito(em.inv === 'true' && ea.inv === 'true' && /^La carta è scaduta a \w+ \d{4}: usa un’altra carta$/.test(ea.msg) && em.msg === ea.msg, 'carta scaduta (mese scorso): errore sul gruppo, un messaggio, tutti e due i box', [em, ea])
  await p.fill('#scadenza-a', '2031'); await p.press('#scadenza-a', 'Tab')
  esito((await err('scadenza-a')).inv === null && (await err('scadenza-m')).inv === null, 'anno a 4 cifre valido (2031): nessun errore')
  await p.fill('#scadenza-a', ''); await p.click('button[type=submit][form=form-1]')
  e = await err('scadenza-a')
  esito(e.msg === 'La scadenza deve indicare l’anno', 'invio con il solo mese: «La scadenza deve indicare l’anno»', e)
  // errori dal server
  const cc = await err('scadenza-cc-m'), bp = await err('scadenza-bp-a')
  esito(cc.msg === 'Il mese deve essere un numero da 1 a 12' && /scaduta/.test(bp.msg), 'errori dal server (mese 13, carta scaduta): riletti dai valori', [cc, bp])
  await p.close()
}

// ========================================================================================================
// 4. Tema scuro, contrasti, axe, errori JS
// ========================================================================================================
function lum([r, g, b]) { const f = (c) => { c /= 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4 }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b) }
function contrasto(a, b) { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05) }
const rgb = (s) => s.match(/\d+(\.\d+)?/g).slice(0, 3).map(Number)
const axeSrc = existsSync(AXE) ? readFileSync(AXE, 'utf8') : null
for (const scuro of [false, true]) {
  for (const w of [414, 1024]) {
    const p = await pagina(w, scuro)
    const tema = scuro ? 'scuro' : 'chiaro'
    esito(await p.evaluate(() => document.documentElement.classList.contains('tema-scuro')) === scuro, `${tema} ${w}: tema applicato`)
    await p.click('#movimenti-dal'); await p.click('#movimenti [data-mese="-1"]')
    const liberi = p.locator('#movimenti .calendario-giorno:not(.is-chiusa)')
    await liberi.nth(3).click(); await liberi.nth(12).hover(); await p.waitForTimeout(250)   // le transizioni finiscono in 0,1 s
    const c = await p.evaluate(() => {
      const cs = (s) => getComputedStyle(document.querySelector(s))
      const dlg = cs('#movimenti .calendario-intervallo')
      return { box: dlg.backgroundColor, stato: cs('#movimenti .intervallo-stato').color, banda: cs('#movimenti td.is-banda').backgroundColor, testoBanda: cs('#movimenti td.is-banda button').color,
        inizio: cs('#movimenti .is-inizio').backgroundColor, testoInizio: cs('#movimenti .is-inizio').color, anello: cs('#movimenti .is-anteprima-fine').boxShadow,
        errore: cs('#ricevute .date-errore').color, sfondo: getComputedStyle(document.body).backgroundColor }
    })
    if (scuro) esito(c.banda === 'rgb(61, 63, 66)' && c.inizio === 'rgb(238, 220, 0)' && c.testoInizio === 'rgb(26, 28, 30)' && c.errore === 'rgb(242, 166, 166)', `scuro ${w}: fascia #3D3F42, inizio #EEDC00 col testo #1A1C1E, errore #F2A6A6`, c)
    const misure = {
      'riga di stato sul calendario': [c.stato, c.box, 4.5],
      'giorno nella fascia': [c.testoBanda, c.banda, 4.5],
      'giorno d’inizio': [c.testoInizio, c.inizio, 4.5],
      'contorno dell’anteprima sulla fascia': [c.anello, c.banda, 3],
      'contorno dell’anteprima sul calendario': [c.anello, c.box, 3],
      'messaggio d’errore sulla pagina': [c.errore, c.sfondo === 'rgba(0, 0, 0, 0)' ? 'rgb(255,255,255)' : c.sfondo, 4.5],
    }
    for (const [nome, [a, b, soglia]] of Object.entries(misure)) {
      const k = contrasto(rgb(a), rgb(b))
      esito(k >= soglia, `${tema} ${w}: contrasto ${nome} ${k.toFixed(2)}:1 (≥ ${soglia})`)
    }
    if (axeSrc) {
      await p.addScriptTag({ content: axeSrc })
      const sez = await p.evaluate(() => { const h = [...document.querySelectorAll('h2.area-heading')].find((x) => /Date: periodo e scadenza/.test(x.textContent)); h.closest('.main-pills').id = 'sez-date'; return true })
      const res = await p.evaluate(async () => { const r = await window.axe.run('#sez-date', { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'] }); return r.violations.map((v) => v.id + ' (' + v.nodes.length + '): ' + v.nodes.slice(0, 2).map((n) => n.target.join(' ')).join(', ')) })
      esito(res.length === 0, `${tema} ${w}: axe pulito sulla sezione, calendario aperto con l’anteprima`, res)
      if (!scuro && w === 1024) {   // controllo positivo: axe vede davvero la sezione (un'etichetta tolta è un errore)
        const ctl = await p.evaluate(async () => { const l = document.querySelector('label[for=scadenza-m]'), t = l.cloneNode(true); l.remove();
          const r = await window.axe.run('#sez-date', { runOnly: ['wcag2a'] }); document.querySelector('#scadenza-m').before(t); return r.violations.map((v) => v.id) })
        esito(ctl.includes('label'), 'controllo positivo: axe trova un’etichetta tolta nella sezione', ctl)
      }
    } else esito(false, 'axe-core non trovato: ' + AXE)
    await p.close()
  }
}
esito(erroriJS.length === 0, 'nessun errore JS in pagina', erroriJS)
await browser.close()
console.log(`\n${ok} OK, ${no} NO`)
process.exit(no ? 1 : 0)
