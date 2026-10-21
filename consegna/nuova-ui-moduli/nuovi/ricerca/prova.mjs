// Prova dei tre controlli «Ricerca e indirizzo»: comportamento, tastiera, ARIA, compilazione dell'indirizzo, tema scuro,
// axe, errori JS. Stampa righe «OK …» / «NO …».
// Uso (dalla radice del repo, server su 8091 che serve scratchpad/campi-boxati/modulo):
//   NODE_PATH=$(npm root -g) node consegna/nuova-ui-moduli/nuovi/ricerca/prova.mjs
// La pagina di prova è modulo/__ricerca.html: prova.html col frammento in testa al modulo, __ricerca.css e __ricerca.js.
import { createRequire } from 'node:module'
import { join } from 'node:path'
import { readFileSync } from 'node:fs'
const require = createRequire(join(process.env.NODE_PATH, 'x'))
const { chromium } = require('playwright')
const { trovaChromium } = await import(new URL('../../../../tools/gate/chromium.mjs', import.meta.url))
const AXE = process.env.AXE || '/tmp/claude-0/-home-user-posteit-code-connect/09fbc9b3-329c-5f24-ad24-5ef594508ad0/scratchpad/axe/node_modules/axe-core/axe.min.js'
const URL_PROVA = process.env.URL_PROVA || 'http://localhost:8091/__ricerca.html'

let ok = 0, no = 0
function esito(cond, testo, extra) {
  if (cond) { ok++; console.log('OK ' + testo) } else { no++; console.log('NO ' + testo + (extra !== undefined ? ' → ' + JSON.stringify(extra) : '')) }
}
const attendi = (p, ms) => p.waitForTimeout(ms)

const browser = await chromium.launch({ executablePath: trovaChromium() })
async function pagina(w = 1024) {
  const p = await browser.newPage({ viewport: { width: w, height: 900 } })
  p.errori = []
  p.on('pageerror', e => p.errori.push(e.message))
  p.on('console', m => { if (m.type() === 'error' && !/favicon|Failed to load resource/.test(m.text())) p.errori.push(m.text()) })
  await p.goto(URL_PROVA, { waitUntil: 'load' })
  await attendi(p, 300)
  return p
}
const val = (p, sel) => p.$eval(sel, e => e.value)
const attr = (p, sel, a) => p.$eval(sel, (e, a) => e.getAttribute(a), a)
const attivo = p => p.evaluate(() => document.activeElement && (document.activeElement.id || document.activeElement.className || document.activeElement.tagName))

