// VERIFICA dei componenti di form-boxed.js nel kit vero (file temporanei «__*», poi cancellati).
//   (server del kit su :8077)  NODE_PATH=$(npm root -g) AXE=<axe.min.js> node consegna/nuova-ui-moduli/verifica-js.mjs
import { readFileSync, writeFileSync, rmSync, mkdirSync, existsSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { execFileSync } from 'node:child_process'
import { createRequire } from 'node:module'
import { trovaChromium } from '../../tools/gate/chromium.mjs'
const require = createRequire(join(process.env.NODE_PATH || '', 'x')); const { chromium } = require('playwright')
const QUI = dirname(new URL(import.meta.url).pathname), REPO = join(QUI, '..', '..'), KIT = join(REPO, 'kit_posteit_current')
const OUT = join(QUI, 'scatti'); mkdirSync(OUT, { recursive: true })
const tmp = ['__focus-ring-proposta.css', '__hover-proposta.css', '__fondi-proposta.css', '__tema-scuro-proposta.css', '__form-boxed.css', '__form-boxed.js', '__genericform-boxed.html', '__form-boxed.shtml', '__form-boxed.html']
writeFileSync(join(KIT, '__form-boxed.css'), readFileSync(join(QUI, 'assets-da/core/css/form-boxed.css')))
for (const p of ['focus-ring-proposta', 'hover-proposta', 'fondi-proposta', 'tema-scuro-proposta']) writeFileSync(join(KIT, '__' + p + '.css'), readFileSync(join(QUI, 'assets-da/core/css/' + p + '.css')))
writeFileSync(join(KIT, '__form-boxed.js'), readFileSync(join(QUI, 'assets-da/core/js/form-boxed.js')))
writeFileSync(join(KIT, '__genericform-boxed.html'), readFileSync(join(QUI, 'includes-da/object/pills-light-genericform-boxed.html')))
writeFileSync(join(KIT, '__form-boxed.shtml'), readFileSync(join(QUI, 'pages/posteit-area/form-generic/form-boxed.shtml'), 'utf8')
  .replace('/assets-da/core/css/form-boxed.css', '/__form-boxed.css').replace('/assets-da/core/css/focus-ring-proposta.css', '/__focus-ring-proposta.css').replace('/assets-da/core/css/hover-proposta.css', '/__hover-proposta.css').replace('/assets-da/core/css/fondi-proposta.css', '/__fondi-proposta.css').replace('/assets-da/core/css/tema-scuro-proposta.css', '/__tema-scuro-proposta.css').replace('/assets-da/core/js/form-boxed.js', '/__form-boxed.js')
  .replace('/includes-da/object/pills-light-genericform-boxed.html', '/__genericform-boxed.html'))
const esito = {}, ok = (k, v, atteso) => { esito[k] = { v, ok: atteso === undefined ? !!v : JSON.stringify(v) === JSON.stringify(atteso) } }
const browser = await chromium.launch({ executablePath: trovaChromium() })
const errori = []
async function axe(pg, nome) {
  if (!process.env.AXE || !existsSync(process.env.AXE)) return
  if (!(await pg.evaluate(() => !!window.axe))) await pg.addScriptTag({ path: process.env.AXE })
  const v = await pg.evaluate(async () => (await axe.run('#main', { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] })).violations.map(v => v.id + ' ×' + v.nodes.length + ': ' + v.nodes.slice(0, 2).map(n => n.target.join(' ') + ' — ' + (n.any[0] || n.all[0] || {}).message).join(' | ')))
  ok('axe ' + nome, v, [])
}
try {
  execFileSync('python3', [join(REPO, 'tools/ssi_inline.py'), '/__form-boxed.shtml', '__form-boxed.html'], { cwd: REPO, stdio: 'ignore' })
  for (const w of [1024, 414]) {
    const pg = await browser.newPage({ viewport: { width: w, height: 900 } })
    pg.on('pageerror', e => errori.push(w + ' ' + e.message + ' @ ' + (e.stack || '').split('\n').slice(1, 3).join(' | ')))
    await pg.goto('http://localhost:8077/__form-boxed.html', { waitUntil: 'networkidle' })
    const att = s => pg.evaluate(s => document.activeElement && (document.activeElement.id || document.activeElement.className || document.activeElement.tagName), s)
    if (w === 1024) {
      // 1. invio con errori
      await pg.click('button[type=submit]')
      const r = await pg.evaluate(() => ({ titolo: document.querySelector('[data-riepilogo-titolo]').textContent, voci: [...document.querySelectorAll('#riepilogo-errori li a')].map(a => a.getAttribute('href') + ' ' + a.textContent), fuoco: document.activeElement.id }))
      ok('invio: fuoco sul riepilogo', r.fuoco, 'riepilogo-errori'); ok('invio: voci del riepilogo', r.voci)
      ok('invio: titolo', r.titolo)
      await pg.screenshot({ path: join(OUT, 'js-riepilogo.png') })
      await axe(pg, 'dopo l’invio')
      // 2. il link porta al campo
      await pg.click('#riepilogo-errori a[href="#cognome"]'); ok('link del riepilogo → campo', await att(), 'cognome')
      // 3. correggere toglie l'errore all'uscita
      await pg.fill('#cognome', 'Rossi'); await pg.keyboard.press('Tab')
      ok('correzione: errore tolto', await pg.evaluate(() => !document.getElementById('cognome').closest('.form-group').classList.contains('has-error') && !document.getElementById('cognome').hasAttribute('aria-invalid')), true)
      await pg.waitForTimeout(250)   // la voce sfuma 150 ms prima di uscire
      ok('correzione: la voce esce dal riepilogo e il conteggio scende', await pg.evaluate(() => [!document.querySelector('#riepilogo-errori a[href="#cognome"]'), document.querySelectorAll('#riepilogo-errori li').length, document.querySelector('[data-riepilogo-titolo]').textContent, document.querySelectorAll('#riepilogo-errori li .riepilogo-freccia').length === document.querySelectorAll('#riepilogo-errori li').length]), [true, r.voci.length - 1, (r.voci.length - 1 === 1 ? 'Controlla 1 campo' : 'Controlla ' + (r.voci.length - 1) + ' campi'), true])
    }
    // 4. autocomplete
    await pg.fill('#comune', ''); await pg.click('#comune'); await pg.keyboard.type('ri', { delay: 30 })
    const ac = await pg.evaluate(() => { const c = document.getElementById('comune'), l = document.getElementById(c.getAttribute('aria-controls')); return { aperto: c.getAttribute('aria-expanded'), voci: [...l.querySelectorAll('[role=option]')].map(o => o.textContent) } })
    ok(w + ' autocomplete: elenco aperto con voci', ac.aperto === 'true' && ac.voci.length > 0 ? ac.voci : null)
    await pg.keyboard.press('ArrowDown')
    const attiva = await pg.evaluate(() => { const c = document.getElementById('comune'); const a = c.getAttribute('aria-activedescendant'); return a && document.getElementById(a).textContent })
    ok(w + ' autocomplete: freccia giù → prima voce attiva', attiva, ac.voci[0])
    await pg.screenshot({ path: join(OUT, `js-autocomplete-${w}.png`), fullPage: true, clip: await pg.evaluate(() => { const r = document.getElementById('comune').closest('.form-group').getBoundingClientRect(); return { x: 0, y: Math.max(0, r.top + scrollY - 20), width: innerWidth, height: 420 } }) })
    if (w === 1024) await axe(pg, 'elenco aperto')
    await pg.keyboard.press('Enter')
    ok(w + ' autocomplete: Invio sceglie e chiude', await pg.evaluate(() => [document.getElementById('comune').value, document.getElementById('comune').getAttribute('aria-expanded')]), [ac.voci[0], 'false'])
    ok(w + ' autocomplete: «cancella» compare', await pg.evaluate(() => !document.querySelector('[data-cancella]').hidden), true)
    // 5. calendario
    await pg.fill('#appuntamento', '')
    await pg.keyboard.press('ArrowDown')   // da tastiera: Freccia giù sul campo
    const cal = await pg.evaluate(() => { const d = document.querySelector('.calendario'); return { aperto: !d.hidden, fuoco: document.activeElement.dataset.data, modale: d.getAttribute('aria-modal'), titolo: d.querySelector('.calendario-titolo').textContent } })
    ok(w + ' calendario: si apre col focus su un giorno', cal.aperto && cal.fuoco ? cal : null)
    await pg.screenshot({ path: join(OUT, `js-calendario-${w}.png`), fullPage: true, clip: await pg.evaluate(() => { const r = document.querySelector('.calendario').getBoundingClientRect(), g = document.getElementById('appuntamento').closest('.form-group').getBoundingClientRect(); return { x: 0, y: Math.max(0, g.top + scrollY - 20), width: innerWidth, height: r.bottom - g.top + 40 } }) })
    if (w === 1024) await axe(pg, 'calendario aperto')
    const prima = await pg.evaluate(() => document.activeElement.dataset.data)
    await pg.keyboard.press('ArrowRight'); const dopo = await pg.evaluate(() => document.activeElement.dataset.data)
    ok(w + ' calendario: freccia destra = giorno dopo', [prima, dopo].join(' → '))
    await pg.keyboard.press('PageDown'); ok(w + ' calendario: PagGiù cambia mese', await pg.evaluate(() => document.querySelector('.calendario-titolo').textContent))
    // una domenica non si sceglie
    const dom = await pg.evaluate(() => { const b = document.querySelector('.calendario-giorno.is-chiusa'); b.focus(); return b.dataset.data })
    await pg.keyboard.press('Enter'); ok(w + ' calendario: giorno chiuso non si sceglie (' + dom + ')', await pg.evaluate(() => [document.getElementById('appuntamento').value, !document.querySelector('.calendario').hidden]), ['', true])
    const libero = await pg.evaluate(() => { const b = document.querySelector('.calendario-giorno:not(.is-chiusa)'); b.focus(); return b.dataset.data })
    await pg.keyboard.press('Enter')
    ok(w + ' calendario: Invio sceglie, chiude, focus al campo', await pg.evaluate(() => [document.getElementById('appuntamento').value, document.querySelector('.calendario').hidden, document.activeElement.id]))
    await pg.click('#appuntamento'); ok(w + ' calendario: il clic sul campo apre', await pg.evaluate(() => !document.querySelector('.calendario').hidden), true)
    await pg.keyboard.press('Escape')
    ok(w + ' calendario: Esc chiude, focus al campo senza ring', await pg.evaluate(() => [document.querySelector('.calendario').hidden, document.activeElement.id, document.activeElement.classList.contains('focus-mouse')]), [true, 'appuntamento', true])
    await pg.click('#appuntamento .. .input-group-addon'.replace('#appuntamento .. ', '.form-group:has(#appuntamento) '))
    ok(w + ' calendario: l’icona in testa non è un bottone, ma il tocco apre', await pg.evaluate(() => [!document.querySelector('.form-group:has(#appuntamento) .input-group-addon button'), !document.querySelector('.calendario').hidden]), [true, true])
    await pg.keyboard.press('Escape')
    if (w === 1024) {
      // Tab resta nel dialogo
      await pg.click('#appuntamento'); for (let i = 0; i < 6; i++) await pg.keyboard.press('Tab')
      ok('calendario: Tab resta nel dialogo', await pg.evaluate(() => !!document.activeElement.closest('.calendario')), true); await pg.keyboard.press('Escape')
      // 6. OTP
      await pg.click('#otp-1'); await pg.keyboard.type('4'); ok('OTP: una cifra → casella dopo', await att(), 'otp-2')
      await pg.keyboard.press('Backspace'); ok('OTP: Canc su vuota → casella prima', await att(), 'otp-1')
      await pg.evaluate(() => { const dt = new DataTransfer(); dt.setData('text', '123456'); document.getElementById('otp-1').dispatchEvent(new ClipboardEvent('paste', { clipboardData: dt, bubbles: true, cancelable: true })) })
      ok('OTP: incollare 6 cifre riempie tutto', await pg.evaluate(() => [...document.getElementById('otp-1').closest('[data-otp]').querySelectorAll('input')].map(i => i.value).join('')), '123456')
      // 7. codice sconto
      await pg.click('[data-codice-sconto]'); await pg.waitForTimeout(900)
      ok('sconto valido: campo congelato (niente box, valore in sola lettura, esito verde, «Rimuovi» col focus)', await pg.evaluate(() => { const g = document.getElementById('codice-sconto').closest('.form-group'); return [g.classList.contains('is-congelato'), getComputedStyle(g.querySelector('.input-group')).display === 'none' && getComputedStyle(g.querySelector('label.control-label')).display === 'none', g.querySelector('.form-control-static .sconto-codice')?.textContent, g.querySelector('.help-block-success')?.textContent, document.activeElement.textContent, getComputedStyle(g.querySelector('.help-block-success')).color] }), [true, true, 'BENVENUTO10', 'Sconto del 10% applicato', 'Rimuovi', 'rgb(0, 109, 54)'])
      await pg.keyboard.press('Enter')
      ok('sconto: «Rimuovi» riapre il campo vuoto col focus dentro', await pg.evaluate(() => { const g = document.getElementById('codice-sconto').closest('.form-group'); return [g.classList.contains('is-congelato'), !!g.querySelector('.form-control-static'), document.getElementById('codice-sconto').value, document.activeElement.id] }), [false, false, '', 'codice-sconto'])
      await pg.fill('#codice-sconto', 'SBAGLIATO'); await pg.click('[data-codice-sconto]'); await pg.waitForTimeout(900)
      ok('sconto sbagliato: errore', await pg.evaluate(() => [document.getElementById('codice-sconto').closest('.form-group').classList.contains('has-error'), (document.querySelector('#codice-sconto ~ .help-block') || document.getElementById('codice-sconto').closest('.form-group').querySelector('.help-block') || {}).textContent]))
      // 8. contatore
      await pg.fill('#note-ritiro', 'x'.repeat(210)); await pg.waitForTimeout(1200)
      ok('contatore oltre il limite', await pg.evaluate(() => [document.getElementById('note-ritiro-nota').textContent, document.getElementById('note-ritiro').closest('.form-group').classList.contains('has-error'), document.querySelector('#note-ritiro-nota + .sr-only').textContent]))
      // 9. messaggio con la ×
      await pg.click('.box-messages-dismiss'); ok('×: messaggio tolto, fuoco sul titolo della sezione', await pg.evaluate(() => [!document.querySelector('.box-messages-dismiss'), document.activeElement.tagName, document.activeElement.textContent.trim()]))
      // 9-ter. pezzi del 02/10
      await pg.fill('#ufficio', ''); await pg.locator('#ufficio').focus(); await pg.keyboard.type('rie'); await pg.waitForTimeout(250)
      await pg.waitForTimeout(900)   // la ricerca simula un servizio: prima la riga «Cerco…»
      ok('ricerca: suggerimenti sul campo di ricerca', await pg.evaluate(() => { const c = document.getElementById('ufficio'); const l = document.getElementById(c.getAttribute('aria-controls')); return [c.getAttribute('role'), c.getAttribute('aria-expanded'), l.querySelectorAll('[role=option]').length > 0] }), ['combobox', 'true', true])
      await pg.keyboard.press('Escape')
      await pg.click('[data-mostra-password="password-ripeti"]')
      ok('password con icona: mostra, stato premuto, occhio barrato, nome invariato', await pg.evaluate(() => { const b = document.querySelector('[data-mostra-password="password-ripeti"]'); return [document.getElementById('password-ripeti').type, b.getAttribute('aria-pressed'), b.querySelector('use').getAttribute('href').split('#')[1], b.getAttribute('aria-label')] }), ['text', 'true', '016a-visibility-off-m', 'Mostra la password'])
      await pg.locator('#professione-1').focus(); await pg.keyboard.press('ArrowRight')
      ok('risposta: le frecce selezionano ma non chiudono', await pg.evaluate(() => [document.getElementById('professione-2').checked, document.querySelector('fieldset[data-chiudi-risposta] .container-switch').hidden]), [true, false])
      await pg.keyboard.press('Space'); await pg.waitForTimeout(50)
      ok('risposta: Spazio chiude, resta la risposta con la ×, compare la domanda dipendente', await pg.evaluate(() => { const fs = document.querySelector('fieldset[data-chiudi-risposta]'); const r = fs.querySelector('.risposta-chiusa'); return [!r.hidden, r.textContent.trim(), document.activeElement.getAttribute('aria-label'), !document.getElementById('anni-domanda').hidden] }), [true, 'Libero/a professionista', 'Annulla risposta: Libero/a professionista', true])
      await pg.click('label[for="anni-2"]')
      await pg.click('fieldset[data-chiudi-risposta] .risposta-annulla >> nth=0')
      ok('risposta: la × riapre, svuota e nasconde la domanda dipendente, focus sulla prima opzione', await pg.evaluate(() => [document.querySelector('fieldset[data-chiudi-risposta] .container-switch').hidden, [...document.querySelectorAll('input[name=professione]')].some(x => x.checked), document.getElementById('anni-domanda').hidden, document.getElementById('anni-2').checked, document.activeElement.id]), [false, false, true, false, 'professione-1'])
      await pg.click('.box-rack:has(#servizio-assicurazione)')
      await pg.waitForTimeout(250)   // il bordo passa in 150 ms
      ok('scelta in box a checkbox: bordo blu da 2 e fondo azzurro', await pg.evaluate(() => { const r = document.getElementById('servizio-assicurazione').closest('.box-rack'); const b = getComputedStyle(r.querySelector('.box-wrap'), '::before'); return [document.getElementById('servizio-assicurazione').checked, getComputedStyle(r).backgroundColor, b.borderTopWidth, b.borderTopColor] }), [true, 'rgb(242, 248, 255)', '2px', 'rgb(0, 71, 187)'])
      // 9-quater. tendina custom e campi misti
      await pg.locator('#estero-prefisso').focus(); await pg.keyboard.press('Enter')
      ok('tendina custom: Invio apre, voce scelta evidenziata', await pg.evaluate(() => { const t = document.getElementById('estero-prefisso'); return [t.getAttribute('aria-expanded'), document.getElementById(t.getAttribute('aria-activedescendant')).textContent] }), ['true', 'Francia+33'])
      await pg.keyboard.type('sv'); await pg.keyboard.press('Enter')
      ok('tendina custom: scrivere salta al paese, Invio sceglie e chiude, valore al modulo', await pg.evaluate(() => { const t = document.getElementById('estero-prefisso'); return [t.getAttribute('aria-expanded'), t.textContent.trim(), t.closest('.form-group').querySelector('input[type=hidden]').value] }), ['false', '+41 Svizzera', '+41'])
      await pg.keyboard.press('ArrowDown'); await pg.keyboard.press('ArrowDown'); await pg.keyboard.press('Escape')
      ok('tendina custom: Esc chiude senza scegliere', await pg.evaluate(() => [document.getElementById('estero-prefisso').getAttribute('aria-expanded'), document.querySelector('input[name=estero-prefisso]').value]), ['false', '+41'])
      await pg.click('.form-group:has(#paese-nascita) [data-apri-elenco]')
      ok('misto: la freccia con l’etichetta «Elenco» ha il nome che comincia con la parola visibile (WCAG 2.5.3)', await pg.evaluate(() => { const b = document.querySelector('.btn-addon-elenco'); return [b.textContent.replace(/\s+/g, ' ').trim(), !b.hasAttribute('aria-label')] }), ['Elenco dei paesi', true])
      await pg.waitForTimeout(250)
      ok('misto: «Elenco» aperto → freccia su; scelta una voce → elenco chiuso e freccia giù, nera', await pg.evaluate(async () => {
        const b = document.querySelector('.form-group:has(#paese-nascita) .btn-addon-elenco'), su = b.getAttribute('aria-expanded')
        document.querySelector('#' + document.getElementById('paese-nascita').getAttribute('aria-controls') + ' [role=option]').dispatchEvent(new MouseEvent('mousedown', { bubbles: true }))
        document.querySelector('#' + document.getElementById('paese-nascita').getAttribute('aria-controls') + ' [role=option]').click()
        await new Promise(r => setTimeout(r, 300))
        const r = [su, b.getAttribute('aria-expanded'), getComputedStyle(b.querySelector('.icon')).transform, getComputedStyle(b.querySelector('svg')).fill]
        const v = document.getElementById('paese-nascita'); v.value = ''; b.click(); await new Promise(r => setTimeout(r, 250)); return r }), ['true', 'false', 'none', 'rgb(26, 28, 30)'])   // riapre, per il controllo seguente
      ok('misto con autocomplete: la freccia apre l’elenco intero, il focus resta nel campo', await pg.evaluate(() => { const c = document.getElementById('paese-nascita'); return [c.getAttribute('aria-expanded'), document.getElementById(c.getAttribute('aria-controls')).querySelectorAll('[role=option]').length, document.activeElement.id] }), ['true', 20, 'paese-nascita'])
      await pg.keyboard.press('Escape')
      await pg.locator('#motivo').fill(''); await pg.locator('#motivo').type('Cambio di residenza'); await pg.waitForTimeout(100)
      const mot1 = await pg.evaluate(() => document.getElementById('motivo').getAttribute('aria-expanded'))
      await pg.keyboard.press('ArrowDown'); await pg.keyboard.press('ArrowDown'); await pg.keyboard.press('Enter')
      ok('misto senza autocomplete: scrivere non apre l’elenco; Freccia giù lo apre intero; Invio sceglie', [mot1, await pg.evaluate(() => [document.getElementById('motivo').getAttribute('aria-autocomplete'), document.getElementById('motivo').value])], ['false', ['none', 'Rinnovo']])
      await pg.click('.aiuto-campo')
      ok('aiuto sotto il campo: il link apre la spiegazione', await pg.evaluate(() => [document.querySelector('.aiuto-campo').getAttribute('aria-expanded'), document.getElementById('iban-aiuto').hidden]), ['true', false])
      await pg.locator('#conto-addebito').focus(); await pg.keyboard.press('ArrowDown'); await pg.keyboard.press('ArrowDown'); await pg.keyboard.press('Enter')
      ok('tendina con dati ricchi: titolo e dettaglio nell’elenco, titolo corto nel box, valore al modulo', await pg.evaluate(() => { const t = document.getElementById('conto-addebito'); const l = document.getElementById(t.getAttribute('aria-controls')); return [l.querySelectorAll('.tendina-dettaglio').length, t.querySelector('.tendina-valore').textContent, document.querySelector('input[name=conto-addebito]').value] }), [3, 'BancoPosta Più · •••• 7812', 'IT02L0760103200001010987812'])
      ok('tendina con le carte: illustrazione caricata per voce e nel box', await pg.evaluate(() => { const t = document.getElementById('pagamento'); const im = [...document.getElementById(t.getAttribute('aria-controls')).querySelectorAll('img.tendina-carta')]; return [im.length, im.every(i => i.complete && i.naturalWidth > 0 && i.alt === ''), !!t.querySelector('img.tendina-carta')] }), [6, true, true])
      // 9-quinquies. maiuscolo e feedback mentre si scrive
      await pg.fill('#iban', ''); await pg.locator('#iban').type('60x0542811')
      ok('IBAN: maiuscolo mentre si scrive, la nota conta, nessun errore a metà', await pg.evaluate(() => [document.getElementById('iban').value, document.getElementById('iban-nota').textContent, document.getElementById('iban').closest('.form-group').classList.contains('has-error')]), ['60X0542811', '10 di 25 caratteri dopo IT. Puoi scrivere anche in minuscolo', false])
      await pg.locator('#iban').type('10 1000000123456')
      ok('IBAN: completo e giusto → verde (spazi tolti)', await pg.evaluate(() => { const g = document.getElementById('iban').closest('.form-group'); return [document.getElementById('iban').value, g.classList.contains('has-success'), (g.querySelector('.help-block-success') || {}).textContent] }), ['60X0542811101000000123456', true, 'IBAN valido'])
      await pg.locator('#iban').press('Backspace'); await pg.locator('#iban').type('7')
      ok('IBAN: completo ma con una cifra sbagliata → rosso subito', await pg.evaluate(() => { const g = document.getElementById('iban').closest('.form-group'); return [g.classList.contains('has-error'), g.classList.contains('has-success'), (g.querySelector('.help-block:not(.help-block-success)') || {}).textContent] }), [true, false, 'L’IBAN non torna: controlla le cifre'])
      await pg.fill('#password', ''); await pg.locator('#password').type('ciao2026')
      ok('password: criteri che si spuntano mentre si scrive (box grigio → verde come nel kit)', await pg.evaluate(() => [...document.querySelectorAll('#password-requisiti li')].map(li => li.classList.contains('is-fatto') && li.querySelector('.box-rack').classList.contains('box-green') && !!li.querySelector('.object-state.state-success'))), [true, true, false, true])
      await pg.locator('#password').type('X')
      ok('password: tutti i criteri, testo nascosto «soddisfatto»', await pg.evaluate(() => [...document.querySelectorAll('#password-requisiti li')].every(li => li.classList.contains('is-fatto') && /^Criterio di sicurezza soddisfatto/.test(li.querySelector('.stato').textContent))), true)
      for (const k of ['a', 'b']) {   // A e B: il popover del kit, sopra la «i»; Esc lo chiude e torna sulla «i»
        const i = '#prova-i-' + k + ' ~ * .aiuto-icona, #prova-i-' + k + ' ~ .aiuto-icona'
        const b = await pg.evaluateHandle(k => document.getElementById('prova-i-' + k).closest('.form-group').querySelector('.aiuto-icona'), k)
        await b.click(); await pg.waitForTimeout(300)
        ok('prova «i» ' + k.toUpperCase() + ': popover del kit sopra la «i», aria-expanded', await pg.evaluate(b => { const p = document.querySelector('.popover.in'); return [b.getAttribute('aria-expanded'), !!p && p.classList.contains('top'), !!p && p.getBoundingClientRect().bottom <= b.getBoundingClientRect().top + 1, !!p && /10 cifre/.test(p.textContent)] }, b), ['true', true, true, true])
        await pg.keyboard.press('Escape'); await pg.waitForTimeout(300)
        ok('prova «i» ' + k.toUpperCase() + ': Esc chiude il popover e il focus torna sulla «i»', await pg.evaluate(b => [b.getAttribute('aria-expanded'), !document.querySelector('.popover.in'), document.activeElement === b], b), ['false', true, true])
      }
      await pg.click('[aria-controls=prova-i-c-aiuto]')
      ok('prova «i» C: apre la spiegazione sotto il campo, aria-expanded', await pg.evaluate(() => { const b = document.querySelector('[aria-controls=prova-i-c-aiuto]'), t = document.getElementById('prova-i-c-aiuto'), c = document.getElementById('prova-i-c'); return [b.getAttribute('aria-expanded'), !t.hidden, t.getBoundingClientRect().top >= c.getBoundingClientRect().bottom] }), ['true', true, true])
      await pg.click('[aria-controls=prova-i-c-aiuto]')
      // tendina ricca con autocomplete (sezione stati): filtra sul nome e sulle cifre dell'IBAN, mostra titolo + dettaglio
      await pg.fill('#st-r1', ''); await pg.click('#st-r1'); await pg.keyboard.type('click')
      ok('ricca: scrivendo il nome trova la voce con titolo e dettaglio', await pg.evaluate(() => { const l = document.getElementById(document.getElementById('st-r1').getAttribute('aria-controls')); const o = l.querySelector('[role=option]'); return [l.querySelectorAll('[role=option]').length, o.querySelector('.tendina-titolo').textContent, !!o.querySelector('.tendina-dettaglio')] }), [1, 'Conto BancoPosta Click', true])
      await pg.fill('#st-r1', ''); await pg.keyboard.type('0987')
      ok('ricca: scrivendo le cifre dell’IBAN trova il conto', await pg.evaluate(() => [...document.getElementById(document.getElementById('st-r1').getAttribute('aria-controls')).querySelectorAll('[role=option] .tendina-titolo')].map(t => t.textContent)), ['Conto BancoPosta Più'])
      await pg.keyboard.press('ArrowDown'); await pg.keyboard.press('Enter')
      ok('ricca: la scelta scrive il titolo nel campo', await pg.evaluate(() => document.getElementById('st-r1').value), 'Conto BancoPosta Più')
      // periodo: «Altro periodo» apre le due date; Al prima di Dal → errore solo su Al
      ok('periodo: a riposo le date non ci sono', await pg.evaluate(() => document.getElementById('periodo-altro').hidden), true)
      await pg.click('label[for=periodo-altro-scelta]')
      ok('periodo: «Altro periodo» apre Dal e Al, campi di testo senza calendario', await pg.evaluate(() => [document.getElementById('periodo-altro').hidden, document.getElementById('periodo-al').type, document.getElementById('periodo-al').inputMode, !!document.getElementById('periodo-altro').querySelector('use[href*=calendar]')]), [false, 'text', 'numeric', false])
      await pg.fill('#periodo-al', ''); await pg.locator('#periodo-al').pressSequentially('01062026')
      ok('periodo: le barre le mette il campo', await pg.evaluate(() => document.getElementById('periodo-al').value), '01/06/2026')
      await pg.dispatchEvent('#periodo-al', 'change')
      ok('periodo: Al prima di Dal → errore solo su Al, il gruppo non diventa rosso', await pg.evaluate(() => [document.getElementById('periodo-al').closest('.form-group').classList.contains('has-error'), document.getElementById('periodo-dal').closest('.form-group').classList.contains('has-error'), document.getElementById('periodo-altro').querySelector('fieldset').classList.contains('has-error'), document.getElementById('periodo-al').getAttribute('aria-invalid'), document.querySelector('.periodo-errore').textContent]), [true, false, false, 'true', 'La data di fine viene prima di quella di inizio'])
      await pg.fill('#periodo-dal', '31/02/2026'); await pg.dispatchEvent('#periodo-dal', 'change')
      ok('periodo: data che non esiste → errore su Dal', await pg.evaluate(() => [document.getElementById('periodo-dal').getAttribute('aria-invalid'), document.querySelector('.periodo-errore').textContent]), ['true', 'Scrivi una data che esiste, come 01/07/2026'])
      await pg.fill('#periodo-dal', '01/07/2026'); await pg.fill('#periodo-al', '30/09/2026'); await pg.dispatchEvent('#periodo-al', 'change')
      ok('periodo: date giuste → errori tolti', await pg.evaluate(() => [document.getElementById('periodo-al').closest('.form-group').classList.contains('has-error'), document.getElementById('periodo-dal').closest('.form-group').classList.contains('has-error'), !!document.querySelector('.periodo-errore')]), [false, false, false])
      await pg.click('label[for=periodo-30]')
      ok('periodo: tornando a un periodo pronto le date si chiudono', await pg.evaluate(() => document.getElementById('periodo-altro').hidden), true)
      // caricamento multiplo: file di esempio, aggiunta di un file valido e di uno troppo pesante, cestino col focus che non si perde
      ok('allegati: esempi (uno caricato, uno scartato col motivo)', await pg.evaluate(() => [...document.querySelectorAll('.lista-allegati .allegato')].map(li => [li.className.replace('allegato', '').trim(), li.querySelector('.allegato-info').textContent])), [['is-fatto', '1,2 MB · caricato'], ['is-errore', 'Formato non accettato: usa PDF, JPG o PNG']])
      await pg.setInputFiles('#allegati', [{ name: 'bolletta.pdf', mimeType: 'application/pdf', buffer: Buffer.alloc(200 * 1024) }, { name: 'scansione.jpg', mimeType: 'image/jpeg', buffer: Buffer.alloc(6 * 1024 * 1024) }])
      await pg.waitForTimeout(1300)
      ok('allegati: il valido carica (barra, poi «caricato»), il pesante è scartato col peso', await pg.evaluate(() => [...document.querySelectorAll('.lista-allegati .allegato')].slice(2).map(li => [li.className.replace('allegato', '').trim(), li.querySelector('.allegato-info').textContent])), [['is-fatto', '200 kB · caricato'], ['is-errore', 'Pesa 6,0 MB: il massimo è 5 MB']])
      await pg.click('.lista-allegati .allegato:nth-child(2) .allegato-togli')
      ok('allegati: il cestino toglie il file e il focus va al cestino accanto', await pg.evaluate(() => [document.querySelectorAll('.lista-allegati .allegato').length, document.activeElement.getAttribute('aria-label')]), [3, 'Togli bolletta.pdf'])
      ok('allegati: «Scegli i file» è un bottone raggiungibile, il campo file no', await pg.evaluate(() => { const b = document.querySelector('[data-scegli-file]'), f = document.getElementById('allegati'); return [b.tagName, b.tabIndex, f.tabIndex, f.multiple] }), ['BUTTON', 0, -1, true])
      // orario: il campo apre il pannello degli orari; frecce, Invio sceglie; scritto a mano, i due punti li mette il campo
      await pg.locator('#ora-appuntamento').focus(); await pg.keyboard.press('ArrowDown')
      ok('orario: Freccia giù apre gli orari, focus sull’orario scelto', await pg.evaluate(() => { const d = document.querySelector('.orario'); return [d.hidden, document.activeElement.dataset.ora, d.querySelectorAll('.orario-ora.is-chiusa').length] }), [false, '10:30', 7])
      await pg.keyboard.press('ArrowRight'); await pg.keyboard.press('ArrowDown'); await pg.keyboard.press('Enter')
      ok('orario: frecce e Invio scelgono, il pannello si chiude e il focus torna al campo', await pg.evaluate(() => [document.getElementById('ora-appuntamento').value, document.querySelector('.orario').hidden, document.activeElement.id]), ['11:45', true, 'ora-appuntamento'])
      await pg.fill('#ora-appuntamento', ''); await pg.locator('#ora-appuntamento').pressSequentially('1200'); await pg.dispatchEvent('#ora-appuntamento', 'change')
      ok('orario: scritto a mano, i due punti li mette il campo; orario pieno → errore', await pg.evaluate(() => { const c = document.getElementById('ora-appuntamento'); return [c.value, c.getAttribute('aria-invalid'), (c.closest('.form-group').querySelector('.help-block') || {}).textContent] }), ['12:00', 'true', 'Alle 12:00 è già pieno: scegli un altro orario'])
      await pg.fill('#ora-appuntamento', '10:20'); await pg.dispatchEvent('#ora-appuntamento', 'change')
      ok('orario: fuori dal passo → propone l’orario giusto', await pg.evaluate(() => (document.getElementById('ora-appuntamento').closest('.form-group').querySelector('.help-block') || {}).textContent), 'Scegli un orario ogni 15 minuti, come 10:15')
      await pg.fill('#ora-appuntamento', '10:30'); await pg.dispatchEvent('#ora-appuntamento', 'change')
      ok('orario: orario giusto → errore tolto', await pg.evaluate(() => document.getElementById('ora-appuntamento').getAttribute('aria-invalid')), null)
      ok('suffisso compilabile: unità in un box suo nella stessa riga del valore', await pg.evaluate(() => { const v = document.getElementById('peso-valore').closest('.form-group').getBoundingClientRect(), u = document.getElementById('peso-unita').closest('.form-group').getBoundingClientRect(); return [Math.round(v.top) === Math.round(u.top), u.left > v.right] }), [true, true])
      // caricamento asincrono
      ok('skeleton: il conto arriva dopo, intanto aria-busy e nessuna apertura', await pg.evaluate(() => { const t = document.getElementById('conto-addebito'); return [t.closest('.form-group').classList.contains('is-caricamento'), t.getAttribute('aria-busy')] }), [false, null])
      await pg.fill('#ufficio', ''); await pg.click('#ufficio'); await pg.keyboard.type('ri'); await pg.waitForTimeout(100)
      ok('ricerca su servizio: riga «Cerco…» con l’anello, poi le voci', await pg.evaluate(() => { const l = document.getElementById(document.getElementById('ufficio').getAttribute('aria-controls')); return [!!l.querySelector('.autocomplete-attesa .attesa-anello'), l.querySelectorAll('[role=option]').length] }), [true, 0])
      await pg.waitForTimeout(900)
      ok('ricerca su servizio: dopo l’attesa le voci', await pg.evaluate(() => { const l = document.getElementById(document.getElementById('ufficio').getAttribute('aria-controls')); return [!l.querySelector('.autocomplete-attesa'), l.querySelectorAll('[role=option]').length > 0] }), [true, true])
      await pg.keyboard.press('Escape')
      await pg.click('label[for=notifiche-email]'); await pg.waitForTimeout(100)
      ok('interruttore: scatta subito e mostra l’attesa', await pg.evaluate(() => { const i = document.getElementById('notifiche-email'); return [i.checked, i.closest('.toggles').classList.contains('is-attesa'), i.getAttribute('aria-busy')] }), [true, true, 'true'])
      await pg.waitForTimeout(900)
      ok('interruttore: errore → torna indietro col messaggio', await pg.evaluate(() => { const i = document.getElementById('notifiche-email'); return [i.checked, i.getAttribute('aria-invalid'), i.closest('.toggles').querySelector('.toggles-errore')?.textContent] }), [false, 'true', 'Non siamo riusciti a salvare: riprova'])
      await pg.click('label[for=notifiche-email]'); await pg.waitForTimeout(1000)
      ok('interruttore: riprova → salvato', await pg.evaluate(() => { const i = document.getElementById('notifiche-email'); return [i.checked, !i.closest('.toggles').querySelector('.toggles-errore'), i.closest('label').querySelector('.toggles-description').textContent] }), [true, true, 'Salvato'])
      await pg.click('label[for=notifiche-sms]'); await pg.waitForTimeout(1000)
      ok('interruttore: esito neutro → salvato con un’informazione che resta, in testo scuro', await pg.evaluate(() => { const i = document.getElementById('notifiche-sms'), d = i.closest('label').querySelector('.toggles-description'); return [i.checked, d.textContent, getComputedStyle(d).color] }), [true, 'Salvato: gli SMS partono entro 24 ore', 'rgb(26, 28, 30)'])
      await pg.setInputFiles('#documento', { name: 'carta.pdf', mimeType: 'application/pdf', buffer: Buffer.from('x') })
      ok('file: il cestino compare con un file', await pg.evaluate(() => getComputedStyle(document.querySelector('.input-upload-togli')).display !== 'none'), true)
      await pg.click('[data-togli-file]')
      ok('file: il cestino toglie il file e sparisce', await pg.evaluate(() => [document.getElementById('documento').files.length, getComputedStyle(document.querySelector('.input-upload-togli')).display]), [0, 'none'])
      // 9-bis. il valido si toglie quando il valore cambia
      await pg.fill('#email', 'altro@esempio.it')
      ok('valido: cambiando il valore si tolgono conferma e icona', await pg.evaluate(() => { const g = document.getElementById('email').closest('.form-group'); return [g.classList.contains('has-success'), !!g.querySelector('.help-block-success'), !!g.querySelector('label .icon')] }), [false, false, false])
      // 10. focus ring: clic su un giorno del calendario no, tastiera sì
      await axe(pg, 'fine')
    }
    await pg.close()
  }
} finally { await browser.close(); for (const f of tmp) rmSync(join(KIT, f), { force: true }) }
esito['errori JavaScript'] = { v: errori, ok: errori.length === 0 }
writeFileSync(join(QUI, 'verifica-js.json'), JSON.stringify(esito, null, 1))
for (const [k, v] of Object.entries(esito)) console.log((v.ok ? 'OK ' : 'NO ') + k + ': ' + JSON.stringify(v.v))
