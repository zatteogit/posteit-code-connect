// PROVA di «Quantità e scelte brevi» (numeri): stepper numerico, cursore con campo collegato, controllo segmentato.
//   server: python3 -m http.server 8091 -d scratchpad/campi-boxati/modulo   (dalla radice del repo)
//   NODE_PATH=$(npm root -g) node consegna/nuova-ui-moduli/nuovi/numeri/prova.mjs
// Ricostruisce scratchpad/campi-boxati/modulo/__numeri.html (prova.html col frammento in testa al modulo, più __numeri.css
// e __numeri.js accanto), poi prova tastiera, ARIA, limiti, sincronizzazione, errori, invio, tema scuro, contrasti, axe
// e assenza di errori JS, a 1024 e a 414. Stampa righe OK / NO. Gli scatti vanno in modulo/__numeri-scatti/.
import { readFileSync, writeFileSync, copyFileSync, mkdirSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { createRequire } from 'node:module'
const QUI = dirname(new URL(import.meta.url).pathname), REPO = join(QUI, '..', '..', '..', '..')
const { trovaChromium } = await import(join(REPO, 'tools/gate/chromium.mjs'))
const require = createRequire(join(process.env.NODE_PATH || '', 'x')); const { chromium } = require('playwright')
const MOD = join(REPO, 'scratchpad/campi-boxati/modulo'), URL0 = process.env.URL_PROVA || 'http://localhost:8091/__numeri.html'
const AXE = process.env.AXE || '/tmp/claude-0/-home-user-posteit-code-connect/09fbc9b3-329c-5f24-ad24-5ef594508ad0/scratchpad/axe/node_modules/axe-core/axe.min.js'
const SCATTI = join(MOD, '__numeri-scatti'); mkdirSync(SCATTI, { recursive: true })

// --- la pagina di prova -------------------------------------------------------------------------------------------
{
  let s = readFileSync(join(MOD, 'prova.html'), 'utf8')
  const f = readFileSync(join(QUI, 'frammento.html'), 'utf8')
  const i = s.indexOf('<form id="form-1"'), apri = '<div class="col-sm-12">', j = s.indexOf(apri, i) + apri.length
  s = s.slice(0, j) + '\n' + f + '\n' + s.slice(j)
  const css = '<link type="text/css" rel="stylesheet" href="assets-da/core/css/tema-scuro-proposta.css">'
  const js = '<script src="assets-da/core/js/form-boxed.js" charset="utf-8"></script>'
  if (!s.includes(css) || !s.includes(js)) throw new Error('prova.html è cambiata: non trovo dove agganciare css e js')
  s = s.replace(css, css + '\n<link type="text/css" rel="stylesheet" href="__numeri.css">').replace(js, js + '\n<script src="__numeri.js"></script>')
  writeFileSync(join(MOD, '__numeri.html'), s)
  copyFileSync(join(QUI, 'stile.css'), join(MOD, '__numeri.css'))
  copyFileSync(join(QUI, 'script.js'), join(MOD, '__numeri.js'))
}

let ok = 0, no = 0
function esito(cond, testo, extra) {
  if (cond) { ok++; console.log('OK ' + testo) } else { no++; console.log('NO ' + testo + (extra !== undefined ? ' → ' + JSON.stringify(extra) : '')) }
}
const browser = await chromium.launch({ executablePath: trovaChromium() })
async function pagina(w, scuro = false) {
  const p = await browser.newPage({ viewport: { width: w, height: 900 } })
  p.errori = []
  p.on('pageerror', e => p.errori.push(e.message))
  p.on('console', m => { if (m.type() === 'error' && !/favicon|Failed to load resource/.test(m.text())) p.errori.push(m.text()) })
  await p.addInitScript(sc => { try { localStorage.setItem('modulo-prova-tema', sc ? 'scuro' : 'chiaro') } catch (e) {} }, scuro)
  await p.goto(URL0, { waitUntil: 'load' })
  await p.waitForTimeout(200)
  return p
}
const val = (p, sel) => p.$eval(sel, e => e.value)
const attr = (p, sel, a) => p.$eval(sel, (e, a) => e.getAttribute(a), a)
const stile = (p, sel, prop, pseudo) => p.$eval(sel, (e, [prop, pseudo]) => getComputedStyle(e, pseudo || null)[prop], [prop, pseudo])
const attivo = p => p.evaluate(() => document.activeElement && document.activeElement.id)
const SEZ = '.main-pills:has(#quantita-buste)'
// contrasto WCAG fra due colori rgb()
function lum(c) { const [r, g, b] = c.match(/[\d.]+/g).slice(0, 3).map(Number).map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4 }); return 0.2126 * r + 0.7152 * g + 0.0722 * b }
function contrasto(a, b) { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05) }
// fondo effettivo: il primo antenato con un fondo non trasparente
const fondo = (p, sel) => p.$eval(sel, e => { for (let x = e; x; x = x.parentElement) { const b = getComputedStyle(x).backgroundColor; if (b && !/rgba\(0, 0, 0, 0\)|transparent/.test(b)) return b } return 'rgb(255, 255, 255)' })

