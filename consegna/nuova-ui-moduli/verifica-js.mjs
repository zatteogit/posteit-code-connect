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
      ok('hover accessibili: i link del riepilogo hanno l’area attiva alta almeno 24', await pg.evaluate(() => [...document.querySelectorAll('#riepilogo-errori li > a')].every(a => a.getBoundingClientRect().height >= 24)), true)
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
      ok('tendina con dati ricchi: titolo e dettaglio nell’elenco (anche sulle due carte non disponibili), titolo corto nel box, valore al modulo', await pg.evaluate(() => { const t = document.getElementById('conto-addebito'); const l = document.getElementById(t.getAttribute('aria-controls')); return [l.querySelectorAll('.tendina-dettaglio').length, t.querySelector('.tendina-valore').textContent, document.querySelector('input[name=conto-addebito]').value] }), [5, 'BancoPosta Più · •••• 7812', 'IT02L0760103200001010987812'])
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
    // 11. prove da decidere (02/10 notte): interruttore dello stacco 16/24, × della prova dell'icona, id unici, axe chiaro e scuro
    ok(w + ' prove: nessun id doppio nella pagina', await pg.evaluate(() => { const c = {}; document.querySelectorAll('[id]').forEach(e => { c[e.id] = (c[e.id] || 0) + 1 }); return Object.keys(c).filter(k => c[k] > 1) }), [])
    const stacco = async v => { await pg.click(`#${v}`); await pg.waitForTimeout(80); return pg.evaluate(() => { const p = document.getElementById('pst-pezzo'); return [p.getAttribute('data-stacco'), getComputedStyle(document.getElementById('pst-nome').closest('.form-group')).paddingBottom, getComputedStyle(p.querySelector('fieldset.form-choices')).marginBottom, /\d+ px/.test(document.querySelector('[data-prova-stacco-misura]').textContent)] }) }
    ok(w + ' prova stacco: 16', await stacco('pst-16'), ['16', '16px', '16px', true])
    ok(w + ' prova stacco: 16 a xs, 24 da sm', await stacco('pst-1624'), w < 768 ? ['16-24', '16px', '16px', true] : ['16-24', '24px', '24px', true])
    ok(w + ' prova stacco: 24 torna come il modulo', await stacco('pst-24'), ['24', '24px', '24px', true])
    ok(w + ' prova stacco: lo stacco interno box → messaggio resta 8', await pg.evaluate(() => { const e = document.getElementById('pst-cf-esito'); return Math.round(e.getBoundingClientRect().top - document.getElementById('pst-cf').getBoundingClientRect().bottom) }), 8)
    ok(w + ' prova icona: × visibile in tutte e quattro le varianti', await pg.evaluate(() => [...document.querySelectorAll('.prova-icona-errore [data-svuota-campo]')].map(b => !b.hidden && b.offsetWidth > 0)), [true, true, true, true])
    await pg.click('#pie-a ~ .input-group-addon [data-svuota-campo]')
    ok(w + ' prova icona: la × svuota, sparisce e torna al campo', await pg.evaluate(() => { const c = document.getElementById('pie-a'); return [c.value, c.closest('.form-group').querySelector('[data-svuota-campo]').hidden, document.activeElement.id] }), ['', true, 'pie-a'])
    await pg.fill('#pie-a', 'RSSMRA80A01H50')
    ok(w + ' prova icona: col valore la × ricompare', await pg.evaluate(() => document.querySelector('#pie-a ~ .input-group-addon [data-svuota-campo]').hidden), false)
    ok(w + ' prova icona: ogni icona d’errore ha il nome «Errore:»', await pg.evaluate(() => [...document.querySelectorAll('.prova-icona-errore label .icon > *')].map(i => i.getAttribute('alt') || i.getAttribute('aria-label'))), ['Errore:', 'Errore:', 'Errore:', 'Errore:'])
    for (const scuro of [false, true]) {
      await pg.evaluate(s => document.documentElement.classList.toggle('tema-scuro', s), scuro)
      await pg.waitForTimeout(400)   // i colori del tema passano con una transizione: axe a metà legge colori intermedi
      if (process.env.AXE && existsSync(process.env.AXE)) {
        if (!(await pg.evaluate(() => !!window.axe))) await pg.addScriptTag({ path: process.env.AXE })
        ok('axe prove ' + w + ' ' + (scuro ? 'scuro' : 'chiaro'), await pg.evaluate(async () => (await axe.run([...document.querySelectorAll('.prove-da-decidere')], { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] })).violations.map(v => v.id + ' ×' + v.nodes.length + ': ' + v.nodes[0].target.join(' '))), [])
      }
    }
    await pg.evaluate(() => document.documentElement.classList.remove('tema-scuro'))
    await pg.close()
  }
  // ======================================================================================================
  // 11. CONTROLLI DEL 02/10 (ricerca e indirizzo, quantità, date, più scelte e codice), sulla pagina integrata.
  //     Pagine fresche: le prove sopra lasciano il modulo inviato. Asserzioni riprese dai prova.mjs delle consegne.
  // ======================================================================================================
  const URLP = 'http://localhost:8077/__form-boxed.html'
  async function nuova(w = 1024, opz = {}) {
    const p = await browser.newPage({ viewport: { width: w, height: 900 } })
    p.on('pageerror', e => errori.push('nuovi ' + w + ' ' + e.message))
    if (opz.orologio) await p.clock.install()
    await p.goto(URLP, { waitUntil: 'networkidle' })
    if (opz.scuro) await p.evaluate(() => document.documentElement.classList.add('tema-scuro'))
    return p
  }
  const ev = (p, f, a) => p.evaluate(f, a)
  {
    const p = await nuova(1024)
    // --- ricerca della pagina: Invio cerca e scrive l'esito, il modulo non parte
    await p.locator('#ricerca-sito').fill('bollettino'); await p.locator('#ricerca-sito').press('Escape'); await p.locator('#ricerca-sito').press('Enter'); await p.waitForTimeout(150)
    ok('nuovi ricerca: Invio cerca, l’esito sotto la barra, il modulo non si invia', await ev(p, () => [/risultat/.test(document.querySelector('[data-ricerca-pagina] .ricerca-esito').textContent), document.getElementById('riepilogo-errori').querySelectorAll('li').length]), [true, 2])
    ok('nuovi ricerca: landmark search col nome, «Cerca» è un bottone col testo visibile', await ev(p, () => { const r = document.querySelector('[data-ricerca-pagina]'), b = r.querySelector('[data-ricerca-avvia]'); return [r.getAttribute('role'), r.getAttribute('aria-label'), b.tagName, b.textContent.trim()] }), ['search', 'Poste Italiane', 'BUTTON', 'Cerca'])
    // --- indirizzo: chiuso a riposo, la scelta compila i campi, il focus resta nella ricerca
    ok('nuovi indirizzo: a riposo i campi sono chiusi e spenti, la ricerca è richiesta', await ev(p, () => [document.getElementById('residenza-campi').hidden, document.getElementById('residenza-via').disabled, document.getElementById('residenza-cerca').required]), [true, true, true])
    await p.locator('#residenza-cerca').focus(); await p.keyboard.type('garibaldi'); await p.waitForTimeout(900)
    await p.keyboard.press('ArrowDown'); await p.keyboard.press('Enter'); await p.waitForTimeout(150)
    ok('nuovi indirizzo: la scelta compila Via, CAP, Comune, Provincia; il focus resta nella ricerca', await ev(p, () => [!document.getElementById('residenza-campi').hidden, ...['via', 'cap', 'comune', 'provincia'].map(k => document.getElementById('residenza-' + k).value), document.activeElement.id]), [true, 'Via Garibaldi 12', '02100', 'Rieti', 'RI', 'residenza-cerca'])
    await p.locator('#spedizione-provincia').fill('Rieti'); await p.locator('#spedizione-provincia').press('Tab')
    ok('nuovi indirizzo: la provincia scritta per intero diventa la sigla', await ev(p, () => document.getElementById('spedizione-provincia').value), 'RI')
    // --- filtri a chip, A (default): una strada sola — le chip sono il filtro e il suo stato, sotto conteggio e «Azzera filtri»
    const A_ = 'section.filtri:not(.filtri-a-pannello)', B_ = 'section.filtri-a-pannello'
    const contaA = () => ev(p, A_ => { const z = document.querySelector(A_); return [z.querySelector('[data-filtri-conteggio]').textContent, !!z.querySelector('.filtri-applicati'), z.querySelector('.filtri-azzera').hidden] }, A_)
    const a0 = await contaA()
    await p.click('label[for=filtro-carta]'); const a1 = await contaA()
    ok('nuovi filtri A: niente riga di chip applicate; scegliere una chip aggiorna il conteggio, «Azzera filtri» in vista', [a0[1], a0[2], a0[0] !== a1[0], a1[2]], [false, false, true, false])
    ok('nuovi filtri A: la legenda dice quante se ne scelgono (spunta solo sulla scelta multipla)', await ev(p, A_ => [...document.querySelectorAll(A_ + ' legend')].map(l => l.textContent.trim()), A_), ['Tipo di movimento · anche più di uno', 'Periodo · uno solo', 'Importo'])
    await p.click(A_ + ' .filtri-azzera')
    ok('nuovi filtri A: «Azzera filtri» toglie tutto, sparisce e il focus va al primo filtro', await ev(p, A_ => [document.querySelector(A_ + ' .filtri-azzera').hidden, document.activeElement.id, document.querySelectorAll(A_ + ' input:checked').length], A_), [true, 'filtro-bonifici', 1])
    // --- filtri B (prova): «Filtri (n)» apre il pannello, fuori le chip applicate rimovibili
    ok('nuovi filtri B: «Filtri (2)» chiuso, il pannello nascosto, fuori le 2 chip applicate', await ev(p, B_ => { const z = document.querySelector(B_), b = z.querySelector('[data-filtri-apri]'); return [b.textContent.replace(/\s+/g, ' ').trim(), b.getAttribute('aria-expanded'), document.getElementById(b.getAttribute('aria-controls')).hidden, z.querySelectorAll('.filtro-applicato').length] }, B_), ['Filtri (2)', 'false', true, 2])
    await p.click(B_ + ' [data-filtri-apri]'); await p.click('label[for=pfb-tipo-carta]')
    ok('nuovi filtri B: il comando apre il pannello; scegliere una chip aggiorna conteggio, chip applicate e comando', await ev(p, B_ => { const z = document.querySelector(B_); return [z.querySelector('[data-filtri-apri]').getAttribute('aria-expanded'), z.querySelector('[data-filtri-quanti]').textContent, z.querySelector('[data-filtri-quanti-bottone]').textContent] }, B_), ['true', '3', '(3)'])
    await p.locator(B_ + ' .filtro-applicato[data-per=pfb-tipo-bonifico]').focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(700)
    ok('nuovi filtri B: la × toglie il filtro, il focus va alla chip che ne prende il posto, l’annuncio dice il conteggio', await ev(p, B_ => [document.getElementById('pfb-tipo-bonifico').checked, document.activeElement.getAttribute('aria-label'), document.querySelector(B_ + ' [data-filtri-annuncio]').textContent], B_).then(v => [v[0], /^Togli il filtro/.test(v[1]), /movimenti?$/.test(v[2])]), [false, true, true])
    await p.click(B_ + ' [data-filtri-apri]'); await p.click(B_ + ' .filtri-azzera')
    ok('nuovi filtri B: «Azzera filtri» a pannello chiuso: tutto via e il focus torna a «Filtri»', await ev(p, B_ => [document.querySelector(B_ + ' .filtri-applicati').hidden, document.activeElement.hasAttribute('data-filtri-apri')], B_), [true, true])
    // --- prova della barra di ricerca: quattro forme, tutte cercano con Invio e col comando, la × svuota
    for (const k of ['a', 'b', 'c', 'd']) {
      await p.locator('#prb-' + k).fill('pacco')
      await p.click(`.ricerca-pagina:has(#prb-${k}) [data-ricerca-avvia]`); await p.waitForTimeout(80)
      const col = await ev(p, k => document.querySelector(`.ricerca-pagina:has(#prb-${k}) .ricerca-esito`).textContent, k)
      await p.locator('#prb-' + k).fill('bollettino'); await p.locator('#prb-' + k).press('Enter'); await p.waitForTimeout(80)
      const inv = await ev(p, k => document.querySelector(`.ricerca-pagina:has(#prb-${k}) .ricerca-esito`).textContent, k)
      await p.click(`.ricerca-pagina:has(#prb-${k}) [data-cancella]`)
      ok('nuovi prova ricerca ' + k.toUpperCase() + ': il comando e Invio cercano, la × svuota e torna al campo, il comando ha un nome', [/pacco/.test(col), /bollettino/.test(inv), await ev(p, k => [document.getElementById('prb-' + k).value, document.activeElement.id, (b => (b.getAttribute('aria-label') || b.textContent).trim())(document.querySelector(`.ricerca-pagina:has(#prb-${k}) [data-ricerca-avvia]`))], k)], [true, true, ['', 'prb-' + k, 'Cerca']])
    }
    ok('nuovi prova ricerca: la lente in testa solo in A e C; in C il bottone è alto come il box', await ev(p, () => [...'abcd'].map(k => !!document.querySelector(`.form-group:has(#prb-${k}) .input-group-addon[aria-hidden] svg`)).concat([Math.round(document.querySelector('.ricerca-bottone').getBoundingClientRect().height) === Math.round(document.querySelector('.form-group:has(#prb-c) .input-group').getBoundingClientRect().height)])), [true, false, true, false, true])
    // --- stepper (APG spinbutton)
    const st = () => ev(p, () => { const c = document.getElementById('quantita-buste'), g = c.closest('.form-group'); return [c.value, c.getAttribute('aria-valuenow'), g.querySelector('[data-stepper-meno]').getAttribute('aria-disabled'), g.querySelector('[data-stepper-piu]').getAttribute('aria-disabled')] })
    ok('nuovi stepper: role=spinbutton, al minimo il − è spento', await st(), ['0', '0', 'true', 'false'])
    await p.locator('#quantita-buste').focus(); await p.keyboard.press('ArrowUp'); await p.keyboard.press('PageUp')
    ok('nuovi stepper: Freccia su +1, PagSu + un quinto dell’intervallo', await st(), ['3', '3', 'false', 'false'])
    await p.keyboard.press('End'); ok('nuovi stepper: Fine al massimo, il + si spegne', await st(), ['10', '10', 'false', 'true'])
    await p.click('.form-group:has(#quantita-buste) [data-stepper-meno]')
    ok('nuovi stepper: il − toglie uno e il focus resta nel campo', [...await st(), await ev(p, () => document.activeElement.id)], ['9', '9', 'false', 'false', 'quantita-buste'])
    await p.locator('#quantita-buste').fill('15'); await p.keyboard.press('Tab')
    ok('nuovi stepper: 15 → errore all’uscita, col messaggio del campo e aria-valuetext', await ev(p, () => { const c = document.getElementById('quantita-buste'); return [c.getAttribute('aria-invalid'), (c.closest('.form-group').querySelector('.help-block') || {}).textContent, c.getAttribute('aria-valuetext')] }), ['true', 'Al massimo 10 pezzi', '15'])
    await p.locator('#quantita-buste').focus(); await p.keyboard.press('ArrowDown')
    ok('nuovi stepper: la freccia riporta nell’intervallo e l’errore sparisce', await ev(p, () => { const c = document.getElementById('quantita-buste'); return [c.value, c.getAttribute('aria-invalid'), !!c.closest('.form-group').querySelector('.help-block:not(.help-block-success)')] }), ['10', null, false])
    // --- cursore con campo collegato
    await p.locator('#rata-cursore').focus(); await p.keyboard.press('ArrowRight'); await p.keyboard.press('PageUp')
    ok('nuovi cursore: frecce e PagSu muovono il cursore, il campo segue, aria-valuetext in euro', await ev(p, () => [document.getElementById('rata-cursore').value, document.getElementById('rata-importo').value, document.getElementById('rata-cursore').getAttribute('aria-valuetext')]), ['210', '210', '210 euro'])
    await p.locator('#rata-importo').fill('300')
    ok('nuovi cursore: scrivendo un valore ammesso il cursore lo segue e la pista si riempie', await ev(p, () => [document.getElementById('rata-cursore').value, document.getElementById('rata-cursore').style.getPropertyValue('--pieno')]).then(v => [v[0], Math.round(parseFloat(v[1]))]), ['300', 56])
    await p.locator('#rata-importo').fill('600'); await p.keyboard.press('Tab')
    ok('nuovi cursore: un valore oltre il massimo lascia il cursore dov’era e lo dice all’uscita', await ev(p, () => [document.getElementById('rata-cursore').value, document.getElementById('rata-importo').getAttribute('aria-invalid'), (document.getElementById('rata-importo').closest('.form-group').querySelector('.help-block') || {}).textContent]), ['300', 'true', 'Al massimo 500 €'])
    // --- segmentato
    await p.locator('#cliente-privato').focus(); await p.keyboard.press('ArrowRight')
    ok('nuovi segmentato: le frecce scelgono «Azienda» e cambia il campo (l’altro è nascosto e spento)', await ev(p, () => [document.getElementById('cliente-azienda').checked, document.getElementById('campo-piva').hidden, document.getElementById('campo-cf').hidden, document.getElementById('intestatario-cf').disabled]), [true, false, true, true])
    // --- intervallo: ARIA, due tocchi, Esc
    ok('nuovi intervallo: un calendario per gruppo, dialog modale col nome della legenda, griglia a scelta multipla', await ev(p, () => { const d = document.querySelector('#estratto .calendario-intervallo'); return [d.getAttribute('role'), d.getAttribute('aria-modal'), d.hidden, document.getElementById(d.getAttribute('aria-labelledby').split(' ')[0]).textContent, d.querySelector('[role=grid]').getAttribute('aria-multiselectable')] }), ['dialog', 'true', true, 'Periodo dell’estratto conto', 'true'])
    await p.click('#estratto .form-group:first-child .input-group')
    const liberi = p.locator('#estratto .calendario-giorno:not(.is-chiusa)')
    await p.click('#estratto [data-mese="-1"]'); await liberi.nth(4).click()
    ok('nuovi intervallo: primo tocco = inizio, la riga di stato chiede la fine', await ev(p, () => [!!document.getElementById('estratto-dal').value, document.getElementById('estratto-al').value, document.querySelector('#estratto .intervallo-stato').textContent]).then(v => [v[0], v[1], /scegli la fine$/.test(v[2])]), [true, '', true])
    await liberi.nth(10).hover(); await p.waitForTimeout(100)
    ok('nuovi intervallo: in hover la fascia segue il puntatore (anteprima)', await ev(p, () => document.querySelectorAll('#estratto td.is-banda.is-anteprima').length), 5)
    await liberi.nth(10).click()
    ok('nuovi intervallo: secondo tocco = fine, il calendario si chiude, focus su «Al»', await ev(p, () => [!!document.getElementById('estratto-al').value, document.querySelector('#estratto .calendario-intervallo').hidden, document.activeElement.id]), [true, true, 'estratto-al'])
    const prima = await ev(p, () => [document.getElementById('estratto-dal').value, document.getElementById('estratto-al').value])
    await p.keyboard.press('ArrowDown'); await p.keyboard.press('Enter'); await p.keyboard.press('Escape')
    ok('nuovi intervallo: Esc chiude e rimette i valori di prima', await ev(p, () => [document.getElementById('estratto-dal').value, document.getElementById('estratto-al').value, document.querySelector('#estratto .calendario-intervallo').hidden]), [...prima, true])
    // --- scadenza
    await p.locator('#scadenza-m').fill('1'); await p.locator('#scadenza-a').focus()
    ok('nuovi scadenza: il mese a una cifra prende lo zero', await ev(p, () => document.getElementById('scadenza-m').value), '01')
    await p.locator('#scadenza-a').fill('2a8'); ok('nuovi scadenza: entrano solo cifre', await ev(p, () => document.getElementById('scadenza-a').value), '28')
    // --- selezione multipla: ARIA, scelte, massimo
    ok('nuovi selezione: combobox con listbox a scelta multipla, le checkbox restano a portare i valori', await ev(p, () => { const c = document.getElementById('sel-m1'), l = document.getElementById(c.getAttribute('aria-controls')); return [c.getAttribute('role'), l.getAttribute('aria-multiselectable'), document.querySelector('[data-scelta-id=sel-m1] fieldset').hidden] }), ['combobox', 'true', true])
    await p.locator('#sel-m1').focus(); await p.keyboard.press('ArrowDown'); await p.keyboard.press('Enter')
    ok('nuovi selezione: Invio sceglie, l’elenco resta aperto, nasce la chip e il contatore', await ev(p, () => { const c = document.getElementById('sel-m1'), g = c.closest('.form-group'); return [c.getAttribute('aria-expanded'), g.querySelectorAll('.scelta-chip li').length, g.querySelector('.scelta-conta').textContent, document.getElementById('sel-m1-1').checked] }), ['true', 1, '1 scelto su 5', true])
    for (let i = 0; i < 4; i++) { await p.keyboard.press('ArrowDown'); await p.keyboard.press('Enter') }
    ok('nuovi selezione: arrivati a 5, «5 scelti, il massimo» e le altre voci spente', await ev(p, () => { const g = document.getElementById('sel-m1').closest('.form-group'); return [g.querySelector('.scelta-conta').textContent, g.querySelectorAll('[role=option][aria-disabled=true]').length] }), ['5 scelti, il massimo', 11])
    await p.keyboard.press('ArrowDown'); await p.keyboard.press('Enter')
    ok('nuovi selezione: la sesta mette il campo in attenzione e dice che cosa fare', await ev(p, () => { const g = document.getElementById('sel-m1').closest('.form-group'); return [g.classList.contains('has-warning'), (g.querySelector('.help-block') || {}).textContent] }).then(v => [v[0], /^Ne hai già scelti 5, il massimo: per aggiungere .*, togline uno$/.test(v[1])]), [true, true])
    await p.keyboard.press('Escape'); await p.locator('.form-group:has(#sel-m1) .scelta-togli').nth(1).focus(); await p.keyboard.press('Enter')
    ok('nuovi selezione: la × toglie la scelta, l’attenzione si chiude, il focus va alla × che prende il posto', await ev(p, () => { const g = document.getElementById('sel-m1').closest('.form-group'); return [g.querySelectorAll('.scelta-chip li').length, g.classList.contains('has-warning'), /^Togli /.test(document.activeElement.getAttribute('aria-label'))] }), [4, false, true])
    await p.locator('#sel-m1').focus(); await p.keyboard.press('Backspace')
    ok('nuovi selezione: Backspace nel campo vuoto toglie l’ultima scelta', await ev(p, () => document.getElementById('sel-m1').closest('.form-group').querySelectorAll('.scelta-chip li').length), 3)
    // --- campo unico del codice: niente maxlength, si incolla con gli spazi, la lunghezza la dice la validazione
    ok('nuovi codice unico: niente maxlength', await ev(p, () => document.getElementById('sel-pb').hasAttribute('maxlength')), false)
    await ev(p, () => { const dt = new DataTransfer(); dt.setData('text', '482 913'); const c = document.getElementById('sel-pb'); c.focus(); c.dispatchEvent(new ClipboardEvent('paste', { clipboardData: dt, bubbles: true, cancelable: true })) })
    ok('nuovi codice unico: incollare «482 913» dà «482913»', await ev(p, () => document.getElementById('sel-pb').value), '482913')
    await p.locator('#sel-pb').fill(''); await p.locator('#sel-pb').pressSequentially('48291')
    await p.close()
  }
  {
    // --- invio: i controlli che si validano da sé entrano nel riepilogo; il focusout del modulo non cancella più i loro errori
    const p = await nuova(1024)
    await p.locator('#sel-pb').fill('48291')
    await p.click('label[for=periodo-altro-scelta]'); await p.fill('#periodo-al', '01/06/2026'); await p.dispatchEvent('#periodo-al', 'change')
    await p.click('button[type=submit]'); await p.waitForTimeout(200)
    const voci = await ev(p, () => [...document.querySelectorAll('#riepilogo-errori li a')].map(a => a.getAttribute('href') + ' ' + a.textContent))
    const attese = ['#periodo-al La data di fine viene prima di quella di inizio', '#estratto-dal Inserisci la data di inizio', '#estratto-al Inserisci la data di fine', '#ricevute-al La data di fine viene prima di quella di inizio', '#scadenza-m Inserisci la data di scadenza della carta', '#sel-m1 Scegli almeno un servizio', '#sel-m3 Scegli almeno un servizio', '#sel-pb Il codice ha 6 cifre: scrivile tutte, come nell’SMS', '#quantita-cartoline Al massimo 10 pezzi']
    ok('nuovi invio: le voci dei controlli nuovi nel riepilogo, col link al campo', attese.filter(a => !voci.includes(a)), [])
    const ordine = await ev(p, () => { const a = [...document.querySelectorAll('#riepilogo-errori li a')].map(x => document.querySelector(x.getAttribute('href'))); return a.every((x, i) => !i || (a[i - 1].compareDocumentPosition(x) & Node.DOCUMENT_POSITION_FOLLOWING)) })
    ok('nuovi invio: il riepilogo segue l’ordine della pagina', ordine, true)
    ok('nuovi invio: la selezione obbligatoria vuota prende l’errore (esito, icona, aria-invalid)', await ev(p, () => { const c = document.getElementById('sel-m1'), g = c.closest('.form-group'); return [g.classList.contains('has-error'), c.getAttribute('aria-invalid'), (g.querySelector('.help-block') || {}).textContent, !!g.querySelector('label img[src*=error]')] }), [true, 'true', 'Scegli almeno un servizio', true])
    for (const id of ['ricevute-al', 'periodo-al', 'quantita-cartoline', 'estratto-dal']) { await p.locator('#' + id).focus(); await p.keyboard.press('Tab'); await p.keyboard.press('Escape') }
    await p.waitForTimeout(250)
    ok('nuovi validazione propria: uscendo dai campi l’errore e la voce restano (prima il modulo li cancellava)', await ev(p, () => ['ricevute-al', 'periodo-al', 'quantita-cartoline', 'estratto-dal'].map(id => [document.getElementById(id).getAttribute('aria-invalid'), !!document.querySelector('#riepilogo-errori a[href="#' + id + '"]')])), [['true', true], ['true', true], ['true', true], ['true', true]])
    await p.click('#riepilogo-errori a[href="#sel-m1"]')
    ok('nuovi invio: la voce della selezione porta al campo con l’elenco', await ev(p, () => document.activeElement.id), 'sel-m1')
    await p.keyboard.press('ArrowDown'); await p.keyboard.press('Enter'); await p.waitForTimeout(250)
    ok('nuovi selezione: scegliendo, l’errore si chiude e la voce esce dal riepilogo', await ev(p, () => [document.getElementById('sel-m1').closest('.form-group').classList.contains('has-error'), !!document.querySelector('#riepilogo-errori a[href="#sel-m1"]')]), [false, false])
    await p.keyboard.press('Escape')
    await p.locator('#quantita-cartoline').focus(); await p.keyboard.press('End'); await p.waitForTimeout(250)
    ok('nuovi stepper: corretto con la tastiera, la voce esce dal riepilogo', await ev(p, () => [document.getElementById('quantita-cartoline').getAttribute('aria-invalid'), !!document.querySelector('#riepilogo-errori a[href="#quantita-cartoline"]')]), [null, false])
    await p.fill('#periodo-al', '30/09/2026'); await p.dispatchEvent('#periodo-al', 'change'); await p.waitForTimeout(250)
    ok('nuovi «Altro periodo»: corretto, l’errore e la voce se ne vanno', await ev(p, () => [document.getElementById('periodo-al').getAttribute('aria-invalid'), !!document.querySelector('#riepilogo-errori a[href="#periodo-al"]')]), [null, false])
    await p.fill('#ricevute-al', '20/09/2026'); await p.dispatchEvent('#ricevute-al', 'change'); await p.waitForTimeout(250)
    ok('nuovi intervallo: corretto, l’errore e la voce se ne vanno', await ev(p, () => [document.getElementById('ricevute-al').getAttribute('aria-invalid'), !!document.querySelector('#ricevute .date-errore'), !!document.querySelector('#riepilogo-errori a[href="#ricevute-al"]')]), [null, false, false])
    if (process.env.AXE && existsSync(process.env.AXE)) {
      await p.addScriptTag({ path: process.env.AXE })
      ok('nuovi axe: pagina intera dopo l’invio', await ev(p, async () => (await axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] })).violations.map(v => v.id + ' ×' + v.nodes.length + ': ' + v.nodes[0].target.join(' '))), [])
    }
    await p.close()
  }
  {
    // --- reinvio del codice con l'orologio finto: attesa, «Invialo di nuovo», invio, scadenza
    const p = await nuova(1024, { orologio: true })
    const r = (sel) => ev(p, (sel) => { const g = document.querySelector(sel).closest('.form-group'), r = g.querySelector('.otp-reinvio'); return { attesa: !r.querySelector('.otp-reinvio-attesa').hidden && r.querySelector('.otp-reinvio-attesa').textContent, invia: !r.querySelector('.otp-reinvio-invia').hidden && r.querySelector('.otp-reinvio-invia').textContent.trim(), warn: g.classList.contains('has-warning'), esito: (g.querySelector(':scope > .help-block') || {}).textContent || '' } }, sel)
    ok('nuovi reinvio: in attesa il conto alla rovescia, niente bottone; il conto non è una regione live', [await r('#sel-pa-1'), await ev(p, () => !document.querySelector('.otp-reinvio-attesa').closest('[aria-live]') && !document.querySelector('.otp-reinvio-conto').hasAttribute('aria-live'))], [{ attesa: 'Puoi chiederne un altro tra 0:30', invia: false, warn: false, esito: '' }, true])
    await p.clock.fastForward(12000); await p.waitForTimeout(100)
    ok('nuovi reinvio: il conto scende', (await r('#sel-pa-1')).attesa, 'Puoi chiederne un altro tra 0:18')
    await p.clock.fastForward(19000); await p.waitForTimeout(100)
    ok('nuovi reinvio: finita l’attesa compare «Invialo di nuovo» (un bottone, non invia il modulo)', [(await r('#sel-pa-1')).invia, await ev(p, () => document.querySelector('.form-group:has(#sel-pa-1) .otp-reinvio-invia').type)], ['Invialo di nuovo', 'button'])
    await p.locator('#sel-pa-1').fill('4')
    await p.click('.form-group:has(#sel-pa-1) .otp-reinvio-invia')
    ok('nuovi reinvio: durante l’invio «Invio in corso…», il bottone resta e si spegne', await ev(p, () => { const b = document.querySelector('.form-group:has(#sel-pa-1) .otp-reinvio-invia'); return [b.textContent.trim(), b.getAttribute('aria-disabled')] }), ['Invio in corso…', 'true'])
    await p.clock.fastForward(1000); await p.waitForTimeout(100)
    ok('nuovi reinvio: inviato, caselle svuotate, focus sulla prima, l’attesa riparte', [await r('#sel-pa-1'), await ev(p, () => [document.getElementById('sel-pa-1').value, document.activeElement.id, document.querySelector('.form-group:has(#sel-pa-1) .otp-reinvio-domanda').textContent])], [{ attesa: 'Puoi chiederne un altro tra 0:30', invia: false, warn: false, esito: '' }, ['', 'sel-pa-1', 'Ti abbiamo mandato un nuovo codice.']])
    await p.clock.fastForward(301000); await p.waitForTimeout(100)
    ok('nuovi reinvio: scaduti i 5 minuti, il gruppo va in attenzione con «Invia un nuovo codice»', await r('#sel-o1-1'), { attesa: false, invia: 'Invia un nuovo codice', warn: true, esito: 'Il codice è scaduto: chiedine uno nuovo' })
    await p.close()
  }
  {
    // --- colori: icone comando e indicative, hover della chip scelta e dei giorni, in chiaro e in scuro
    for (const scuro of [false, true]) {
      const p = await nuova(1024, { scuro })
      const tema = scuro ? 'scuro' : 'chiaro'
      await p.locator('#ricerca-glossario').scrollIntoViewIfNeeded()
      const fill = await ev(p, () => {
        const f = (sel) => { const e = document.querySelector(sel); return e ? getComputedStyle(e).fill : null }
        document.querySelector('[data-cancella]').hidden = false
        return { cancella: f('.form-group:has(#comune) [data-cancella] svg'), occhio: f('[data-mostra-password] svg'), cestino: f('[data-togli-file] svg'), i: f('.aiuto-icona svg'), piu: f('.form-group:has(#quantita-buste) [data-stepper-piu] svg'), xchip: f('.filtro-applicato-x'),
          lente: f('.form-group:has(#residenza-cerca) .input-group-addon[aria-hidden] svg'), calendario: f('.form-group:has(#estratto-dal) .input-group-addon[aria-hidden] svg'), elenco: f('.form-group:has(#sel-m2) .btn-addon-elenco svg') }
      })
      if (scuro) ok('nuovi colori scuro: comandi nel box tutti bianchi (×, occhio, cestino, «i», −/+, × dei filtri), indicative ed «Elenco» bianche', fill,
        { cancella: 'rgb(255, 255, 255)', occhio: 'rgb(255, 255, 255)', cestino: 'rgb(255, 255, 255)', i: 'rgb(255, 255, 255)', piu: 'rgb(255, 255, 255)', xchip: 'rgb(255, 255, 255)', lente: 'rgb(255, 255, 255)', calendario: 'rgb(255, 255, 255)', elenco: 'rgb(255, 255, 255)' })
      else ok('nuovi colori chiaro: comandi nel box tutti #1A1C1E (×, occhio, cestino, «i», −/+, × dei filtri), come il KIT HTML attuale', fill,
        { cancella: 'rgb(26, 28, 30)', occhio: 'rgb(26, 28, 30)', cestino: 'rgb(26, 28, 30)', i: 'rgb(26, 28, 30)', piu: 'rgb(26, 28, 30)', xchip: 'rgb(26, 28, 30)', lente: 'rgb(26, 28, 30)', calendario: 'rgb(26, 28, 30)', elenco: 'rgb(26, 28, 30)' })
      if (scuro) {
        // nota del coordinatore (02/10): nessuna svg del modulo con fill scuro (r, g, b < 90) su un fondo scuro, bandiere escuse;
        // controllo positivo: una svg scura messa apposta viene trovata
        const svgScure = () => ev(p, () => {
          const rgb = s => (s.match(/[\d.]+/g) || []).map(Number)
          const scura = c => { const v = rgb(c); return v.length >= 3 && (v.length < 4 || v[3] > 0) && v[0] < 90 && v[1] < 90 && v[2] < 90 }
          const fondo = e => { for (let x = e; x; x = x.parentElement) { const v = rgb(getComputedStyle(x).backgroundColor); if (v.length >= 3 && (v.length < 4 || v[3] > 0.5)) return v } return [255, 255, 255] }
          const chiaro = v => 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2] > 128   // icona scura su un fondo giallo o bianco: giusta
          return [...document.querySelectorAll('.form-ui-boxed svg')].filter(x => !x.closest('svg.bandiera') && x.getClientRects().length && getComputedStyle(x).visibility !== 'hidden' && scura(getComputedStyle(x).fill) && !chiaro(fondo(x)))
            .map(x => { const c = x.closest('button, [id], .form-group'); return ((c && (c.getAttribute('aria-label') || c.id || c.className)) || '').toString().slice(0, 50) + ' ' + getComputedStyle(x).fill })
        })
        await ev(p, () => { const x = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); x.id = 'svg-prova'; x.setAttribute('style', 'fill:#1a1c1e;width:8px;height:8px'); document.querySelector('.form-ui-boxed .form-group-boxed').appendChild(x) })
        const positivo = await svgScure()
        await ev(p, () => document.getElementById('svg-prova').remove())
        await p.click('#estero-prefisso'); await p.keyboard.press('Escape')   // la tendina custom con la voce scelta (icona nel box)
        ok('nuovi colori scuro: nessuna svg del modulo scura su fondo scuro (bandiere escluse; controllo positivo trovato)', [positivo.length === 1 && /svg-prova|form-group/.test(positivo[0]), await svgScure()], [true, []])
      }
      // attenzione (decisione del 02/10, M6·M7): etichetta e legenda nel colore del messaggio
      ok('nuovi attenzione ' + tema + ': etichetta, legenda OTP e messaggio nel colore del messaggio (#A85700, in scuro #FFB95C)', await ev(p, () => {
        const c = e => e ? getComputedStyle(e).color : null, g = document.getElementById('telefono-fisso').closest('.form-group')
        return [c(g.querySelector('label.control-label')), c(g.querySelector('.help-block')), c(document.querySelector('.form-otp-boxed .form-group.has-warning legend'))]
      }), Array(3).fill(scuro ? 'rgb(255, 185, 92)' : 'rgb(168, 87, 0)'))
      // hover accessibili (censimento del 02/10 sera, sonda-hover-accessibili.mjs): il bordo scurisce anche col puntatore
      // sull'etichetta (prima l'etichetta fermava il puntatore); nessuna regola :hover che aggiunge un effetto fuori dal media
      const app = p.locator('.form-group:has(#appuntamento) > .input-group'); await app.scrollIntoViewIfNeeded()
      const lab = await p.locator('label[for=appuntamento]').boundingBox(); await p.mouse.move(lab.x + 8, lab.y + lab.height / 2); await p.waitForTimeout(200)
      ok('nuovi hover accessibili ' + tema + ': col puntatore sull’etichetta il bordo del box scurisce', await app.evaluate(e => getComputedStyle(e).borderTopColor), scuro ? 'rgb(198, 198, 201)' : 'rgb(93, 94, 97)')
      await p.mouse.move(2, 2)
      ok('nuovi hover accessibili ' + tema + ': ogni :hover che aggiunge un effetto sta dentro @media (hover: hover)', await ev(p, () => {
        const fuori = [], NEUTRE = /lever:hover \{ border-radius|switch-segmentato|dragging-upload-percentage|^a:hover, a:focus|btn-addon-text:hover \{ color|:scope a:hover|box-messages a|:scope \.form-group-boxed \.btn-addon-text|:scope \.switch input:not\(:checked\)|:scope \.btn-(primary|secondary):hover/
        const giu = (R, m) => { for (const r of R) { if (r.conditionText !== undefined && r.media) giu(r.cssRules, m || /hover:\s*(hover|none)/.test(r.conditionText)); else if (r.cssRules && r.cssRules.length && !r.selectorText) giu(r.cssRules, m)
          else if (r.selectorText && /:hover/.test(r.selectorText.replace(/:not\((?:[^()]|\([^()]*\))*\)/g, '')) && !m) { const t = r.selectorText + ' { ' + r.style.cssText; if (!NEUTRE.test(t)) fuori.push(t.slice(0, 90)) } } }
        for (const f of document.styleSheets) if (/form-boxed|tema-scuro-proposta|hover-proposta/.test(f.href || '')) giu(f.cssRules, false)
        return fuori }), [])
      const scelta = scuro ? 'rgb(238, 220, 0)' : 'rgb(0, 71, 187)'
      const fondoChip = e => [getComputedStyle(e).backgroundColor, getComputedStyle(e).textDecorationLine]
      const chip = p.locator('label[for=filtro-bonifici] .lever'), chip2 = p.locator('label[for=filtri-periodo-90] .lever')
      const riposo = await chip2.evaluate(fondoChip); await chip.hover(); await p.waitForTimeout(250)
      ok('nuovi hover ' + tema + ': chip scelta, il fondo resta quello della scelta a riposo e il testo si sottolinea', [await chip.evaluate(fondoChip), riposo], [[scelta, 'underline'], [scelta, 'none']])
      const seg = p.locator('label[for=cliente-privato] .lever'); await seg.hover(); await p.waitForTimeout(250)
      ok('nuovi hover ' + tema + ': segmento già scelto (scelta singola) senza hover e col cursore normale', [...await seg.evaluate(fondoChip), await seg.evaluate(e => getComputedStyle(e).cursor)], [scelta, 'none', 'default'])
      await p.click('#movimenti .form-group:first-child .input-group'); await p.waitForTimeout(200)   // si apre su luglio: il 1° è l'inizio
      const gs = p.locator('#movimenti td[aria-selected=true] .calendario-giorno').first(); await gs.hover(); await p.waitForTimeout(200)
      const scelto = await gs.evaluate(e => getComputedStyle(e).backgroundColor)
      await p.click('#movimenti [data-mese="-1"]'); await p.waitForTimeout(150)   // giugno: fuori dalla fascia
      const g = p.locator('#movimenti td:not(.is-banda):not([aria-selected=true]) .calendario-giorno:not(.is-chiusa)').nth(3); await g.hover(); await p.waitForTimeout(200)
      const giorno = await g.evaluate(e => getComputedStyle(e).backgroundColor)
      ok('nuovi hover ' + tema + ': giorno del calendario del periodo nel cerchio della fascia (azzurro, non grigio); l’estremo scelto resta pieno', [giorno, scelto], scuro ? ['rgb(61, 63, 66)', 'rgb(238, 220, 0)'] : ['rgb(242, 248, 255)', 'rgb(0, 71, 187)'])
      await p.click('#movimenti [data-mese="1"]'); await p.waitForTimeout(150)   // luglio: la fascia
      // fascia del periodo percepibile (WCAG 1.4.11): il filo sopra e sotto fa almeno 3:1 sul calendario e sulla fascia
      ok('nuovi calendario ' + tema + ': la fascia ha il filo sopra e sotto, ≥ 3:1 sul calendario e sulla fascia', await ev(p, () => {
        const rgb = c => { c = c.trim(); if (c[0] === '#') return [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)); return (c.match(/[\d.]+/g) || []).slice(0, 3).map(Number) }
        const L = v => { const t = v.map(x => { x /= 255; return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4 }); return 0.2126 * t[0] + 0.7152 * t[1] + 0.0722 * t[2] }
        const cr = (a, b) => { const x = L(rgb(a)), y = L(rgb(b)); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05) }
        const td = document.querySelector('#movimenti td.is-banda'), cs = getComputedStyle(td)
        const filo = cs.getPropertyValue('--banda-filo'), fondo = cs.getPropertyValue('--banda-fondo'), cal = getComputedStyle(td.closest('.calendario')).backgroundColor
        return [(cs.backgroundImage.match(/linear-gradient/g) || []).length, cr(filo, cal) >= 3, cr(filo, fondo) >= 3, cr(fondo, cal) < 3]
      }), [3, true, true, true])
      const gb = p.locator('#movimenti td.is-banda .calendario-giorno:not(.is-chiusa)').nth(4); await gb.hover(); await p.waitForTimeout(200)
      ok('nuovi hover ' + tema + ': giorno nella fascia: cerchio azzurro col contorno', await gb.evaluate(e => [getComputedStyle(e).backgroundColor, /inset/.test(getComputedStyle(e).boxShadow)]), [scuro ? 'rgb(61, 63, 66)' : 'rgb(242, 248, 255)', true])
      await p.keyboard.press('Escape')
      await p.close()
    }
  }
  {
    // --- calendario del periodo (02/10 sera): la fascia non esce mai dalla griglia e non lascia mezze barre nel vuoto
    //     (inizio la domenica, fine il lunedì, un giorno solo, più settimane, fine il 1° del mese dopo), e la PROVA «con
    //     conferma» (#pcc): resta aperto dopo il secondo tocco, «Conferma» scrive e chiude, Annulla/Esc/fuori ripristinano,
    //     aria-disabled finché manca un estremo, Tab intrappolato coi due bottoni. Data fissa: 2 ottobre 2026.
    const fascia = (p, sel) => ev(p, sel => {
      const d = document.querySelector(sel + ' .calendario-intervallo'), g = d.querySelector('.calendario-griglia').getBoundingClientRect()
      const cs = getComputedStyle(d), dr = d.getBoundingClientRect()
      const dentro = { l: dr.left + parseFloat(cs.borderLeftWidth) + parseFloat(cs.paddingLeft), r: dr.right - parseFloat(cs.borderRightWidth) - parseFloat(cs.paddingRight) }
      const out = []
      d.querySelectorAll('td.is-banda, td.is-banda-inizio, td.is-banda-fine').forEach(td => {
        const r = td.getBoundingClientRect(), b = td.firstChild.dataset.data
        let l = r.left, rr = r.right
        if (td.classList.contains('is-banda-inizio')) l = r.left + r.width * 0.49
        if (td.classList.contains('is-banda-fine')) rr = r.left + r.width * 0.51
        if (l < g.left - 0.5 || rr > g.right + 0.5 || l < dentro.l - 0.5 || rr > dentro.r + 0.5) out.push(b + ' fuori dalla griglia')
        const banda = x => x && x.matches('td.is-banda, td.is-banda-inizio, td.is-banda-fine')
        if (td.classList.contains('is-banda-inizio') && !banda(td.nextElementSibling)) out.push(b + ': mezza barra dopo l’inizio nel vuoto')
        if (td.classList.contains('is-banda-fine') && !banda(td.previousElementSibling)) out.push(b + ': mezza barra prima della fine nel vuoto')
      })
      return out
    }, sel)
    const giorno = (p, sel, iso) => p.click(sel + ' [data-data="' + iso + '"]')
    const stato = (p, sel) => ev(p, sel => document.querySelector(sel + ' .intervallo-stato').textContent, sel)
    for (const w of [320, 414, 1024]) {
      const p = await browser.newPage({ viewport: { width: w, height: 900 } })
      p.on('pageerror', e => errori.push('periodo ' + w + ' ' + e.message))
      await p.clock.setFixedTime(new Date('2026-10-02T10:00:00')); await p.goto(URLP, { waitUntil: 'networkidle' })
      await p.addStyleTag({ content: '*{animation:none!important;transition:none!important}' })
      const casi = {}
      // A (estratto): inizio domenica 6 settembre, anteprima su venerdì 11
      await p.click('#estratto .form-group:first-child .input-group'); await p.click('#estratto [data-mese="-1"]')
      await giorno(p, '#estratto', '2026-09-06'); await p.hover('#estratto [data-data="2026-09-11"]')
      casi['A inizio domenica (anteprima)'] = [await fascia(p, '#estratto'), await ev(p, () => document.querySelector('#estratto [data-data="2026-09-06"]').parentElement.classList.contains('is-banda-inizio'))]
      await p.keyboard.press('Escape')
      // B (prova): gli stessi casi, col calendario che resta aperto
      const B = '#pcc'
      await p.click(B + ' .form-group:first-child .input-group'); await p.click(B + ' [data-mese="-1"]')
      for (const [nome, a, z] of [['inizio domenica', '2026-09-06', '2026-09-11'], ['fine lunedì', '2026-09-02', '2026-09-07'], ['un giorno solo', '2026-09-10', '2026-09-10'], ['più settimane', '2026-09-03', '2026-09-24']]) {
        await giorno(p, B, a); await giorno(p, B, z); await p.mouse.move(0, 0)
        casi['B ' + nome] = [await fascia(p, B), await ev(p, ([a, z]) => [document.querySelector('#pcc [data-data="' + a + '"]').parentElement.className, document.querySelector('#pcc [data-data="' + z + '"]').parentElement.className], [a, z])]
      }
      await giorno(p, B, '2026-09-28'); await p.click(B + ' [data-mese="1"]'); await giorno(p, B, '2026-10-01'); await p.mouse.move(0, 0)
      casi['B fine il 1° del mese dopo (ottobre)'] = [await fascia(p, B), await ev(p, () => document.querySelector('#pcc [data-data="2026-10-01"]').parentElement.className)]
      await p.click(B + ' [data-mese="-1"]')
      casi['B fine il 1° del mese dopo (settembre)'] = [await fascia(p, B), await ev(p, () => document.querySelector('#pcc [data-data="2026-09-30"]').parentElement.className)]
      ok(w + ' periodo: la fascia resta nella griglia, nessuna mezza barra nel vuoto (classi degli estremi)', casi, {
        'A inizio domenica (anteprima)': [[], false],
        'B inizio domenica': [[], ['', 'is-banda-fine']], 'B fine lunedì': [[], ['is-banda-inizio', '']], 'B un giorno solo': [[], ['', '']],
        'B più settimane': [[], ['is-banda-inizio', 'is-banda-fine']], 'B fine il 1° del mese dopo (ottobre)': [[], ''], 'B fine il 1° del mese dopo (settembre)': [[], 'is-banda'] })
      await p.keyboard.press('Escape'); await p.close()
    }
    for (const w of [1024, 414]) for (const scuro of [false, true]) {
      const tema = scuro ? 'scuro' : 'chiaro'
      const p = await browser.newPage({ viewport: { width: w, height: 900 } })
      p.on('pageerror', e => errori.push('conferma ' + w + ' ' + e.message))
      await p.clock.setFixedTime(new Date('2026-10-02T10:00:00')); await p.goto(URLP, { waitUntil: 'networkidle' })
      if (scuro) await p.evaluate(() => document.documentElement.classList.add('tema-scuro'))
      await p.addStyleTag({ content: '*{animation:none!important;transition:none!important}' })
      const B = '#pcc', k = w + ' ' + tema + ' conferma: '
      const vals = () => ev(p, () => [document.getElementById('pcc-dal').value, document.getElementById('pcc-al').value, document.querySelector('#pcc .calendario-intervallo').hidden])
      const conf = () => ev(p, () => { const b = document.querySelector('#pcc [data-conferma]'); return [b.getAttribute('aria-disabled'), b.disabled, b.textContent, document.getElementById(b.getAttribute('aria-describedby')).classList.contains('intervallo-stato')] })
      await p.locator(B).scrollIntoViewIfNeeded()
      await p.click(B + ' .form-group:first-child .input-group')
      ok(k + 'all’apertura «Annulla» secondario e «Conferma» primario, Conferma spento con aria-disabled (non disabled) e descritto dalla riga di stato', await ev(p, () => [...document.querySelectorAll('#pcc .calendario-piede .btn')].map(b => b.textContent + ' ' + (b.classList.contains('btn-primary') ? 'primario' : 'secondario'))).then(async v => [v, await conf()]), [['Annulla secondario', 'Conferma primario'], ['true', false, 'Conferma', true]])
      await p.click(B + ' [data-conferma]', { force: true })   // aria-disabled: Playwright lo dà per spento, il tocco vero arriva
      ok(k + 'Conferma spento: al tocco resta aperto e la riga di stato spiega che cosa manca', [await stato(p, B), (await vals())[2]], ['Per confermare scegli il giorno di inizio e quello di fine', false])
      await p.click(B + ' [data-mese="-1"]'); await giorno(p, B, '2026-09-06')
      ok(k + 'primo tocco: inizio, campi non ancora scritti, Conferma spento', [await stato(p, B), ...(await vals()), (await conf())[0]], ['Inizio 6 settembre, scegli la fine', '', '', false, 'true'])
      await giorno(p, B, '2026-09-11'); await p.mouse.move(0, 0)
      ok(k + 'secondo tocco: il calendario RESTA APERTO, la riga di stato chiede la conferma, Conferma acceso, campi non scritti', [await stato(p, B), ...(await vals()), (await conf())[0]], ['Dal 6 settembre all’11 settembre 2026: conferma per applicare', '', '', false, 'false'])
      ok(k + 'la fascia del periodo resta nella griglia (inizio la domenica)', await fascia(p, B), [])
      const clip = await ev(p, () => { const f = document.getElementById('pcc').getBoundingClientRect(), d = document.querySelector('#pcc .calendario-intervallo').getBoundingClientRect(); return { x: Math.max(0, Math.min(f.left, d.left) - 16), y: f.top + scrollY - 16, width: Math.min(innerWidth, Math.max(f.right, d.right) + 16) - Math.max(0, Math.min(f.left, d.left) - 16), height: d.bottom - f.top + 32 } })
      await p.screenshot({ path: join(OUT, `calendario-conferma-${w}-${tema}.png`), fullPage: true, clip })
      // Tab intrappolato: i due bottoni del piede fanno parte del giro
      const giro = await ev(p, () => [...document.querySelectorAll('#pcc .calendario-intervallo button:not([disabled])')].filter(b => b.tabIndex !== -1).map(b => b.textContent || b.getAttribute('aria-label')))
      await p.locator(B + ' [data-conferma]').focus(); await p.keyboard.press('Tab')
      const dopoConferma = await ev(p, () => document.activeElement.getAttribute('aria-label') || document.activeElement.textContent)
      await p.keyboard.press('Shift+Tab'); const indietro = await ev(p, () => document.activeElement.textContent)
      ok(k + 'Tab intrappolato: il giro comprende Annulla e Conferma, da Conferma si torna in testa e indietro', [giro.includes('Annulla'), giro.includes('Conferma'), dopoConferma === giro[0], indietro], [true, true, true, 'Conferma'])
      // un nuovo tocco ricomincia dall'inizio
      await giorno(p, B, '2026-09-15')
      ok(k + 'dopo il secondo tocco un nuovo tocco ricomincia: nuovo inizio, Conferma di nuovo spento', [await stato(p, B), (await conf())[0]], ['Inizio 15 settembre, scegli la fine', 'true'])
      await giorno(p, B, '2026-09-20'); await p.click(B + ' [data-conferma]')
      ok(k + 'Conferma scrive Dal e Al, chiude e rimette il focus sul campo da cui si è aperto', [...(await vals()), await ev(p, () => document.activeElement.id)], ['15/09/2026', '20/09/2026', true, 'pcc-dal'])
      // Annulla, Esc, tocco fuori: i valori di prima
      for (const [nome, chiudi] of [['Annulla', () => p.click(B + ' [data-chiudi]')], ['Esc', () => p.keyboard.press('Escape')], ['tocco fuori', () => p.mouse.click(2, 2)]]) {
        await p.click(B + ' .form-group:has(#pcc-al) > .input-group'); await giorno(p, B, '2026-09-01'); await giorno(p, B, '2026-09-03')
        await chiudi()
        ok(k + nome + ' chiude e lascia le date di prima', await vals(), ['15/09/2026', '20/09/2026', true])
      }
      // tastiera APG: Freccia giù apre, Invio sceglie due volte, Tab fino a Conferma, Invio applica
      if (!scuro) {
        await p.locator('#pcc-al').focus(); await p.keyboard.press('ArrowDown')
        await p.keyboard.press('Enter'); await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowRight'); await p.keyboard.press('Enter')
        const aperto = !(await vals())[2]
        for (let i = 0; i < 6 && (await ev(p, () => document.activeElement.textContent)) !== 'Conferma'; i++) await p.keyboard.press('Tab')
        await p.keyboard.press('Enter')
        ok(k + 'da tastiera: Invio, frecce, Invio; il calendario resta aperto; Tab fino a Conferma e Invio applica, focus su «Al»', [aperto, ...(await vals()), await ev(p, () => document.activeElement.id)], [true, '20/09/2026', '22/09/2026', true, 'pcc-al'])   // si apre sul 20 (il valore di «Al»)
      }
      if (process.env.AXE && existsSync(process.env.AXE)) {
        await p.click(B + ' .form-group:first-child .input-group'); await giorno(p, B, '2026-09-08')
        await p.addScriptTag({ path: process.env.AXE })
        ok(k + 'axe col calendario aperto e Conferma spento', await ev(p, async () => (await axe.run(document.getElementById('pcc'), { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] })).violations.map(v => v.id + ' ×' + v.nodes.length + ': ' + v.nodes[0].target.join(' '))), [])
        await p.keyboard.press('Escape')
      }
      await p.close()
    }
  }
  {
    // --- PATTERN ZENIT (02/10): scelta non disponibile col motivo, indirizzi salvati, importo Da/A, tessere dei filtri
    const annuncio = p => ev(p, () => [...document.querySelectorAll('body > div.sr-only[role=status]')].map(d => d.textContent).join(' '))
    for (const w of [1024, 414]) {
      const p = await nuova(w), k = 'zenit ' + w + ' '
      // 1a. tendina custom «Conto da addebitare»: la carta bloccata resta nell'elenco, col motivo letto, e non si sceglie
      await p.waitForFunction(() => document.getElementById('conto-addebito').getAttribute('aria-busy') !== 'true', null, { timeout: 5000 })
      await p.locator('#conto-addebito').focus(); await p.keyboard.press('ArrowDown')
      for (let i = 0; i < 3; i++) await p.keyboard.press('ArrowDown')
      const voce = () => ev(p, () => { const t = document.getElementById('conto-addebito'), o = document.getElementById(t.getAttribute('aria-activedescendant')); if (!o) return null
        const nome = o.getAttribute('aria-labelledby').split(' ').map(x => document.getElementById(x).textContent).join(' '), m = document.getElementById(o.getAttribute('aria-describedby'))
        return [o.getAttribute('aria-disabled'), nome, m.textContent, m.offsetHeight > 0, getComputedStyle(m).color] })
      ok(k + 'tendina: le frecce raggiungono la carta bloccata (APG listbox), aria-disabled, il motivo è un testo visibile collegato con aria-describedby', await voce(), ['true', 'Postepay Evolution •••• •••• •••• 1234', 'Bloccata', true, 'rgb(26, 28, 30)'])
      await p.keyboard.press('Enter'); await p.waitForTimeout(150)
      ok(k + 'tendina: Invio sulla voce non disponibile non la sceglie, l’elenco resta aperto e si annuncia il motivo', [await ev(p, () => [document.getElementById('conto-addebito').getAttribute('aria-expanded'), document.querySelector('input[name=conto-addebito]').value]), /non disponibile, bloccata/.test(await annuncio(p))], [['true', 'IT60X0542811101000000123456'], true])
      if (w === 1024 && process.env.AXE && existsSync(process.env.AXE)) {
        await p.addScriptTag({ path: process.env.AXE })
        ok(k + 'axe con la tendina aperta sulla voce non disponibile', await ev(p, async () => (await axe.run(document.getElementById('conto-addebito').closest('.form-group'), { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] })).violations.map(v => v.id + ' ×' + v.nodes.length + ': ' + v.nodes[0].target.join(' '))), [])
      }
      await p.keyboard.press('Tab')
      ok(k + 'tendina: Tab su una voce non disponibile chiude senza cambiare il conto', await ev(p, () => [document.getElementById('conto-addebito').getAttribute('aria-expanded'), document.querySelector('input[name=conto-addebito]').value]), ['false', 'IT60X0542811101000000123456'])
      await p.waitForTimeout(300); await p.click('#conto-addebito'); await p.click('.tendina-elenco:not([hidden]) [role=option][aria-disabled=true]', { force: true }); await p.waitForTimeout(300)
      ok(k + 'tendina: il clic sulla voce non disponibile non la sceglie e non chiude', await ev(p, () => [document.getElementById('conto-addebito').getAttribute('aria-expanded'), document.querySelector('input[name=conto-addebito]').value]), ['true', 'IT60X0542811101000000123456'])
      await p.keyboard.press('Escape')
      // 1b. scelte in box: «Corriere espresso» non disponibile per questo indirizzo
      ok(k + 'scelta in box non disponibile: aria-disabled (non disabled), motivo collegato, testi leggibili (non solo grigio)', await ev(p, () => { const i = document.getElementById('consegna-espresso'), m = document.getElementById('consegna-espresso-motivo'); return [i.getAttribute('aria-disabled'), i.disabled, i.getAttribute('aria-describedby').split(' ').includes(m.id), m.textContent, getComputedStyle(document.getElementById('consegna-espresso-etichetta')).color] }), ['true', false, true, 'Non disponibile per questo indirizzo', 'rgb(93, 94, 97)'])
      await p.locator('#consegna-espresso').click({ force: true }); await p.waitForTimeout(150)
      ok(k + 'scelta in box non disponibile: il clic non la sceglie (resta la scelta di prima) e si annuncia il motivo', [await ev(p, () => [document.getElementById('consegna-espresso').checked, document.getElementById('consegna-ufficio').checked]), /Corriere espresso: non disponibile, non disponibile per questo indirizzo/.test(await annuncio(p))], [[false, true], true])
      await p.locator('#consegna-casa').click({ force: true }); await p.keyboard.press('ArrowDown'); await p.waitForTimeout(100)
      ok(k + 'scelta in box non disponibile: la freccia ci arriva (il lettore di schermo la legge) ma non la sceglie', await ev(p, () => [document.activeElement.id, document.getElementById('consegna-espresso').checked, document.getElementById('consegna-casa').checked]), ['consegna-espresso', false, true])
      // 2. indirizzi salvati con «Un altro indirizzo»
      const ind = () => ev(p, () => { const b = document.getElementById('consegna-altro'); return [b.hidden, document.getElementById('consegna-altro-cerca').disabled, document.getElementById('consegna-altro-cerca').required, document.getElementById('consegna-altro-via').disabled, document.getElementById('consegna-altro-via').required] })
      ok(k + 'indirizzi salvati: Casa (Preferito) scelta; «Un altro indirizzo» chiuso, i suoi campi spenti', [await ev(p, () => [document.getElementById('consegna-ind-casa').checked, document.getElementById('consegna-ind-altro').getAttribute('aria-controls'), document.querySelector('.indirizzi-salvati button, .indirizzi-salvati a.btn') === null || !!document.querySelector('.indirizzi-salvati .box-rack button') === false]), await ind()], [[true, 'consegna-altro', true], [true, true, false, true, false]])
      ok(k + 'indirizzi salvati: badge testuali nell’etichetta (nel nome accessibile) e distinti', await ev(p, () => { const a = document.querySelector('#consegna-ind-casa-etichetta .tag'), b = document.querySelector('#consegna-ind-up-etichetta .tag'); return [a.textContent, b.textContent, getComputedStyle(a).backgroundColor !== getComputedStyle(b).backgroundColor, !!document.querySelector('.indirizzi-salvati .box-rack button')] }), ['Preferito', 'Consigliato', true, false])
      await p.locator('#consegna-ind-altro').click({ force: true })
      ok(k + 'indirizzi salvati: «Un altro indirizzo» apre la ricerca (richiesta); i campi restano chiusi (spenti) finché non si cerca o si sceglie «a mano»', await ind(), [false, false, true, true, true])
      await p.click('#consegna-altro .indirizzo-a-mano')
      ok(k + 'indirizzi salvati: «Inseriscilo a mano» accende i campi, richiesti, col focus su Via', [...(await ind()), await ev(p, () => document.activeElement.id)], [false, false, false, false, true, 'consegna-altro-via'])
      await p.locator('#consegna-ind-lavoro').click({ force: true })
      ok(k + 'indirizzi salvati: scegliere un indirizzo salvato richiude e spegne i campi (non si inviano né si validano)', await ind(), [true, true, false, true, false])
      // 3. importo Da / A nei filtri
      const A_ = 'section.filtri:not(.filtri-a-pannello)'
      const conta = () => ev(p, A_ => document.querySelector(A_ + ' [data-filtri-conteggio]').textContent, A_)
      const c0 = await conta()
      await p.fill('#filtri-importo-da', '100'); await p.locator('#filtri-importo-da').press('Tab')
      const c1 = await conta()
      ok(k + 'importo: «Da 100» filtra subito (all’uscita dal campo) e accende «Azzera filtri»', [c0 !== c1, await ev(p, A_ => document.querySelector(A_ + ' .filtri-azzera').hidden, A_)], [true, false])
      await p.fill('#filtri-importo-a', '50'); await p.locator('#filtri-importo-a').press('Tab')
      const err = () => ev(p, () => ['da', 'a'].map(x => { const c = document.getElementById('filtri-importo-' + x), g = c.closest('.form-group'); const m = (c.getAttribute('aria-describedby') || '').split(' ').map(i => document.getElementById(i)).filter(e => e && e.classList.contains('help-block'))[0]; return [g.classList.contains('has-error'), c.getAttribute('aria-invalid'), m ? m.textContent : null] }))
      ok(k + 'importo: «A» sotto «Da» → errore sul campo che sbaglia (A), non su Da', await err(), [[false, null, null], [true, 'true', 'L’importo massimo deve essere almeno 100 €']])
      ok(k + 'importo: con «A» sbagliato il filtro tiene solo «Da» (il conteggio non cambia)', await conta(), c1)
      if (w === 1024) {
        await p.click('button[type=submit]'); await p.waitForTimeout(150)
        ok(k + 'importo: all’invio l’errore è nel riepilogo e porta al campo «A»', await ev(p, () => { const a = document.querySelector('#riepilogo-errori a[href="#filtri-importo-a"]'); return a && a.textContent }), 'L’importo massimo deve essere almeno 100 €')
      }
      await p.fill('#filtri-importo-a', '200'); await p.locator('#filtri-importo-a').press('Tab'); await p.waitForTimeout(250)
      ok(k + 'importo: corretto «A», l’errore sparisce (anche dal riepilogo) e il filtro usa tutti e due', [await err(), await ev(p, () => !document.querySelector('#riepilogo-errori a[href="#filtri-importo-a"]')), (await conta()) !== c1], [[[false, null, null], [false, null, null]], true, true])
      await p.fill('#filtri-importo-da', 'cento'); await p.locator('#filtri-importo-da').press('Tab')
      ok(k + 'importo: lettere al posto delle cifre → errore su «Da» con l’esempio', (await err())[0], [true, 'true', 'Scrivi l’importo in cifre, per esempio 50 o 50,50'])
      await p.click(A_ + ' .filtri-azzera')
      ok(k + 'importo: «Azzera filtri» svuota anche Da e A e toglie l’errore', await ev(p, () => [document.getElementById('filtri-importo-da').value, document.getElementById('filtri-importo-a').value, !!document.querySelector('.form-importo-intervallo .has-error')]), ['', '', false])
      ok(k + 'importo: Da e A affiancati, alti 66, larghi al massimo 200', await ev(p, () => { const r = ['da', 'a'].map(x => document.getElementById('filtri-importo-' + x).closest('.form-group').querySelector('.input-group').getBoundingClientRect()); return [Math.round(r[0].top) === Math.round(r[1].top), Math.round(r[0].height), r.every(x => x.width <= 200.5)] }), [true, 66, true])
      // 4. tessere a icona come primo livello dei filtri (prova B)
      const B_ = 'section.filtri-a-pannello'
      await p.click(B_ + ' [data-filtri-apri]')
      ok(k + 'tessere: primo livello del pannello (prima delle chip e dell’importo), ' + (w < 768 ? 'due' : 'tre') + ' per riga, alte almeno 48, icona di tipo nascosta al lettore', await ev(p, () => { const pn = document.getElementById('pfb-pannello'), fs = [...pn.querySelectorAll(':scope > fieldset')].map(f => f.querySelector('legend').firstChild.textContent.trim()); const t = [...pn.querySelectorAll('.box-tessera')].map(x => x.getBoundingClientRect()); return [fs, new Set(t.map(r => Math.round(r.top))).size, t.every(r => r.height >= 48), [...pn.querySelectorAll('.tessera-icona')].every(s => s.getAttribute('aria-hidden') === 'true')] }), [['Prodotto', 'Tipo di movimento', 'Periodo', 'Importo'], w < 768 ? 2 : 1, true, true])
      await p.locator('#pfb-prodotto-conto').focus(); await p.keyboard.press('Space')
      const sp = () => ev(p, () => { const l = document.querySelector('label[for=pfb-prodotto-conto]'), a = getComputedStyle(l, '::after'), b = getComputedStyle(l, '::before'), r = l.getBoundingClientRect(), box = l.closest('.box-rack').getBoundingClientRect(); return [document.getElementById('pfb-prodotto-conto').checked, a.backgroundColor, b.borderRightColor, parseFloat(a.left) > r.width / 2, parseFloat(a.top) < 12] })
      ok(k + 'tessere: Spazio da tastiera la sceglie; casella piena blu con la spunta bianca, in alto a destra', await sp(), [true, 'rgb(0, 71, 187)', 'rgb(255, 255, 255)', true, true])
      ok(k + 'tessere: la scelta filtra e diventa una chip applicata («Conto BancoPosta» con la ×), il comando conta 3', await ev(p, B_ => [[...document.querySelectorAll(B_ + ' .filtro-applicato')].map(b => b.textContent.trim()), document.querySelector(B_ + ' [data-filtri-quanti-bottone]').textContent], B_), [['Conto BancoPosta', 'Bonifici', 'Bollettini'], '(3)'])
      await p.keyboard.press('Space')
      ok(k + 'tessere: di nuovo Spazio la toglie', await ev(p, () => document.getElementById('pfb-prodotto-conto').checked), false)
      await p.fill('#pfb-importo-da', '1000'); await p.locator('#pfb-importo-da').press('Tab')
      ok(k + 'tessere e importo nel pannello: l’intervallo diventa una chip applicata («Importo da 1.000 €»)', await ev(p, B_ => [...document.querySelectorAll(B_ + ' .filtro-applicato')].map(b => b.textContent.trim()), B_), ['Bonifici', 'Bollettini', 'Importo da 1.000 €'])
      await p.click(B_ + ' .filtro-applicato[data-per=pfb-importo-da]')
      ok(k + 'la × della chip «Importo» svuota Da e A', await ev(p, () => document.getElementById('pfb-importo-da').value), '')
      if (process.env.AXE && existsSync(process.env.AXE)) for (const scuro of [false, true]) {
        await ev(p, s => document.documentElement.classList.toggle('tema-scuro', s), scuro); await p.waitForTimeout(600)
        if (!(await ev(p, () => !!window.axe))) await p.addScriptTag({ path: process.env.AXE })
        ok(k + 'axe ' + (scuro ? 'scuro' : 'chiaro') + ' coi pezzi Zenit aperti (indirizzo nuovo, pannello con tessere, errore d’importo)', await ev(p, async () => {
          document.querySelector('label[for=consegna-ind-altro]').click()
          return (await axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] })).violations.map(v => v.id + ' ×' + v.nodes.length + ': ' + v.nodes[0].target.join(' ')) }), [])
      }
      await p.close()
    }
  }
  {
    // --- axe sulla pagina intera, chiaro e scuro, 414 e 1024; nessuno sbordo nel contenuto; box allineati nelle righe
    for (const w of [1024, 414]) for (const scuro of [false, true]) {
      const p = await nuova(w, { scuro })
      if (process.env.AXE && existsSync(process.env.AXE)) {
        await p.addScriptTag({ path: process.env.AXE })
        ok('nuovi axe ' + w + ' ' + (scuro ? 'scuro' : 'chiaro') + ': pagina intera', await ev(p, async () => (await axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] })).violations.map(v => v.id + ' ×' + v.nodes.length + ': ' + v.nodes[0].target.join(' '))), [])
      }
      await p.close()
    }
    for (const w of [320, 414, 768, 1024, 1440]) {
      const p = await nuova(w)
      ok('nuovi sbordo ' + w + ': nessun elemento del modulo esce dalla pagina', await ev(p, () => { const W = document.documentElement.clientWidth; return [...document.querySelectorAll('#main *')].filter(e => { const r = e.getBoundingClientRect(); return r.width && r.right > W + 0.5 && getComputedStyle(e).visibility !== 'hidden' }).map(e => (e.id || e.className).toString().slice(0, 40)).slice(0, 5) }), [])
      if (w >= 768) ok('nuovi allineamento ' + w + ': nelle righe a più colonne i box stanno allo stesso livello', await ev(p, () => {
        const out = []
        for (const row of document.querySelectorAll('#main .main-pills .row')) {
          const cols = [...row.children].filter(c => /\bcol-/.test(c.className) && c.offsetHeight)
          if (cols.length < 2) continue
          const tops = cols.map(c => { const b = c.querySelector(':scope > .form-group-boxed > .input-group, :scope > .form-group-boxed > .form-control, :scope > .form-group-boxed > .select-wrapper > .form-control'); return b ? Math.round(b.getBoundingClientRect().top) : null }).filter(t => t !== null)
          if (tops.length > 1 && new Set(cols.map(c => Math.round(c.getBoundingClientRect().top))).size === 1 && Math.max(...tops) - Math.min(...tops) > 1) out.push((row.closest('.main-pills').querySelector('h2') || {}).textContent + ': ' + tops.join('/'))
        }
        return out
      }), [])
      await p.close()
    }
  }
} finally { await browser.close(); for (const f of tmp) rmSync(join(KIT, f), { force: true }) }
esito['errori JavaScript'] = { v: errori, ok: errori.length === 0 }
writeFileSync(join(QUI, 'verifica-js.json'), JSON.stringify(esito, null, 1))
for (const [k, v] of Object.entries(esito)) console.log((v.ok ? 'OK ' : 'NO ') + k + ': ' + JSON.stringify(v.v))
