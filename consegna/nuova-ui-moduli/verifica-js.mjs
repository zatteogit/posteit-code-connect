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
const tmp = ['__focus-ring-proposta.css', '__hover-proposta.css', '__form-boxed.css', '__form-boxed.js', '__genericform-boxed.html', '__form-boxed.shtml', '__form-boxed.html']
writeFileSync(join(KIT, '__form-boxed.css'), readFileSync(join(QUI, 'assets-da/core/css/form-boxed.css')))
for (const p of ['focus-ring-proposta', 'hover-proposta']) writeFileSync(join(KIT, '__' + p + '.css'), readFileSync(join(QUI, 'assets-da/core/css/' + p + '.css')))
writeFileSync(join(KIT, '__form-boxed.js'), readFileSync(join(QUI, 'assets-da/core/js/form-boxed.js')))
writeFileSync(join(KIT, '__genericform-boxed.html'), readFileSync(join(QUI, 'includes-da/object/pills-light-genericform-boxed.html')))
writeFileSync(join(KIT, '__form-boxed.shtml'), readFileSync(join(QUI, 'pages/posteit-area/form-generic/form-boxed.shtml'), 'utf8')
  .replace('/assets-da/core/css/form-boxed.css', '/__form-boxed.css').replace('/assets-da/core/css/focus-ring-proposta.css', '/__focus-ring-proposta.css').replace('/assets-da/core/css/hover-proposta.css', '/__hover-proposta.css').replace('/assets-da/core/js/form-boxed.js', '/__form-boxed.js')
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
    pg.on('pageerror', e => errori.push(w + ' ' + e.message))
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
      ok('OTP: incollare 6 cifre riempie tutto', await pg.evaluate(() => [...document.querySelectorAll('[data-otp] input')].map(i => i.value).join('')), '123456')
      // 7. codice sconto
      await pg.click('[data-codice-sconto]'); await pg.waitForTimeout(900)
      ok('sconto valido: «Rimuovi», stato valido, sola lettura, conferma verde + nota grigia', await pg.evaluate(() => [document.querySelector('[data-codice-sconto]').textContent, document.getElementById('codice-sconto').closest('.form-group').classList.contains('has-success'), document.getElementById('codice-sconto').readOnly, [document.querySelector('.form-group:has(#codice-sconto) .help-block-success')?.textContent, getComputedStyle(document.querySelector('.form-group:has(#codice-sconto) .help-block-success')).color, document.getElementById('codice-sconto-nota').textContent, getComputedStyle(document.getElementById('codice-sconto-nota')).color].join(' | ')]))
      await pg.click('[data-codice-sconto]'); await pg.fill('#codice-sconto', 'SBAGLIATO'); await pg.click('[data-codice-sconto]'); await pg.waitForTimeout(900)
      ok('sconto sbagliato: errore', await pg.evaluate(() => [document.getElementById('codice-sconto').closest('.form-group').classList.contains('has-error'), (document.querySelector('#codice-sconto ~ .help-block') || document.getElementById('codice-sconto').closest('.form-group').querySelector('.help-block') || {}).textContent]))
      // 8. contatore
      await pg.fill('#note-ritiro', 'x'.repeat(210)); await pg.waitForTimeout(1200)
      ok('contatore oltre il limite', await pg.evaluate(() => [document.getElementById('note-ritiro-nota').textContent, document.getElementById('note-ritiro').closest('.form-group').classList.contains('has-error'), document.querySelector('#note-ritiro-nota + .sr-only').textContent]))
      // 9. messaggio con la ×
      await pg.click('.box-messages-dismiss'); ok('×: messaggio tolto, fuoco sul titolo della sezione', await pg.evaluate(() => [!document.querySelector('.box-messages-dismiss'), document.activeElement.tagName, document.activeElement.textContent.trim()]))
      // 10. focus ring: clic su un giorno del calendario no, tastiera sì
      await axe(pg, 'fine')
    }
    await pg.close()
  }
} finally { await browser.close(); for (const f of tmp) rmSync(join(KIT, f), { force: true }) }
esito['errori JavaScript'] = { v: errori, ok: errori.length === 0 }
writeFileSync(join(QUI, 'verifica-js.json'), JSON.stringify(esito, null, 1))
for (const [k, v] of Object.entries(esito)) console.log((v.ok ? 'OK ' : 'NO ') + k + ': ' + JSON.stringify(v.v))