for (const w of [1024, 414]) {
  console.log(`\n— larghezza ${w}, tema chiaro`)
  let p = await pagina(w)
  const B = '#quantita-buste', G = '.form-group:has(#quantita-buste)'
  const MENO = G + ' [data-stepper-meno]', PIU = G + ' [data-stepper-piu]'

  /* ---------------- 1. stepper: ARIA ---------------- */
  esito(await attr(p, B, 'role') === 'spinbutton' && await attr(p, B, 'type') === 'text' && await attr(p, B, 'inputmode') === 'numeric', 'stepper: input testuale con role=spinbutton e inputmode=numeric (non type=number)')
  esito(await attr(p, B, 'aria-valuemin') === '0' && await attr(p, B, 'aria-valuemax') === '10' && await attr(p, B, 'aria-valuenow') === '0', 'stepper: aria-valuemin/max/now = 0 / 10 / 0')
  esito(await p.$eval(B, e => e.labels.length === 1 && e.labels[0].textContent.trim() === 'Quantità di buste'), 'stepper: etichetta collegata')
  esito(await attr(p, MENO, 'aria-label') === 'Diminuisci quantità' && await attr(p, PIU, 'aria-label') === 'Aumenta quantità', 'stepper: nomi dei comandi «Diminuisci quantità» / «Aumenta quantità»')
  esito(await attr(p, MENO, 'aria-controls') === 'quantita-buste' && await attr(p, MENO, 'tabindex') === '-1' && await attr(p, PIU, 'tabindex') === '-1', 'stepper: comandi con aria-controls, fuori dal Tab (come l’esempio APG)')
  esito(await attr(p, MENO, 'aria-disabled') === 'true' && await attr(p, PIU, 'aria-disabled') === 'false', 'stepper: al minimo − spento (aria-disabled), + acceso')
  esito(await attr(p, B, 'pattern') === '0|1|2|3|4|5|6|7|8|9|10', 'stepper: pattern dei valori ammessi per la validazione all’invio di form-boxed.js')
  for (const s of [MENO, PIU]) { const r = await p.$eval(s, e => e.getBoundingClientRect()); esito(r.width >= 48 && r.height >= 48, `stepper: area del comando ≥ 48 × 48 (${Math.round(r.width)} × ${Math.round(r.height)})`) }
  const box = await p.$eval(G + ' > .input-group', e => e.getBoundingClientRect().height)
  esito(Math.round(box) === 66, 'stepper: box alto 66', box)
  const ic = await p.$eval(PIU + ' .icon', e => { const r = e.getBoundingClientRect(), b = e.closest('.input-group').getBoundingClientRect(); return { top: r.top - b.top, alt: r.height } })
  esito(Math.round(ic.top) === 33 && ic.alt === 24, 'stepper: icona 24 sulla riga del valore (33 dalla cima del box)', ic)
  esito(await p.$eval(B, e => getComputedStyle(e).textAlign) === 'center', 'stepper: valore centrato')

  /* ---------------- 2. stepper: tastiera ---------------- */
  await p.focus(B)
  await p.keyboard.press('ArrowUp'); esito(await val(p, B) === '1' && await attr(p, B, 'aria-valuenow') === '1', 'tastiera: freccia su → 1')
  esito(await attr(p, MENO, 'aria-disabled') === 'false', 'tastiera: sopra il minimo − si riaccende')
  await p.keyboard.press('PageUp'); esito(await val(p, B) === '3', 'tastiera: PagSu → +2 (un quinto dell’intervallo)', await val(p, B))
  await p.keyboard.press('ArrowDown'); esito(await val(p, B) === '2', 'tastiera: freccia giù → 2')
  await p.keyboard.press('End'); esito(await val(p, B) === '10' && await attr(p, PIU, 'aria-disabled') === 'true', 'tastiera: Fine → 10, + spento')
  await p.keyboard.press('ArrowUp'); esito(await val(p, B) === '10', 'tastiera: oltre il massimo non va')
  await p.keyboard.press('PageDown'); esito(await val(p, B) === '8', 'tastiera: PagGiù → 8')
  await p.keyboard.press('Home'); esito(await val(p, B) === '0' && await attr(p, MENO, 'aria-disabled') === 'true', 'tastiera: Inizio → 0, − spento')
  await p.keyboard.press('ArrowDown'); esito(await val(p, B) === '0', 'tastiera: sotto il minimo non va')
  await p.keyboard.press('Tab'); esito(await attivo(p) === 'quantita-cartoline', 'tastiera: Tab salta − e + e va al campo dopo', await attivo(p))
  await p.focus(B)
  esito(await p.$eval(G + ' > .input-group', e => getComputedStyle(e).outlineWidth) === '3px', 'tastiera: focus ring di 3 px sul box')

  /* ---------------- 3. stepper: comandi e annuncio ---------------- */
  await p.click(PIU); await p.click(PIU)
  esito(await val(p, B) === '2' && await attr(p, B, 'aria-valuenow') === '2', 'comandi: + due volte → 2')
  esito(await p.$eval(G + ' [data-stepper-annuncio]', e => e.textContent) === '2', 'comandi: il valore si annuncia nell’output (live)')
  esito(await attivo(p) === 'quantita-buste', 'comandi: il focus resta nel campo (niente tastiera che si riapre su mobile)')
  await p.waitForTimeout(2100)
  esito(await p.$eval(G + ' [data-stepper-annuncio]', e => e.textContent) === '', 'comandi: l’output si svuota dopo 2 s (come APG)')
  await p.click(MENO); await p.click(MENO); await p.click(MENO, { force: true })
  esito(await val(p, B) === '0', 'comandi: − al minimo non scende')
  // hover: disco al 10%
  await p.hover(PIU); await p.waitForTimeout(200)
  esito(/0\.1\)/.test(await stile(p, PIU + ' .icon', 'backgroundColor')), 'hover: disco del comando al 10%', await stile(p, PIU + ' .icon', 'backgroundColor'))
  await p.hover(MENO); await p.waitForTimeout(200)
  esito(/rgba\(0, 0, 0, 0\)/.test(await stile(p, MENO + ' .icon', 'backgroundColor')), 'hover: niente disco sul comando spento')

  /* ---------------- 4. stepper: valori scritti, errori ---------------- */
  await p.fill(B, '15'); await p.keyboard.press('Tab')
  esito(await p.$eval(G, e => e.classList.contains('has-error')) && await attr(p, B, 'aria-invalid') === 'true', 'errore: 15 → stato d’errore all’uscita')
  const err = await p.$eval(G + ' > .help-block', e => ({ t: e.textContent, id: e.id }))
  esito(err.t === 'Al massimo 10 pezzi', 'errore: esito «Al massimo 10 pezzi»', err.t)
  esito((await attr(p, B, 'aria-describedby')).split(' ')[0] === err.id && (await attr(p, B, 'aria-describedby')).includes('quantita-buste-nota'), 'errore: esito e nota in aria-describedby')
  esito(await p.$eval(G + ' label img', e => e.alt === 'Errore:'), 'errore: icona nell’etichetta con alt «Errore:»')
  esito(await p.$eval(G, e => e.querySelector('.help-block').compareDocumentPosition(e.querySelector('.note')) & 4), 'errore: l’esito sta sopra la nota')
  esito(!(await p.$eval(B, e => e.hasAttribute('aria-valuenow'))) && await attr(p, B, 'aria-valuetext') === '15', 'errore: fuori intervallo niente aria-valuenow, aria-valuetext «15»')
  await p.focus(B); await p.keyboard.press('ArrowDown')
  esito(await val(p, B) === '10' && !(await p.$eval(G, e => e.classList.contains('has-error'))), 'errore: freccia giù da 15 → 10, l’errore sparisce')
  await p.fill(B, 'tre'); await p.keyboard.press('Tab')
  esito(await p.$eval(G + ' > .help-block', e => e.textContent) === 'Scrivi solo cifre, per esempio 1', 'errore: lettere → «Scrivi solo cifre, per esempio 1»')
  await p.focus(B); await p.keyboard.press('Control+A'); await p.keyboard.type('7')
  esito(!(await p.$eval(G, e => e.classList.contains('has-error'))) && await attr(p, B, 'aria-valuenow') === '7', 'errore: correggendo (7) l’errore sparisce mentre si scrive')
  // l'esempio d'errore del markup
  const C = '#quantita-cartoline', GC = '.form-group:has(#quantita-cartoline)'
  esito(await attr(p, GC + ' [data-stepper-piu]', 'aria-disabled') === 'true', 'esempio d’errore: 12 su 10, + spento')
  await p.click(GC + ' [data-stepper-meno]')
  esito(await val(p, C) === '10' && !(await p.$eval(GC, e => e.classList.contains('has-error'))) && await p.$$eval(GC + ' label img', l => l.length) === 0, 'esempio d’errore: − porta a 10 e toglie errore e icona')
  // disabilitato
  const D = '#copie-ricevuta', GD = '.form-group:has(#copie-ricevuta)'
  esito(await p.$eval(D, e => e.disabled) && await p.$eval(GD + ' [data-stepper-piu]', e => e.disabled), 'disabilitato: campo e comandi disabilitati')
  await p.click(GD + ' [data-stepper-piu]', { force: true }); esito(await val(p, D) === '1', 'disabilitato: + non cambia il valore')
  // valido
  esito(await p.$eval('.form-group:has(#pacchi-ritiro) .help-block-success', e => e.textContent.trim().length > 0) && await attr(p, '#pacchi-ritiro', 'aria-describedby') === 'pacchi-ritiro-esito pacchi-ritiro-nota', 'valido: conferma verde e nota, entrambe descrizioni')

  /* ---------------- 5. invio: il riepilogo di form-boxed.js sa dell'intervallo ---------------- */
  await p.fill(B, '15'); await p.keyboard.press('Tab')
  await p.click('button[type=submit][form="form-1"]')
  await p.waitForTimeout(200)
  const voce = await p.$eval('#riepilogo-errori', e => { const a = e.querySelector('a[href="#quantita-buste"]'); return a ? a.textContent : null })
  esito(voce === 'Al massimo 10 pezzi', 'invio: il riepilogo degli errori ha la voce dello stepper', voce)
  await p.focus(B); await p.keyboard.press('Tab')
  esito(await p.$eval(G + ' > .help-block', e => e.textContent) === 'Al massimo 10 pezzi', 'invio: dopo il ricontrollo di form-boxed.js all’uscita il messaggio resta quello giusto')
  await p.focus(B); await p.keyboard.press('Home'); await p.keyboard.press('Tab'); await p.waitForTimeout(250)
  esito(await p.$eval('#riepilogo-errori', e => !e.querySelector('a[href="#quantita-buste"]')), 'invio: corretto il valore, la voce esce dal riepilogo')
  await p.close()

  /* ---------------- 6. cursore con campo collegato ---------------- */
  p = await pagina(w)
  const R = '#rata-cursore', I = '#rata-importo', GI = '.form-group:has(#rata-importo)'
  esito(await p.$eval(R, e => e.type === 'range') && await attr(p, R, 'aria-labelledby') === 'rata-legenda', 'cursore: input range nativo (ruolo slider) col nome della legenda')
  esito(await attr(p, R, 'aria-valuetext') === '150 euro', 'cursore: aria-valuetext «150 euro»')
  esito(await p.$eval(R, e => e.getBoundingClientRect().height) >= 48, 'cursore: area di tocco alta 48')
  esito(await p.$eval(R, e => e.style.getPropertyValue('--pieno')) === `${(100 / 450) * 100}%`, 'cursore: parte piena della pista al 22,2%')
  await p.focus(R)
  await p.keyboard.press('ArrowRight'); esito(await val(p, R) === '160' && await val(p, I) === '160', 'cursore: freccia destra → 160, il campo segue')
  await p.keyboard.press('ArrowUp'); esito(await val(p, I) === '170' && await attr(p, R, 'aria-valuetext') === '170 euro', 'cursore: freccia su → 170, aria-valuetext aggiornato')
  await p.keyboard.press('PageUp'); esito(await val(p, I) === '220', 'cursore: PagSu → +50', await val(p, I))
  await p.keyboard.press('PageDown'); esito(await val(p, I) === '170', 'cursore: PagGiù → −50')
  await p.keyboard.press('End'); esito(await val(p, I) === '500', 'cursore: Fine → 500')
  await p.keyboard.press('Home'); esito(await val(p, I) === '50', 'cursore: Inizio → 50')
  const pista = await p.$eval(R, e => { const r = e.getBoundingClientRect(); return { x: r.left, w: r.width, y: r.top + r.height / 2 } })
  await p.mouse.click(pista.x + pista.w - 12, pista.y)
  esito(await val(p, I) === '500', 'cursore: clic in fondo alla pista → 500 nel campo')
  await p.fill(I, '230')
  esito(await val(p, R) === '230' && await attr(p, R, 'aria-valuetext') === '230 euro', 'campo → cursore: 230 sposta il cursore')
  await p.fill(I, '235'); await p.keyboard.press('Tab')
  esito(await p.$eval(GI + ' > .help-block', e => e.textContent) === 'Scegli un valore a passi di 10 €' && await val(p, R) === '230', 'campo: 235 → errore sul passo, il cursore resta a 230')
  await p.fill(I, '600'); await p.keyboard.press('Tab')
  esito(await p.$eval(GI + ' > .help-block', e => e.textContent) === 'Al massimo 500 €', 'campo: 600 → «Al massimo 500 €»')
  await p.fill(I, '250')
  esito(!(await p.$eval(GI, e => e.classList.contains('has-error'))) && await val(p, R) === '250', 'campo: 250 → errore via, cursore a 250')
  // focus ring sul pomello (pseudo-elemento): lo si legge dal foglio, non dal calcolato
  esito(await p.evaluate(() => [...document.styleSheets].some(s => { try { return [...s.cssRules].some(r => r.selectorText && r.selectorText.includes('cursore-range:focus-visible:not(.focus-mouse)::-webkit-slider-thumb') && /5px/.test(r.style.boxShadow)) } catch (e) { return false } })), 'cursore: focus ring di 3 px con distacco sul pomello')
  if (w === 414) {
    const lay = await p.evaluate(() => { const a = document.querySelector('.cursore-pista').getBoundingClientRect(), b = document.querySelector('.cursore-campo').getBoundingClientRect(); return { sotto: b.top >= a.bottom, alt: Math.round(b.height) } })
    esito(lay.sotto && lay.alt === 66, 'cursore a xs: campo sotto la pista, alto quanto il box', lay)
  } else {
    const lay = await p.evaluate(() => { const a = document.querySelector('.cursore-range').getBoundingClientRect(), b = document.querySelector('.cursore-campo .input-group').getBoundingClientRect(); return { accanto: b.left > a.right, centri: Math.round((a.top + a.height / 2) - (b.top + b.height / 2)) } })
    esito(lay.accanto && Math.abs(lay.centri) <= 1, 'cursore da sm: campo a destra, pista allineata al centro del box', lay)
  }

  /* ---------------- 7. segmentato ---------------- */
  const S1 = '#cliente-privato', S2 = '#cliente-azienda'
  esito(await p.$$eval('[data-segmentato] input[type=radio]', l => l.length === 2 && l.every(x => x.name === 'tipo-cliente')) && await p.$$eval('[data-segmentato] [role=tab], [data-segmentato] [role=tablist]', l => l.length) === 0, 'segmentato: gruppo di radio nativi (nessun ruolo tab)')
  esito(await p.$eval('[data-segmentato]', e => e.tagName === 'FIELDSET' && e.querySelector('legend').textContent.trim() === 'Intestatario della spedizione'), 'segmentato: fieldset con legenda')
  const seg = await p.$$eval('[data-segmentato] .lever', l => l.map(e => { const r = e.getBoundingClientRect(), s = getComputedStyle(e); return { h: Math.round(r.height), w: Math.round(r.width), x: r.left, rl: s.borderTopLeftRadius, rr: s.borderTopRightRadius } }))
  esito(seg.every(s => s.h === 48), 'segmentato: alto 48', seg.map(s => s.h))
  esito(Math.abs(seg[0].w - seg[1].w) <= 1 && Math.round(seg[1].x - (seg[0].x + seg[0].w)) === -1, 'segmentato: segmenti larghi uguali, un filo solo fra i due')
  esito(seg[0].rl === '8px' && seg[0].rr === '0px' && seg[1].rr === '8px' && seg[1].rl === '0px', 'segmentato: raggio 8 solo agli estremi')
  esito(await stile(p, S1 + ' + .lever', 'backgroundColor') === 'rgb(0, 71, 187)' && await stile(p, S1 + ' + .lever', 'color') === 'rgb(255, 255, 255)', 'segmentato: scelto pieno #0047BB, testo bianco')
  esito(await p.$eval('#campo-cf', e => !e.hidden) && await p.$eval('#campo-piva', e => e.hidden) && await p.$eval('#intestatario-piva', e => e.disabled), 'segmentato: «Privato» mostra il codice fiscale; la partita IVA è nascosta e disabilitata')
  await p.focus(S1)
  esito(await stile(p, S1 + ' + .lever', 'outlineWidth') === '3px', 'segmentato: focus ring da tastiera sul segmento')
  await p.keyboard.press('ArrowRight')
  esito(await p.$eval(S2, e => e.checked) && await attivo(p) === 'cliente-azienda', 'segmentato: freccia destra sceglie «Azienda» (radio: il focus segue la scelta)')
  esito(await p.$eval('#campo-cf', e => e.hidden) && await p.$eval('#intestatario-cf', e => e.disabled) && await p.$eval('#campo-piva', e => !e.hidden) && await p.$eval('#intestatario-piva', e => !e.disabled), 'segmentato: «Azienda» mostra la partita IVA e toglie il codice fiscale')
  await p.keyboard.press('Tab'); esito(await attivo(p) === 'intestatario-piva', 'segmentato: Tab esce dal gruppo e arriva alla partita IVA', await attivo(p))
  await p.click(S1 + ' + .lever'); esito(await p.$eval(S1, e => e.checked) && await p.$eval('#campo-cf', e => !e.hidden), 'segmentato: clic su «Privato» torna al codice fiscale')
  await p.hover(S2 + ' + .lever'); await p.waitForTimeout(250)
  esito(await stile(p, S2 + ' + .lever', 'backgroundColor') === 'rgb(242, 248, 255)', 'segmentato: hover sul non scelto #F2F8FF')

  /* ---------------- 8. contrasti (chiaro) ---------------- */
  const cB = await fondo(p, G + ' > .input-group')
  esito(contrasto(await stile(p, PIU, 'color'), cB) >= 3, `contrasto: comando + sul box ${contrasto(await stile(p, PIU, 'color'), cB).toFixed(2)}:1 ≥ 3`)
  const cL = await fondo(p, '.cursore-limiti')
  esito(contrasto(await stile(p, '.cursore-limiti', 'color'), cL) >= 4.5, `contrasto: minimo/massimo ${contrasto(await stile(p, '.cursore-limiti', 'color'), cL).toFixed(2)}:1 ≥ 4,5`)
  esito(contrasto('rgb(144, 145, 148)', cL) >= 3, `contrasto: pista vuota #909194 ${contrasto('rgb(144, 145, 148)', cL).toFixed(2)}:1 ≥ 3`)
  esito(contrasto(await stile(p, S2 + ' + .lever', 'color'), await fondo(p, '.main-pills-wrap')) >= 4.5, 'contrasto: testo del segmento non scelto ≥ 4,5')

  /* ---------------- 9. axe e scatti ---------------- */
  await p.addScriptTag({ content: readFileSync(AXE, 'utf8') })
  let ax = await p.evaluate(async sel => { const r = await axe.run({ include: [sel] }); return r.violations.map(v => v.id + ' ×' + v.nodes.length) }, SEZ)
  esito(ax.length === 0, 'axe (chiaro): nessuna violazione nella sezione', ax)
  await p.mouse.move(0, 0)
  await p.locator(SEZ).screenshot({ path: join(SCATTI, `sezione-${w}-chiaro.png`) })
  esito(p.errori.length === 0, 'nessun errore JS (chiaro)', p.errori)
  await p.close()

  /* ---------------- 10. tema scuro ---------------- */
  console.log(`— larghezza ${w}, tema scuro`)
  p = await pagina(w, true)
  esito(await p.evaluate(() => document.documentElement.classList.contains('tema-scuro')), 'scuro: tema attivo')
  const giallo = 'rgb(238, 220, 0)'
  esito(await stile(p, PIU, 'color') === giallo && await stile(p, PIU + ' svg', 'fill') === giallo, 'scuro: comandi gialli (interazione dell’app)', await stile(p, PIU + ' svg', 'fill'))
  esito(await stile(p, MENO + ' svg', 'fill') !== giallo, 'scuro: comando spento non giallo')
  const cBs = await fondo(p, G + ' > .input-group')
  esito(contrasto(giallo, cBs) >= 3, `scuro: contrasto del comando sul box ${contrasto(giallo, cBs).toFixed(2)}:1`)
  esito((await stile(p, R, 'background', '::-webkit-slider-runnable-track')).includes('238, 220, 0') || await p.evaluate(() => [...document.styleSheets].some(s => { try { return [...s.cssRules].some(r => r.cssRules && [...r.cssRules].some(q => q.selectorText && q.selectorText.includes('slider-runnable-track') && /238, 220, 0|#eedc00/i.test(q.cssText))) } catch (e) { return false } })), 'scuro: pista piena gialla')
  esito(contrasto(await stile(p, '.cursore-limiti', 'color'), await fondo(p, '.cursore-limiti')) >= 4.5, `scuro: minimo/massimo ${contrasto(await stile(p, '.cursore-limiti', 'color'), await fondo(p, '.cursore-limiti')).toFixed(2)}:1 ≥ 4,5`)
  esito(await stile(p, S1 + ' + .lever', 'backgroundColor') === giallo && await stile(p, S1 + ' + .lever', 'color') === 'rgb(26, 28, 30)', 'scuro: segmento scelto giallo col testo #1A1C1E')
  esito(contrasto(await stile(p, S2 + ' + .lever', 'color'), await fondo(p, S2 + ' + .lever')) >= 4.5, 'scuro: segmento non scelto ≥ 4,5')
  await p.focus(B)
  esito(await p.$eval(G + ' > .input-group', e => getComputedStyle(e).outlineColor) === giallo, 'scuro: focus ring giallo sul box')
  await p.addScriptTag({ content: readFileSync(AXE, 'utf8') })
  ax = await p.evaluate(async sel => { const r = await axe.run({ include: [sel] }); return r.violations.map(v => v.id + ' ×' + v.nodes.length) }, SEZ)
  esito(ax.length === 0, 'axe (scuro): nessuna violazione nella sezione', ax)
  await p.evaluate(() => document.activeElement.blur())
  await p.locator(SEZ).screenshot({ path: join(SCATTI, `sezione-${w}-scuro.png`) })
  esito(p.errori.length === 0, 'nessun errore JS (scuro)', p.errori)
  await p.close()
}

/* ---------------- 11. idempotenza e senza form-boxed.js ---------------- */
{
  const p = await pagina(1024)
  await p.addScriptTag({ url: '__numeri.js' })
  await p.click('.form-group:has(#quantita-buste) [data-stepper-piu]')
  esito(await val(p, '#quantita-buste') === '1', 'idempotente: caricato due volte, + aggiunge 1 e non 2')
  esito(p.errori.length === 0, 'idempotente: nessun errore JS', p.errori)
  await p.close()
}

await browser.close()
console.log(`\n${ok} OK, ${no} NO`)
process.exitCode = no ? 1 : 0
