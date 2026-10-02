// CENSIMENTO HOVER dei pezzi interattivi del modulo boxed: stile a riposo e in hover, più lo scatto affiancato.
//   NODE_PATH=$(npm root -g) node scratchpad/campi-boxati/hover-censimento.mjs
import { readFileSync, writeFileSync, rmSync, mkdirSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { execFileSync } from 'node:child_process'
import { createRequire } from 'node:module'
import { trovaChromium } from '../../tools/gate/chromium.mjs'
const require = createRequire(join(process.env.NODE_PATH || '', 'x')); const { chromium } = require('playwright')
const QUI = dirname(new URL(import.meta.url).pathname), REPO = join(QUI, '..', '..'), KIT = join(REPO, 'kit_posteit_current'), PKG = join(REPO, 'consegna/nuova-ui-moduli')
const OUT = join(QUI, 'audit', 'hover'); mkdirSync(OUT, { recursive: true })
const tmp = ['__focus-ring-proposta.css', '__hover-proposta.css', '__fondi-proposta.css', '__tema-scuro-proposta.css', '__form-boxed.css', '__form-boxed.js', '__genericform-boxed.html', '__hv.shtml', '__hv.html']
writeFileSync(join(KIT, '__form-boxed.css'), readFileSync(join(PKG, 'assets-da/core/css/form-boxed.css')))
for (const p of ['focus-ring-proposta', 'hover-proposta', 'fondi-proposta', 'tema-scuro-proposta']) writeFileSync(join(KIT, '__' + p + '.css'), readFileSync(join(PKG, 'assets-da/core/css/' + p + '.css')))
writeFileSync(join(KIT, '__form-boxed.js'), readFileSync(join(PKG, 'assets-da/core/js/form-boxed.js')))
writeFileSync(join(KIT, '__genericform-boxed.html'), readFileSync(join(PKG, 'includes-da/object/pills-light-genericform-boxed.html')))
writeFileSync(join(KIT, '__hv.shtml'), readFileSync(join(PKG, 'pages/posteit-area/form-generic/form-boxed.shtml'), 'utf8')
  .replace('/assets-da/core/css/form-boxed.css', '/__form-boxed.css').replace('/assets-da/core/css/focus-ring-proposta.css', '/__focus-ring-proposta.css').replace('/assets-da/core/css/hover-proposta.css', '/__hover-proposta.css').replace('/assets-da/core/css/fondi-proposta.css', '/__fondi-proposta.css').replace('/assets-da/core/css/tema-scuro-proposta.css', '/__tema-scuro-proposta.css').replace('/assets-da/core/js/form-boxed.js', '/__form-boxed.js')
  .replace('/includes-da/object/pills-light-genericform-boxed.html', '/__genericform-boxed.html'))
// [nome, selettore del bersaglio, preparazione opzionale]
const PEZZI = [
  ['× messaggio grande', '.box-messages-large .box-messages-dismiss'],
  ['× messaggio medio', '.box-messages-medium .box-messages-dismiss'],
  ['link riepilogo errori', '#riepilogo-errori li > a'],
  ['link d’aiuto', '.form-group-boxed > .aiuto-campo'],
  ['«i» dentro (prova A)', '#prova-i-a ~ .input-group-addon .aiuto-icona, .input-group-addon > .aiuto-icona'],
  ['«i» fuori (prova B)', '.aiuto-fuori > .aiuto-icona'],
  ['occhio password', '[data-mostra-password="password"]'],
  ['Applica', '[data-codice-sconto]'],
  ['× cancella ricerca', '[data-cancella]:not([hidden])', async pg => { await pg.fill('#comune', 'Rieti'); await pg.dispatchEvent('#comune', 'input') }],
  ['Elenco (campo misto)', '.btn-addon-elenco'],
  ['tendina custom', '#pagamento'],
  ['voce della lista', '.autocomplete-elenco:not([hidden]) [role=option]:nth-child(2)', async pg => { await pg.click('#paese-nascita'); await pg.click('.btn-addon-elenco') }],
  ['campo di testo vuoto', '#cognome'],
  ['tendina di sistema', '#provincia'],
  ['data', '#data-ritiro'],
  ['caricamento file', '.input-upload > .input-group'],
  ['cestino del file', '[data-togli-file="documento"]', async pg => { await pg.setInputFiles('#documento', { name: 'a.pdf', mimeType: 'application/pdf', buffer: Buffer.from('x') }) }],
  ['OTP', '#otp-2'],
  ['interruttore spento', 'label[for=notifiche-email]'],
  ['interruttore acceso', 'label[for=notifiche-app]'],
  ['checkbox', '.form-check:not(.form-boxed) label[for]'],
  ['radio', 'fieldset:not([data-chiudi-risposta]) .form-check:not(.form-boxed) input[type=radio] + label'],
  ['scelta in box (radio) non scelta', '.box-rack:has(.form-boxed input[type=radio]:not(:checked))'],
  ['scelta in box (checkbox) non scelta', '.box-rack:has(.form-boxed input[type=checkbox]:not(:checked))'],
  ['chip non scelto', '.container-switch .switch:has(input:not(:checked)) .lever'],
  ['chip risposta (×)', '.risposta-annulla', async pg => { const r = pg.locator('fieldset[data-chiudi-risposta] input[type=radio]').first(); await r.check({ force: true }) }],
  ['bottone primario', '.btn-primary'],
  ['bottone secondario', '.btn-secondary'],
  ['link nel testo', '.form-ui-boxed p a, .form-ui-boxed .form-check label a'],
  ['giorno del calendario', '.calendario-giorno:not([aria-disabled=true]):not([aria-selected=true])', async pg => { await pg.click('#appuntamento') }],
  ['Rimuovi (codice congelato)', '.sconto-rimuovi', async pg => { await pg.click('[data-codice-sconto]'); await pg.waitForTimeout(900) }],
]
const PROPS = ['color', 'backgroundColor', 'borderTopColor', 'borderTopWidth', 'textDecorationLine', 'boxShadow', 'outlineStyle', 'opacity', 'cursor']
const b = await chromium.launch({ executablePath: trovaChromium() })
const righe = []
try {
  execFileSync('python3', [join(REPO, 'tools/ssi_inline.py'), '/__hv.shtml', '__hv.html'], { cwd: REPO, stdio: 'ignore' })
  const pg = await b.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 })
  await pg.emulateMedia({ reducedMotion: 'reduce' })
  await pg.goto('http://localhost:8077/__hv.html', { waitUntil: 'networkidle' })
  for (const [nome, sel, prep] of PEZZI) {
    try {
      if (prep) await prep(pg)
      const el = pg.locator(sel).first(); if (!(await el.count())) { righe.push([nome, 'NON TROVATO']); continue }
      await el.scrollIntoViewIfNeeded(); await pg.mouse.move(0, 0); await pg.waitForTimeout(350)
      const leggi = () => el.evaluate((e, P) => { const s = getComputedStyle(e); const o = {}; for (const p of P) o[p] = s[p]; const svg = e.querySelector('svg'); if (svg) o.svgFill = getComputedStyle(svg).fill; const bb = e.getBoundingClientRect(); o.box = [Math.round(bb.width), Math.round(bb.height)]; return o }, PROPS)
      const a = await leggi(); const box = await el.boundingBox()
      const clip = { x: Math.max(0, box.x - 16), y: Math.max(0, box.y - 16), width: box.width + 32, height: box.height + 32 }
      await pg.screenshot({ path: join(OUT, nome.replace(/[^\w]+/g, '_') + '-a.png'), clip })
      await el.hover(); await pg.waitForTimeout(350)
      const h = await leggi(); await pg.screenshot({ path: join(OUT, nome.replace(/[^\w]+/g, '_') + '-h.png'), clip })
      const diff = Object.keys(h).filter(k => JSON.stringify(a[k]) !== JSON.stringify(h[k])).map(k => k + ': ' + a[k] + ' → ' + h[k])
      righe.push([nome, diff.length ? diff.join(' · ') : 'NESSUN CAMBIO', 'cursor ' + h.cursor, 'box ' + h.box.join('×')])
    } catch (e) { righe.push([nome, 'ERRORE ' + e.message.slice(0, 80)]) }
  }
} finally { await b.close(); for (const f of tmp) rmSync(join(KIT, f), { force: true }) }
writeFileSync(join(OUT, 'censimento.json'), JSON.stringify(righe, null, 1))
for (const r of righe) console.log(r.join(' | '))