for (const w of [1024, 414]) {
  console.log(`\n— larghezza ${w}`)
  /* ---------------- 1. barra di ricerca ---------------- */
  let p = await pagina(w)
  const r = '#ricerca-sito'
  esito(await p.$eval(r, e => !!e.closest('[role=search]') && e.closest('[role=search]').getAttribute('aria-label') === 'Poste Italiane'), 'ricerca: landmark role=search con nome')
  esito(await p.$eval(r, e => e.labels[0] && e.labels[0].textContent.trim() === 'Cerca in Poste Italiane'), 'ricerca: etichetta visibile collegata')
  esito(await attr(p, r, 'role') === 'combobox' && await attr(p, r, 'aria-expanded') === 'false', 'ricerca: combobox chiusa')
  esito(await p.$eval('.form-group-ricerca .input-group', e => Math.round(e.getBoundingClientRect().height) === 66 && getComputedStyle(e).borderTopLeftRadius === '16px'), 'ricerca: box 66, raggio 16')
  esito(await p.$eval('#ricerca-sito', e => e.closest('.form-group').querySelector('[data-cancella]').hidden), 'ricerca: × nascosta a campo vuoto')
  await p.click('label[for=ricerca-sito]'); await p.keyboard.type('pac')
  await attendi(p, 650)
  const opz = await p.$$eval('#' + await attr(p, r, 'aria-controls') + ' [role=option]', o => o.map(x => x.textContent))
  esito(await attr(p, r, 'aria-expanded') === 'true' && opz.length >= 2, 'ricerca: suggerimenti aperti scrivendo «pac»', opz)
  esito(!(await p.$eval(r, e => e.closest('.form-group').querySelector('[data-cancella]').hidden)), 'ricerca: × visibile col testo')
  await p.keyboard.press('ArrowDown')
  esito(!!(await attr(p, r, 'aria-activedescendant')), 'ricerca: Freccia giù attiva la prima voce (aria-activedescendant)')
  await p.keyboard.press('Enter'); await attendi(p, 200)
  const es1 = await p.$eval('#ricerca-sito', e => e.closest('[role=search]').querySelector('.ricerca-esito').textContent)
  esito(/risultat/.test(es1) && /«(Pacco ordinario|Spedire un pacco)»/.test(es1), 'ricerca: la scelta di un suggerimento avvia la ricerca', es1)
  esito(await attr(p, r, 'aria-expanded') === 'false', 'ricerca: elenco chiuso dopo la scelta')
  esito(await p.$eval('.ricerca-esito', e => e.getAttribute('role') === 'status'), 'ricerca: esito in una regione role=status')
  // Invio sul testo scritto: cerca e NON invia il modulo
  let inviato = false
  await p.exposeFunction('__ricercaInvio', () => { inviato = true })
  await p.evaluate(() => document.getElementById('form-1').addEventListener('submit', () => window.__ricercaInvio(), true))
  await p.fill(r, ''); await p.keyboard.type('posteid spid'); await p.keyboard.press('Enter'); await attendi(p, 200)
  const es2 = await p.$eval('.ricerca-esito', e => e.textContent)
  esito(/1 risultato per «posteid spid»/.test(es2) && !inviato, 'ricerca: Invio cerca il testo scritto (più parole) e non invia il modulo', es2)
  await p.fill(r, ''); await p.keyboard.type('zzzz'); await p.keyboard.press('Enter'); await attendi(p, 200)
  esito(/Nessun risultato/.test(await p.$eval('.ricerca-esito', e => e.textContent)), 'ricerca: nessun risultato detto con un suggerimento')
  // tastiera: dal campo, Tab → × → «Cerca»
  await p.fill(r, 'pacco'); await p.focus(r)
  await p.keyboard.press('Tab'); const t1 = await p.evaluate(() => document.activeElement.getAttribute('aria-label'))
  await p.keyboard.press('Tab'); const t2 = await p.evaluate(() => document.activeElement.textContent.trim())
  esito(t1 === 'Cancella la ricerca' && t2 === 'Cerca', 'ricerca: ordine di Tab campo → × → Cerca', [t1, t2])
  esito(await p.evaluate(() => getComputedStyle(document.activeElement).outlineStyle !== 'none' && parseFloat(getComputedStyle(document.activeElement).outlineWidth) >= 2), 'ricerca: focus ring su «Cerca» da tastiera')
  await p.keyboard.press('Shift+Tab'); await p.keyboard.press('Enter'); await attendi(p, 150)
  esito(await val(p, r) === '' && await attivo(p) === 'ricerca-sito', 'ricerca: la × svuota e rimette il focus nel campo')
  esito(await p.$eval('.ricerca-esito', e => e.textContent === ''), 'ricerca: svuotato il campo, l’esito sparisce')
  await p.click('.ricerca-avvia')
  esito(/Scrivi che cosa cerchi/.test(await p.$eval('.ricerca-esito', e => e.textContent)), 'ricerca: «Cerca» a campo vuoto chiede il testo')
  const area = await p.$eval('#ricerca-glossario', e => {
    const b = e.closest('.input-group').querySelector('[data-cancella]'); const a = getComputedStyle(b, '::after')
    return { h: b.closest('.input-group-addon').getBoundingClientRect().height, after: a.content }
  })
  esito(area.h >= 48 && area.after !== 'none', 'ricerca: area di tocco della × alta quanto il box', area)
  esito(!(await p.$eval('#ricerca-glossario', e => e.closest('.form-group').querySelector('[data-cancella]').hidden)), 'ricerca compilata: × visibile al caricamento')

  /* ---------------- 2. indirizzo ---------------- */
  const ac = await p.$$eval('#residenza-campi [autocomplete]', l => l.map(e => e.getAttribute('autocomplete')))
  esito(JSON.stringify(ac) === JSON.stringify(['address-line1', 'postal-code', 'address-level2', 'address-level1']), 'indirizzo: autocomplete del browser sui quattro campi', ac)
  esito(await p.$eval('#residenza-campi', e => e.hidden) && await p.$eval('#residenza-via', e => e.disabled), 'indirizzo: campi nascosti e disabilitati finché non c’è un indirizzo')
  esito(await p.$eval('#residenza-cerca', e => e.required), 'indirizzo: la ricerca è richiesta finché i campi sono chiusi')
  esito(await attr(p, '.indirizzo-a-mano', 'aria-expanded') === 'false' && await p.$eval('.indirizzo-a-mano', e => !e.hidden && e.getBoundingClientRect().height >= 48), 'indirizzo: «Inseriscilo a mano» visibile, aria-expanded=false, area 48')
  esito(!(await p.$eval('#spedizione-campi', e => e.hidden)) && !(await p.$eval('#spedizione-cerca', e => e.required)), 'indirizzo compilato: campi aperti, ricerca non richiesta')
  await p.click('label[for=residenza-cerca]'); await p.keyboard.type('garibaldi 12')
  await attendi(p, 100)
  esito(/Cerco l’indirizzo/.test(await p.$eval('#residenza-cerca', e => document.getElementById(e.getAttribute('aria-controls')).textContent)), 'indirizzo: riga «Cerco l’indirizzo…» mentre arriva la risposta')
  await attendi(p, 700)
  const voci = await p.$$eval('#' + await attr(p, '#residenza-cerca', 'aria-controls') + ' [role=option]', o => o.map(x => x.innerText.replace(/\s+/g, ' ').trim()))
  esito(voci.length === 2 && voci.every(v => /Via Garibaldi 12/.test(v)) && /Fara in Sabina/.test(voci[1]), 'indirizzo: due voci ricche (titolo + dettaglio) per «garibaldi 12»', voci)
  await p.keyboard.press('ArrowDown'); await p.keyboard.press('ArrowDown'); await p.keyboard.press('Enter'); await attendi(p, 200)
  const comp = await p.evaluate(() => ['via', 'cap', 'comune', 'provincia'].map(k => document.getElementById('residenza-' + k).value))
  esito(JSON.stringify(comp) === JSON.stringify(['Via Garibaldi 12', '02032', 'Fara in Sabina', 'RI']), 'indirizzo: la scelta (seconda voce, da tastiera) compila i quattro campi giusti', comp)
  esito(!(await p.$eval('#residenza-campi', e => e.hidden)) && !(await p.$eval('#residenza-cap', e => e.disabled)), 'indirizzo: dopo la scelta i campi compaiono sotto')
  esito(await attivo(p) === 'residenza-cerca', 'indirizzo: il focus resta nella ricerca')
  await attendi(p, 150)
  esito(/Indirizzo inserito nei campi qui sotto: Via Garibaldi 12, 02032 Fara in Sabina RI/.test(await p.$eval('fieldset[data-indirizzo] [role=status]', e => e.textContent)), 'indirizzo: la compilazione si annuncia')
  esito(await p.$eval('.indirizzo-a-mano', e => e.hidden && e.getAttribute('aria-expanded') === 'true'), 'indirizzo: «Inseriscilo a mano» si chiude (aria-expanded=true)')
  esito(await p.$eval('label[for=residenza-cap]', e => parseFloat(getComputedStyle(e).fontSize) === 14), 'indirizzo: etichette alzate a 14 coi valori compilati')
  await p.close()

  // inserimento a mano, normalizzazioni e validazione
  p = await pagina(w)
  await p.focus('.indirizzo-a-mano'); await p.keyboard.press('Enter'); await attendi(p, 100)
  esito(await attivo(p) === 'residenza-via' && !(await p.$eval('#residenza-campi', e => e.hidden)), 'a mano: Invio su «Inseriscilo a mano» apre i campi vuoti e porta il focus su Via')
  esito((await p.evaluate(() => ['via', 'cap', 'comune', 'provincia'].map(k => document.getElementById('residenza-' + k).value).join(''))) === '', 'a mano: campi vuoti')
  await p.keyboard.type('Via Salaria 40')
  await p.keyboard.press('Tab'); esito(await attivo(p) === 'residenza-cap', 'a mano: Tab da Via a CAP')
  await p.keyboard.type('021')
  await p.keyboard.press('Tab'); await p.keyboard.type('Rieti')
  await p.keyboard.press('Tab'); await p.keyboard.type('rieti'); await p.keyboard.press('Tab')
  esito(await val(p, '#residenza-provincia') === 'RI', 'a mano: «rieti» nella provincia diventa la sigla RI', await val(p, '#residenza-provincia'))
  await p.evaluate(() => document.getElementById('form-1').requestSubmit()); await attendi(p, 300)
  esito(await p.$eval('#residenza-cap', e => e.getAttribute('aria-invalid') === 'true' && e.closest('.form-group').classList.contains('has-error')
    && /Il CAP deve avere 5 cifre/.test(e.closest('.form-group').querySelector('.help-block').textContent)), 'validazione: CAP di 3 cifre in errore col messaggio')
  esito(await p.$eval('#residenza-cap', e => { const d = e.getAttribute('aria-describedby').split(' '); return d.length === 2 && document.getElementById(d[0]).classList.contains('help-block') }), 'validazione: errore prima della nota in aria-describedby')
  esito(!(await p.$eval('#residenza-provincia', e => e.closest('.form-group').classList.contains('has-error'))), 'validazione: provincia RI valida')
  esito(await p.$eval('#residenza-cerca', e => !e.closest('.form-group').classList.contains('has-error')), 'validazione: la ricerca non è in errore se i campi sono aperti')
  await p.fill('#residenza-cap', '02100'); await p.focus('#residenza-provincia'); await attendi(p, 100)
  esito(!(await p.$eval('#residenza-cap', e => e.closest('.form-group').classList.contains('has-error'))), 'validazione: CAP corretto, l’errore sparisce all’uscita')
  await p.fill('#residenza-provincia', 'XY'); await p.focus('#residenza-via')
  await p.evaluate(() => document.getElementById('form-1').requestSubmit()); await attendi(p, 300)
  esito(await p.$eval('#residenza-provincia', e => e.closest('.form-group').classList.contains('has-error') && /sigla della provincia/.test(e.closest('.form-group').querySelector('.help-block').textContent)), 'validazione: sigla di provincia inesistente in errore')
  await p.close()

  p = await pagina(w)
  await p.evaluate(() => document.getElementById('form-1').requestSubmit()); await attendi(p, 300)
  esito(await p.$eval('#residenza-cerca', e => e.closest('.form-group').classList.contains('has-error') && /inseriscilo a mano/.test(e.closest('.form-group').querySelector('.help-block').textContent)), 'validazione: senza indirizzo l’errore va sulla ricerca e indica le due strade')
  esito(await p.$eval('[data-riepilogo-errori]', e => !!e.querySelector('a[href="#residenza-cerca"]')), 'validazione: la ricerca dell’indirizzo è nel riepilogo degli errori')
  await p.click('.indirizzo-a-mano'); await attendi(p, 100)
  esito(await p.$eval('#residenza-cerca', e => !e.closest('.form-group').classList.contains('has-error') && !e.hasAttribute('aria-invalid')), 'validazione: aprendo i campi a mano l’errore della ricerca si toglie')
  esito(await p.$eval('[data-riepilogo-errori]', e => !e.querySelector('a[href="#residenza-cerca"]')), 'validazione: e la sua voce esce dal riepilogo')
  await p.close()

  /* ---------------- 3. filtri ---------------- */
  p = await pagina(w)
  const cont = () => p.$eval('[data-filtri-conteggio]', e => e.textContent)
  const chips = () => p.$$eval('.filtro-applicato', l => l.map(b => b.getAttribute('aria-label')))
  esito(await cont() === '6 movimenti' && (await p.$$eval('.filtri-risultati > li', l => l.length)) === 6, 'filtri: conteggio e elenco iniziali (Bonifici + Bollettini, 3 mesi)', await cont())
  esito(JSON.stringify(await chips()) === JSON.stringify(['Togli il filtro Bonifici', 'Togli il filtro Bollettini']), 'filtri: due chip applicate con nome che contiene il testo visibile', await chips())
  esito(await p.$eval('[data-filtri-quanti]', e => e.textContent) === '2', 'filtri: numero dei filtri attivi')
  esito(await p.$$eval('.filtri fieldset', l => l.every(f => f.querySelector('legend'))) && await p.$$eval('.filtri input[name=filtri-tipo]', l => l.every(i => i.type === 'checkbox')), 'filtri: gruppi con legenda, il tipo è un gruppo di checkbox')
  await p.focus('#filtro-ricariche'); await p.keyboard.press('Space'); await attendi(p, 700)
  esito(await cont() === '8 movimenti', 'filtri: Spazio sulla chip «Ricariche» la sceglie e aggiorna il conteggio', await cont())
  esito(/8 movimenti/.test(await p.$eval('[data-filtri-annuncio]', e => e.textContent)) && await attr(p, '[data-filtri-annuncio]', 'role') === 'status', 'filtri: risultati aggiornati annunciati (role=status)')
  await p.focus('.filtro-applicato'); await p.keyboard.press('Enter'); await attendi(p, 200)
  esito(await p.$eval('#filtro-bonifici', e => !e.checked) && await cont() === '5 movimenti', 'filtri: Invio sulla × di «Bonifici» lo toglie', await cont())
  esito(await p.evaluate(() => document.activeElement.getAttribute('aria-label')) === 'Togli il filtro Bollettini', 'filtri: il focus passa alla chip successiva')
  esito(/Filtro Bonifici tolto\. 5 movimenti/.test(await p.$eval('[data-filtri-annuncio]', e => e.textContent)), 'filtri: la rimozione si annuncia col conteggio')
  esito(await p.evaluate(() => { const s = getComputedStyle(document.activeElement); return s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) >= 2 }), 'filtri: focus ring sulla chip applicata')
  esito(await p.$eval('.filtro-applicato', e => e.getBoundingClientRect().height >= 48), 'filtri: chip applicata alta 48')
  await p.click('label[for=filtri-periodo-7]'); await attendi(p, 100)
  esito((await chips()).includes('Togli il filtro Ultimi 7 giorni') && await cont() === '2 movimenti', 'filtri: un periodo diverso da quello di partenza è un filtro applicato', await cont())
  await p.click('.filtro-applicato[aria-label="Togli il filtro Ultimi 7 giorni"]'); await attendi(p, 100)
  esito(await p.$eval('#filtri-periodo-90', e => e.checked), 'filtri: togliendo il periodo si torna a «Ultimi 3 mesi»')
  await p.click('.filtri-azzera'); await attendi(p, 200)
  esito(await cont() === '13 movimenti' && await p.$eval('.filtri-applicati', e => e.hidden), 'filtri: «Azzera filtri» toglie tutto e nasconde i filtri applicati', await cont())
  esito(await attivo(p) === 'filtro-bonifici', 'filtri: dopo «Azzera» il focus va al primo filtro')
  await p.click('label[for=filtri-periodo-7]'); await p.click('label[for=filtro-prelievi]'); await attendi(p, 100)
  esito(await cont() === 'Nessun movimento con questi filtri', 'filtri: nessun risultato detto in chiaro')
  // idempotenza: lo script caricato due volte non raddoppia niente
  await p.addScriptTag({ url: '__ricerca.js' }); await attendi(p, 200)
  esito(await p.$$eval('fieldset[data-indirizzo]', l => l.every(f => f.querySelectorAll(':scope > [role=status]').length <= 1)), 'idempotenza: secondo caricamento senza regioni doppie')
  await p.click('label[for=filtro-prelievi]'); await attendi(p, 100)
  esito(await p.$eval('#filtro-prelievi', e => !e.checked) && (await chips()).length === 1, 'idempotenza: un clic fa una cosa sola')
  esito(p.errori.length === 0, 'nessun errore JavaScript', p.errori)
  await p.close()

  /* ---------------- axe e tema scuro ---------------- */
  for (const scuro of [false, true]) {
    p = await pagina(w)
    if (scuro) await p.evaluate(() => document.documentElement.classList.add('tema-scuro'))
    // apre un elenco di suggerimenti e un indirizzo compilato, per controllare anche loro
    await p.click('label[for=residenza-cerca]'); await p.keyboard.type('roma'); await attendi(p, 800); await p.keyboard.press('ArrowDown')
    await p.addScriptTag({ content: readFileSync(AXE, 'utf8') })
    const ris = await p.evaluate(async () => {
      const h = [...document.querySelectorAll('h2')].find(x => x.textContent.trim() === 'Ricerca e indirizzo')
      const r = await window.axe.run(h.closest('.main-pills'), { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] } })
      return r.violations.map(v => v.id + ': ' + v.nodes.map(n => n.target.join(' ')).slice(0, 3).join(' | '))
    })
    esito(ris.length === 0, `axe ${scuro ? 'scuro' : 'chiaro'}: 0 violazioni (con l’elenco aperto)`, ris)
    if (scuro) {
      const c = await p.evaluate(() => ({
        aMano: getComputedStyle(document.querySelector('.indirizzo-a-mano')).color,
        chip: getComputedStyle(document.querySelector('.filtro-applicato')).borderTopColor,
        chipTesto: getComputedStyle(document.querySelector('.filtro-applicato')).color,
        cerca: getComputedStyle(document.querySelector('.ricerca-avvia')).color,
        entrata: getComputedStyle(document.querySelector('.filtri-risultato-importo.is-entrata')).color,
        box: getComputedStyle(document.querySelector('.form-group-ricerca .input-group')).backgroundColor
      }))
      esito(c.aMano === 'rgb(238, 220, 0)' && c.cerca === 'rgb(238, 220, 0)', 'scuro: «Inseriscilo a mano» e «Cerca» nel giallo d’interazione', c)
      esito(c.chip === 'rgb(152, 155, 159)' && c.chipTesto === 'rgb(255, 255, 255)', 'scuro: chip applicata bordo #989B9F, testo bianco', c)
      esito(c.entrata === 'rgb(125, 217, 160)' && c.box === 'rgb(49, 51, 53)', 'scuro: entrate in #7DD9A0, box #313335', c)
    }
    esito(p.errori.length === 0, `nessun errore JavaScript (${scuro ? 'scuro' : 'chiaro'})`, p.errori)
    await p.close()
  }
}

await browser.close()
console.log(`\n${ok} OK, ${no} NO`)
process.exit(no ? 1 : 0)
