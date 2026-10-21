// PROVA di «Più scelte e codice» (selezione) nella pagina del modulo.
//   (server: python3 -m http.server 8091 -d scratchpad/campi-boxati/modulo)
//   NODE_PATH=$(npm root -g) AXE=<axe.min.js> node consegna/nuova-ui-moduli/nuovi/selezione/prova.mjs
// Costruisce scratchpad/campi-boxati/modulo/__selezione.html (prova.html col frammento in testa al modulo, più
// __selezione.css e __selezione.js accanto), poi prova comportamento, tastiera, ARIA, chip, conto alla rovescia (il
// tempo si accelera con l'orologio finto di Playwright), tema scuro, axe e contrasti. Stampa righe OK / NO.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { createRequire } from 'node:module'
const QUI = dirname(new URL(import.meta.url).pathname), REPO = join(QUI, '..', '..', '..', '..')
const { trovaChromium } = await import(join(REPO, 'tools/gate/chromium.mjs'))
const require = createRequire(join(process.env.NODE_PATH || '', 'x')); const { chromium } = require('playwright')
const MOD = join(REPO, 'scratchpad/campi-boxati/modulo'), URL0 = 'http://localhost:8091/__selezione.html'
const AXE = process.env.AXE || '/tmp/claude-0/-home-user-posteit-code-connect/09fbc9b3-329c-5f24-ad24-5ef594508ad0/scratchpad/axe/node_modules/axe-core/axe.min.js'
const SCATTI = join(REPO, 'scratchpad/campi-boxati/modulo/__selezione-scatti'); mkdirSync(SCATTI, { recursive: true })

// --- la pagina di prova ---
let html = readFileSync(join(MOD, 'prova.html'), 'utf8')
const fr = readFileSync(join(QUI, 'frammento.html'), 'utf8')
const apri = html.match(/<form id="form-1"[^>]*>\s*<div class="col-sm-12">/)
if (!apri) throw new Error('inizio del modulo non trovato in prova.html')
html = html.replace(apri[0], apri[0] + '\n' + fr + '\n')
html = html.replace('<link type="text/css" rel="stylesheet" href="assets-da/core/css/tema-scuro-proposta.css">', m => m + '\n<link type="text/css" rel="stylesheet" href="__selezione.css">')
html = html.replace(/(<script src="assets-da\/core\/js\/form-boxed\.js"[^>]*><\/script>)/, '$1\n<script src="__selezione.js"></script>')
if (!html.includes('__selezione.css') || !html.includes('__selezione.js')) throw new Error('link o script non inseriti')
writeFileSync(join(MOD, '__selezione.html'), html)
writeFileSync(join(MOD, '__selezione.css'), readFileSync(join(QUI, 'stile.css')))
writeFileSync(join(MOD, '__selezione.js'), readFileSync(join(QUI, 'script.js')))

let nOk = 0, nNo = 0
const ok = (nome, v, atteso) => {
  const buono = atteso === undefined ? !!v : JSON.stringify(v) === JSON.stringify(atteso)
  if (buono) nOk++; else nNo++
  console.log((buono ? 'OK ' : 'NO ') + nome + (buono ? '' : '  → ' + JSON.stringify(v) + (atteso === undefined ? '' : ' (atteso ' + JSON.stringify(atteso) + ')')))
}

const browser = await chromium.launch({ executablePath: trovaChromium() })
async function pagina(w, scuro) {
  const ctx = await browser.newContext({ viewport: { width: w, height: 900 }, colorScheme: scuro ? 'dark' : 'light' })
  await ctx.addInitScript(s => { try { localStorage.setItem('modulo-prova-tema', s ? 'scuro' : 'chiaro') } catch (e) {} }, scuro)
  const pg = await ctx.newPage()
  pg.errori = []
  pg.on('pageerror', e => pg.errori.push(e.message))
  pg.on('console', m => { if (m.type() === 'error' && !/favicon|Failed to load resource/.test(m.text())) pg.errori.push('console: ' + m.text()) })
  await pg.clock.install()
  await pg.goto(URL0, { waitUntil: 'load' })
  await pg.waitForTimeout(300)
  return pg
}
const fuoco = pg => pg.evaluate(() => { const a = document.activeElement; return a && (a.id || a.getAttribute('aria-label') || a.className) })
async function axe(pg, nome) {
  if (!existsSync(AXE)) { ok('axe disponibile', false); return }
  if (!(await pg.evaluate(() => !!window.axe))) await pg.addScriptTag({ path: AXE })
  const v = await pg.evaluate(async () => (await axe.run('.selezione-sezione', { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'] }))
    .violations.filter(v => v.id !== 'heading-order' && v.id !== 'region').map(v => v.id + ' ×' + v.nodes.length + ': ' + v.nodes.slice(0, 2).map(n => n.target.join(' ')).join(' | ')))
  ok('axe ' + nome, v, [])
}
// contrasto WCAG fra il colore di un elemento (testo o bordo) e il fondo effettivo (primo antenato col fondo pieno)
async function contrasto(pg, sel, quale = 'color', fondoSel = null) {
  return pg.evaluate(([sel, quale, fondoSel]) => {
    const el = document.querySelector(sel); if (!el) return null
    const rgb = s => (s.match(/[\d.]+/g) || []).map(Number)
    const lum = c => { const [r, g, b] = c.slice(0, 3).map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4 }); return 0.2126 * r + 0.7152 * g + 0.0722 * b }
    const fondo = n => { for (let x = n; x; x = x.parentElement) { const c = rgb(getComputedStyle(x).backgroundColor); if (c.length === 3 || c[3] > 0.9) return c } return [255, 255, 255] }
    const a = rgb(getComputedStyle(el)[quale]), b = fondo(fondoSel ? document.querySelector(fondoSel) : (quale === 'color' ? el : el.parentElement))
    const [l1, l2] = [lum(a), lum(b)].sort((x, y) => y - x)
    return Math.round((l1 + 0.05) / (l2 + 0.05) * 100) / 100
  }, [sel, quale, fondoSel])
}

try {
  // ======================== 1. SELEZIONE MULTIPLA (1024, chiaro) ========================
  {
    const pg = await pagina(1024, false)
    const s = await pg.evaluate(() => {
      const c = document.getElementById('sel-m1'), l = document.getElementById(c.getAttribute('aria-controls'))
      return { ruolo: c.getAttribute('role'), auto: c.getAttribute('aria-autocomplete'), esp: c.getAttribute('aria-expanded'), lista: l && l.getAttribute('role'),
        multi: l && l.getAttribute('aria-multiselectable'), nomeLista: l && l.getAttribute('aria-label'), etichetta: document.querySelector('label[for=sel-m1]').textContent.trim(),
        fsNascosto: c.closest('.scelta-multipla').querySelector('fieldset').hidden, desc: c.getAttribute('aria-describedby') }
    })
    ok('multipla: combobox con listbox aria-multiselectable', [s.ruolo, s.auto, s.esp, s.lista, s.multi], ['combobox', 'list', 'false', 'listbox', 'true'])
    ok('multipla: etichetta e nome dell’elenco dalla legenda', [s.etichetta, s.nomeLista], ['Servizi che ti interessano', 'Servizi che ti interessano'])
    ok('multipla: le chip a checkbox restano nascoste per l’invio', s.fsNascosto, true)
    ok('multipla: descrizione = nota + contatore', s.desc, 'sel-m1-nota sel-m1-conta')
    // da tastiera: Tab nel campo (focus ring sul box), Freccia giù apre e attiva la prima voce
    await pg.focus('#sel-m1'); await pg.keyboard.press('Shift+Tab'); await pg.keyboard.press('Tab')
    ok('tastiera: Tab nel campo, focus ring sul box', await pg.evaluate(() => { const st = getComputedStyle(document.getElementById('sel-m1').closest('.input-group')); return [document.activeElement.id, st.outlineStyle, st.outlineWidth] }), ['sel-m1', 'solid', '3px'])
    await pg.keyboard.press('ArrowDown')
    let r = await pg.evaluate(() => { const c = document.getElementById('sel-m1'); return [c.getAttribute('aria-expanded'), document.querySelectorAll('#sel-m1-elenco [role=option]').length, c.getAttribute('aria-activedescendant'), document.querySelector('#sel-m1-elenco .is-attiva').textContent] })
    ok('tastiera: Freccia giù apre l’elenco intero sulla prima voce', r, ['true', 16, 'sel-m1-elenco-0', 'Conto BancoPosta'])
    await pg.keyboard.press('Enter'); await pg.waitForTimeout(150)
    r = await pg.evaluate(() => ({ sel: document.getElementById('sel-m1-elenco-0').getAttribute('aria-selected'), aperto: document.getElementById('sel-m1').getAttribute('aria-expanded'),
      chip: [...document.querySelectorAll('#sel-m1-conta + .scelta-chip li')].map(l => l.textContent.trim()), conta: document.getElementById('sel-m1-conta').textContent,
      check: document.querySelector('#sel-m1-1').checked, annuncio: document.querySelector('.form-group-scelta [role=status]').textContent }))
    ok('tastiera: Invio sceglie, l’elenco resta aperto', [r.sel, r.aperto], ['true', 'true'])
    ok('chip: la scelta diventa una chip e la checkbox nascosta si spunta', [r.chip, r.check], [['Conto BancoPosta'], true])
    ok('contatore «1 scelto su 5»', r.conta, '1 scelto su 5')
    ok('annuncio «Aggiunto: …»', r.annuncio, 'Aggiunto: Conto BancoPosta. 1 scelto su 5')
    // scrivere filtra, la voce attiva è la prima trovata, l'evidenza è sul pezzo scritto
    await pg.keyboard.type('pac'); await pg.waitForTimeout(100)
    r = await pg.evaluate(() => [[...document.querySelectorAll('#sel-m1-elenco [role=option]')].map(o => o.textContent), document.querySelector('#sel-m1-elenco .is-attiva mark').textContent])
    ok('scrivere filtra («pac» → Spedizioni di pacchi), il pezzo trovato è evidenziato', r, [['Spedizioni di pacchi'], 'pac'])
    await pg.waitForTimeout(600)
    ok('annuncio del numero di risultati', await pg.evaluate(() => document.querySelector('.form-group-scelta [role=status]').textContent), '1 risultato, usa le frecce per sceglierli')
    await pg.keyboard.press('Enter'); await pg.waitForTimeout(100)
    r = await pg.evaluate(() => [document.getElementById('sel-m1').value, document.querySelectorAll('#sel-m1-elenco [role=option]').length, document.querySelector('#sel-m1-elenco .is-attiva').textContent])
    ok('dopo la scelta dal filtro: campo vuoto, elenco intero, attiva la voce scelta', r, ['', 16, 'Spedizioni di pacchi'])
    // la voce già scelta è segnata nell'elenco; Invio su una scelta la toglie
    ok('voci già scelte segnate (aria-selected)', await pg.evaluate(() => [...document.querySelectorAll('#sel-m1-elenco [aria-selected=true]')].map(o => o.textContent)), ['Conto BancoPosta', 'Spedizioni di pacchi'])
    await pg.keyboard.press('Home'); await pg.keyboard.press('ArrowUp')   // dall'ultima, su di uno
    // freccia su dalla voce 10 (pacchi) → 9 (Investimenti)
    ok('Freccia su sale di una voce', await pg.evaluate(() => document.querySelector('#sel-m1-elenco .is-attiva').textContent), 'Investimenti')
    await pg.keyboard.press('ArrowDown'); await pg.keyboard.press('Enter'); await pg.waitForTimeout(100)
    ok('Invio su una voce scelta la toglie', await pg.evaluate(() => [document.getElementById('sel-m1-elenco-10').getAttribute('aria-selected'), document.getElementById('sel-m1-conta').textContent]), ['false', '1 scelto su 5'])
    // Esc chiude; seconda Esc svuota il testo, non le scelte
    await pg.keyboard.press('Escape')
    ok('Esc chiude l’elenco', await pg.evaluate(() => [document.getElementById('sel-m1').getAttribute('aria-expanded'), document.getElementById('sel-m1-elenco').hidden, document.getElementById('sel-m1').hasAttribute('aria-activedescendant')]), ['false', true, false])
    // Backspace nel campo vuoto toglie l'ultima scelta
    await pg.keyboard.press('ArrowDown'); await pg.keyboard.press('ArrowDown'); await pg.keyboard.press('Enter')   // + Libretto
    await pg.keyboard.press('Escape'); await pg.keyboard.press('Backspace'); await pg.waitForTimeout(100)
    r = await pg.evaluate(() => [[...document.querySelectorAll('#sel-m1-conta + .scelta-chip li')].map(l => l.textContent.trim()), document.querySelector('.form-group-scelta [role=status]').textContent])
    ok('Backspace nel campo vuoto toglie l’ultima scelta', r, [['Conto BancoPosta'], 'Tolto: Libretto di risparmio. 1 scelto su 5'])
    await pg.keyboard.type('ab'); await pg.keyboard.press('Backspace')
    ok('Backspace con del testo cancella il testo, non la chip', await pg.evaluate(() => [document.getElementById('sel-m1').value, document.querySelectorAll('#sel-m1-conta + .scelta-chip li').length]), ['a', 1])
    await pg.keyboard.press('Backspace'); await pg.keyboard.press('Escape')
    // la × della chip: nome «Togli …», Tab ci arriva, Invio toglie e il focus torna nel campo
    ok('la × ha il nome «Togli <voce>»', await pg.evaluate(() => document.querySelector('#sel-m1-conta + .scelta-chip .scelta-togli').getAttribute('aria-label')), 'Togli Conto BancoPosta')
    await pg.keyboard.press('Tab')
    ok('Tab dal campo va alla × (la freccia «Elenco» non è una fermata)', await fuoco(pg), 'Togli Conto BancoPosta')
    await pg.keyboard.press('Enter'); await pg.waitForTimeout(100)
    ok('× da tastiera: tolta, focus nel campo, il blocco delle chip sparisce', await pg.evaluate(() => [document.activeElement.id, document.querySelector('#sel-m1-conta').closest('.scelta-scelte').hidden, document.getElementById('sel-m1-conta').textContent]), ['sel-m1', true, 'Nessun servizio scelto'])
    // mouse: clic sul campo apre, clic sulle voci sceglie, focus resta nel campo
    await pg.click('#sel-m1')
    ok('clic sul campo apre l’elenco', await pg.evaluate(() => document.getElementById('sel-m1').getAttribute('aria-expanded')), 'true')
    for (const i of [3, 5, 6]) await pg.click('#sel-m1-elenco-' + i)
    ok('clic sulle voci: tre chip, focus nel campo', await pg.evaluate(() => [document.querySelectorAll('#sel-m1-conta + .scelta-chip li').length, document.activeElement.id]), [3, 'sel-m1'])
    await axe(pg, 'chiaro, elenco aperto con scelte')
    // il massimo: 5 scelte, la sesta spiega perché no, le voci libere sono spente
    for (const i of [7, 8]) await pg.click('#sel-m1-elenco-' + i)
    r = await pg.evaluate(() => [document.getElementById('sel-m1-conta').textContent, document.querySelectorAll('#sel-m1-elenco [aria-disabled=true]').length])
    ok('al massimo: «5 scelti, il massimo» e le 11 voci libere aria-disabled', r, ['5 scelti, il massimo', 11])
    await pg.click('#sel-m1-elenco-0', { force: true })   // aria-disabled: Playwright non clicca da sé
    r = await pg.evaluate(() => { const g = document.getElementById('sel-m1').closest('.form-group'); return [g.classList.contains('has-warning'), (g.querySelector('.help-block') || {}).textContent, document.getElementById('sel-m1').getAttribute('aria-describedby'), !!g.querySelector('label img[alt="Attenzione:"]'), document.querySelectorAll('#sel-m1-conta + .scelta-chip li').length] })
    ok('sesta scelta: attenzione col messaggio, descritto dal campo, nessuna chip in più', r, [true, 'Ne hai già scelti 5, il massimo: per aggiungere Conto BancoPosta, togline uno', 'sel-m1-esito sel-m1-nota sel-m1-conta', true, 5])
    await pg.keyboard.press('Escape')   // a elenco aperto le chip stanno sotto l'elenco: si chiude, poi si tocca la ×
    await pg.click('#sel-m1-conta + .scelta-chip .scelta-togli')
    r = await pg.evaluate(() => { const g = document.getElementById('sel-m1').closest('.form-group'); return [g.classList.contains('has-warning'), !!g.querySelector('.help-block'), document.querySelectorAll('#sel-m1-elenco [aria-disabled=true]').length, document.activeElement.getAttribute('aria-label')] })
    ok('togliere una scelta chiude l’attenzione; il focus passa alla × successiva', r, [false, false, 0, 'Togli Prestiti personali'])
    // errore del server: si chiude scegliendo
    r = await pg.evaluate(() => { const c = document.getElementById('sel-m3'); return [c.getAttribute('aria-invalid'), c.getAttribute('aria-describedby'), c.closest('.form-group').classList.contains('has-error'), document.getElementById('sel-m3-esito').textContent] })
    ok('errore: aria-invalid, esito descritto, stato sul box', r, ['true', 'sel-m3-esito sel-m3-nota sel-m3-conta', true, 'Scegli almeno un servizio'])
    await pg.click('label[for=sel-m3]'); await pg.click('#sel-m3-elenco-2')   // il clic sull'etichetta è un clic sul campo
    ok('errore: scegliere lo chiude', await pg.evaluate(() => [document.getElementById('sel-m3').hasAttribute('aria-invalid'), document.getElementById('sel-m3').closest('.form-group').classList.contains('has-error')]), [false, false])
    // compilato dal server, disabilitato
    ok('compilato: 3 chip dalle checkbox spuntate', await pg.evaluate(() => [...document.querySelectorAll('#sel-m2-conta + .scelta-chip li')].map(l => l.textContent.trim())), ['Conto BancoPosta', 'Carta Postepay', 'Spedizioni di pacchi'])
    ok('disabilitato: campo spento, chip senza ×', await pg.evaluate(() => [document.getElementById('sel-m5').disabled, document.querySelectorAll('#sel-m5-conta + .scelta-chip li').length, document.querySelectorAll('#sel-m5-conta + .scelta-chip button').length]), [true, 2, 0])
    // idempotenza: rilanciare lo script non raddoppia
    await pg.addScriptTag({ url: '__selezione.js' }); await pg.waitForTimeout(100)
    ok('script idempotente', await pg.evaluate(() => [document.querySelectorAll('.form-group-scelta').length, document.querySelectorAll('.otp-reinvio-attesa').length]), [5, 7])
    // contrasti in chiaro
    const c1 = { chip: await contrasto(pg, '#sel-m2-conta + .scelta-chip .scelta-chip-testo', 'color', '#sel-m2-conta + .scelta-chip .risposta-chiusa'), conta: await contrasto(pg, '#sel-m2-conta'),
      link: await contrasto(pg, '#sel-o2-domanda ~ .otp-reinvio-invia'), attesa: await contrasto(pg, '#sel-o1-domanda'), conto: await contrasto(pg, '.otp-reinvio-conto'),
      segno: await contrasto(pg, '.scelta-segno', 'borderTopColor', '#sel-m1-elenco') }
    ok('contrasti in chiaro ≥ 4,5 (testi) e ≥ 3 (casella) ' + JSON.stringify(c1), c1.chip >= 4.5 && c1.conta >= 4.5 && c1.link >= 4.5 && c1.attesa >= 4.5 && c1.conto >= 4.5 && c1.segno >= 3)
    ok('nessun errore JavaScript (multipla)', pg.errori, [])
    await pg.context().close()
  }

  // ======================== 2. CODICE: REINVIO E SCADENZA (orologio accelerato) ========================
  {
    const pg = await pagina(1024, false)
    const stato = id => pg.evaluate(id => { const r = document.getElementById(id + '-domanda').closest('.otp-reinvio'); const b = r.querySelector('.otp-reinvio-invia'), a = r.querySelector('.otp-reinvio-attesa')
      return { domanda: r.querySelector('.otp-reinvio-domanda').hidden ? null : r.querySelector('.otp-reinvio-domanda').textContent, attesa: a.hidden ? null : a.textContent, bottone: b.hidden ? null : b.textContent, tipo: b.type, annuncio: r.querySelector('[role=status]').textContent, live: a.getAttribute('aria-live') } }, id)
    let s = await stato('sel-o1')
    ok('reinvio: all’inizio l’attesa, niente bottone', [s.domanda, s.attesa, s.bottone], ['Non hai ricevuto il codice?', 'Puoi chiederne un altro tra 0:30', null])
    ok('reinvio: con lo script il bottone non invia il modulo', s.tipo, 'button')
    ok('reinvio: il conto alla rovescia non è una regione live', s.live, null)
    await pg.clock.fastForward(12000); await pg.waitForTimeout(400)
    s = await stato('sel-o1')
    ok('reinvio: 12 s dopo «0:18», nessun annuncio mentre scende', [s.attesa, s.annuncio], ['Puoi chiederne un altro tra 0:18', ''])
    await pg.clock.fastForward(19000); await pg.waitForTimeout(400)
    s = await stato('sel-o1')
    ok('reinvio: finita l’attesa compare «Invialo di nuovo», annunciato una volta', [s.attesa, s.bottone, s.annuncio], [null, 'Invialo di nuovo', 'Ora puoi chiedere un nuovo codice'])
    ok('reinvio: nome e descrizione del bottone', await pg.evaluate(() => { const b = document.querySelector('#sel-o1-domanda ~ .otp-reinvio-invia'); return [b.textContent, document.getElementById(b.getAttribute('aria-describedby')).textContent] }), ['Invialo di nuovo', 'Non hai ricevuto il codice?'])
    // da tastiera: scrivere due cifre, Tab fino al bottone, Invio
    await pg.focus('#sel-o1-1'); await pg.keyboard.type('48')
    for (let i = 0; i < 6 && (await fuoco(pg)) !== 'otp-reinvio-invia'; i++) await pg.keyboard.press('Tab')
    ok('tastiera: Tab dalle caselle arriva al bottone', await fuoco(pg), 'otp-reinvio-invia')
    const anello = await pg.evaluate(() => { const b = document.activeElement, st = getComputedStyle(b); return [st.outlineStyle, st.outlineWidth] })
    ok('tastiera: focus ring sul bottone', anello, ['solid', '3px'])
    await pg.keyboard.press('Enter'); await pg.waitForTimeout(100)
    ok('invio in corso: il bottone resta (aria-disabled) e dice «Invio in corso…»', await pg.evaluate(() => { const b = document.querySelector('#sel-o1-domanda ~ .otp-reinvio-invia'); return [b.getAttribute('aria-disabled'), b.textContent, document.activeElement === b] }), ['true', 'Invio in corso…', true])
    await pg.waitForTimeout(900)
    s = await stato('sel-o1')
    ok('nuovo codice: caselle vuote, focus sulla prima, l’attesa riparte', [await pg.evaluate(() => [...document.querySelectorAll('[id^=sel-o1-][maxlength="1"]')].map(c => c.value).join('')), await fuoco(pg), s.domanda, s.attesa, s.annuncio],
      ['', 'sel-o1-1', 'Ti abbiamo mandato un nuovo codice.', 'Puoi chiederne un altro tra 0:30', 'Nuovo codice inviato. Puoi chiederne un altro tra 30 secondi'])
    ok('dopo un Invio da tastiera il focus nella casella ha il focus ring (niente .focus-mouse)', await pg.evaluate(() => document.activeElement.classList.contains('focus-mouse')), false)
    // scadenza: il codice vale 5 minuti
    await pg.clock.fastForward(301000); await pg.waitForTimeout(400)
    s = await stato('sel-o1')
    const sc = await pg.evaluate(() => { const g = document.getElementById('sel-o1-1').closest('.form-group'); return [g.classList.contains('has-warning'), (g.querySelector(':scope > .help-block') || {}).textContent, !!g.querySelector('legend img[alt="Attenzione:"]'), document.getElementById('sel-o1-1').getAttribute('aria-describedby')] })
    ok('scadenza: stato di attenzione, esito, icona nella legenda, esito descritto', sc, [true, 'Il codice è scaduto: chiedine uno nuovo', true, 'sel-o1-scaduto sel-o1-nota'])
    ok('scadenza: bottone subito attivo «Invia un nuovo codice», annuncio', [s.domanda, s.attesa, s.bottone, s.annuncio], [null, null, 'Invia un nuovo codice', 'Il codice è scaduto: chiedine uno nuovo con il bottone sotto il campo'])
    await pg.click('#sel-o1-domanda ~ .otp-reinvio-invia'); await pg.waitForTimeout(1000)
    ok('chiederne uno nuovo toglie lo scaduto (mouse: focus senza focus ring)', await pg.evaluate(() => { const g = document.getElementById('sel-o1-1').closest('.form-group'); return [g.classList.contains('has-warning'), !!g.querySelector(':scope > .help-block'), !!g.querySelector('legend img'), document.activeElement.id, document.activeElement.classList.contains('focus-mouse')] }), [false, false, false, 'sel-o1-1', true])
    // stati scritti dal server
    s = await stato('sel-o2'); ok('«dopo l’attesa»: bottone attivo subito', [s.attesa, s.bottone], [null, 'Invialo di nuovo'])
    s = await stato('sel-o3'); ok('«scaduto» dal server: senza domanda, «Invia un nuovo codice»', [s.domanda, s.bottone], [null, 'Invia un nuovo codice'])
    // campo unico (prova B)
    const u = await pg.evaluate(() => { const c = document.getElementById('sel-pb'); return [c.getAttribute('autocomplete'), c.getAttribute('inputmode'), c.getAttribute('maxlength'), c.type, document.querySelector('label[for=sel-pb]').textContent.trim()] })
    ok('campo unico: one-time-code, numeric, maxlength 6, etichetta nel box', u, ['one-time-code', 'numeric', '6', 'text', 'Codice ricevuto via SMS'])
    await pg.click('label[for=sel-pb]')
    await pg.evaluate(() => { const c = document.getElementById('sel-pb'); const dt = new DataTransfer(); dt.setData('text', '482 913'); c.dispatchEvent(new ClipboardEvent('paste', { clipboardData: dt, bubbles: true, cancelable: true })) })
    ok('campo unico: incollare «482 913» dà «482913»', await pg.evaluate(() => document.getElementById('sel-pb').value), '482913')
    await pg.fill('#sel-pb', ''); await pg.keyboard.type('12a-34')
    ok('campo unico: si scrivono solo cifre', await pg.evaluate(() => document.getElementById('sel-pb').value), '1234')
    // caselle (prova A): incollare riempie tutto (form-boxed.js), il reinvio è lo stesso
    await pg.click('#sel-pa-1')
    await pg.evaluate(() => { const c = document.getElementById('sel-pa-1'); const dt = new DataTransfer(); dt.setData('text', '482 913'); c.dispatchEvent(new ClipboardEvent('paste', { clipboardData: dt, bubbles: true, cancelable: true })) })
    ok('caselle: incollare «482 913» riempie le sei caselle', await pg.evaluate(() => [...document.querySelectorAll('[id^=sel-pa-][maxlength="1"]')].map(c => c.value).join('')), '482913')
    await axe(pg, 'chiaro, codici')
    ok('nessun errore JavaScript (codice)', pg.errori, [])
    await pg.context().close()
  }

  // ======================== 2-bis. SENZA JAVASCRIPT ========================
  {
    const ctx = await browser.newContext({ viewport: { width: 414, height: 900 }, javaScriptEnabled: false })
    const pg = await ctx.newPage(); await pg.goto(URL0, { waitUntil: 'load' })
    const r = await pg.evaluate(() => { const fs = document.querySelector('[data-scelta-id=sel-m1] fieldset'); const b = document.querySelector('#sel-o2-domanda ~ .otp-reinvio-invia')
      return [!fs.hidden && fs.getBoundingClientRect().height > 0, fs.querySelectorAll('input[type=checkbox]').length, document.querySelectorAll('.form-group-scelta').length, b.type, b.name + '=' + b.value, b.hasAttribute('formnovalidate')] })
    ok('senza JavaScript: si sceglie dalle chip a checkbox, «Invialo di nuovo» invia il modulo', r, [true, 16, 0, 'submit', 'azione=reinvia-codice', true])
    await pg.locator('.selezione-sezione').screenshot({ path: join(SCATTI, 'senza-js-414.png') })
    await ctx.close()
  }

  // ======================== 3. SCURO E SCATTI A 414 E 1024 ========================
  for (const scuro of [false, true]) for (const w of [414, 1024]) {
    const pg = await pagina(w, scuro)
    const nome = (scuro ? 'scuro' : 'chiaro') + '-' + w
    if (scuro) ok('tema scuro attivo (' + w + ')', await pg.evaluate(() => document.documentElement.classList.contains('tema-scuro')), true)
    // apre l'elenco del compilato per lo scatto
    await pg.click('label[for=sel-m2]'); await pg.keyboard.press('ArrowDown'); await pg.keyboard.press('ArrowDown')
    const sez = await pg.$('.selezione-sezione')
    await sez.screenshot({ path: join(SCATTI, 'sezione-' + nome + '.png') })
    const larg = await pg.evaluate(() => { const s = document.querySelector('.selezione-sezione'); const fuori = [...s.querySelectorAll('*')].filter(e => { const b = e.getBoundingClientRect(); return b.width && (b.right > document.documentElement.clientWidth + 1 || b.left < -1) && !e.closest('.sr-only') }).map(e => e.className || e.tagName).slice(0, 3); return fuori })
    ok('nessun elemento esce dalla pagina (' + nome + ')', larg, [])
    const misure = await pg.evaluate(() => { const box = document.getElementById('sel-m1').closest('.input-group').getBoundingClientRect().height; const chip = document.querySelector('#sel-m2-conta + .scelta-chip .risposta-chiusa').getBoundingClientRect().height; const x = document.querySelector('#sel-m2-conta + .scelta-chip .scelta-togli'); const xa = x.getBoundingClientRect(); const dopo = getComputedStyle(x, '::after'); return [Math.round(box), Math.round(chip), Math.round(xa.width + 2 * parseFloat(dopo.left) * -1)] })
    ok('misure: box 66, chip 48, area della × 48 (' + nome + ')', misure, [66, 48, 48])
    if (scuro) {
      const c2 = { chip: await contrasto(pg, '#sel-m2-conta + .scelta-chip .scelta-chip-testo', 'color', '#sel-m2-conta + .scelta-chip .risposta-chiusa'), conta: await contrasto(pg, '#sel-m2-conta'),
        link: await contrasto(pg, '#sel-o2-domanda ~ .otp-reinvio-invia'), attesa: await contrasto(pg, '#sel-o1-domanda'), conto: await contrasto(pg, '.otp-reinvio-conto'),
        segno: await contrasto(pg, '#sel-m2-elenco .scelta-segno', 'borderTopColor', '#sel-m2-elenco'), voce: await contrasto(pg, '#sel-m2-elenco .is-attiva .scelta-voce-testo', 'color', '#sel-m2-elenco .is-attiva') }
      ok('contrasti in scuro ≥ 4,5 (testi) e ≥ 3 (casella) ' + JSON.stringify(c2) + ' (' + w + ')', c2.chip >= 4.5 && c2.conta >= 4.5 && c2.link >= 4.5 && c2.attesa >= 4.5 && c2.conto >= 4.5 && c2.segno >= 3 && c2.voce >= 4.5)
      await axe(pg, 'scuro ' + w + ', elenco aperto')
    }
    ok('nessun errore JavaScript (' + nome + ')', pg.errori, [])
    await pg.context().close()
  }
} finally {
  await browser.close()
}
console.log(`\n${nOk} OK, ${nNo} NO · scatti in ${SCATTI}`)
process.exit(nNo ? 1 : 0)
