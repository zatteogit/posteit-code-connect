// AUDIT del modulo come lo usa una persona: mouse vero (coordinate), tocco su mobile, Tab su tutto.
//   (cd scratchpad/campi-boxati/modulo && python3 -m http.server 8091)   NODE_PATH=$(npm root -g) node scratchpad/campi-boxati/audit-modulo.mjs
import { createRequire } from 'node:module'; import { join, dirname } from 'node:path'; import { writeFileSync, mkdirSync } from 'node:fs'
import { trovaChromium } from '../../tools/gate/chromium.mjs'
const require = createRequire(join(process.env.NODE_PATH, 'x')); const { chromium } = require('playwright')
const OUT = join(dirname(new URL(import.meta.url).pathname), 'audit'); mkdirSync(OUT, { recursive: true })
const b = await chromium.launch({ executablePath: trovaChromium() })
const rep = {}
const PAGINA = 'http://localhost:8091/prova.html'
const anello = `(() => { const a = document.activeElement; if (!a || a === document.body) return 'nessun fuoco';
  const vis = e => { if (!e) return null; const s = getComputedStyle(e); return s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) > 0 && !/rgba\\(\\d+, \\d+, \\d+, 0\\)|transparent/.test(s.outlineColor) ? s.outlineWidth + ' ' + s.outlineColor : null };
  const lever = a.nextElementSibling && a.nextElementSibling.classList.contains('lever') ? a.nextElementSibling : null;
  const lab = a.id && document.querySelector('label[for="' + a.id + '"]');
  const c = [['campo', a], ['box', a.closest('.input-group')], ['lever', lever], ['label', lab], ['box-rack', a.closest('.box-rack') && a.closest('.box-rack').querySelector('.box-wrap')]];
  let r = c.map(([n, e]) => { const v = vis(e); return v ? n + ':' + v : null }).filter(Boolean);
  const box = a.closest('.box-rack'); if (box) { const s = getComputedStyle(box.querySelector('.box-wrap'), '::before'); if (s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) > 0) r.push('box-rack::before:' + s.outlineWidth) }
  const rr = a.getBoundingClientRect(); const fuori = rr.right < 0 || rr.left > innerWidth || rr.width === 0;
  return (a.id || a.tagName + '.' + a.className).slice(0, 40) + ' → ' + (r.join(' | ') || 'NESSUN ANELLO [' + getComputedStyle(a).outline + ' fv=' + a.matches(':focus-visible') + ']') + (fuori ? ' [FUORI SCHERMO]' : '') + (a.classList.contains('focus-mouse') ? ' (focus-mouse)' : '') })()`
async function scatto(pg, nome, sel, pad = 24, alto) {
  const box = await pg.evaluate(([s, p, h]) => { const e = document.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); return { x: Math.max(0, r.left - p), y: Math.max(0, r.top + scrollY - p), width: Math.min(innerWidth, r.width + 2 * p), height: h || r.height + 2 * p } }, [sel, pad, alto])
  if (box) await pg.screenshot({ path: join(OUT, nome + '.png'), fullPage: true, clip: box })
}
async function clicca(pg, sel, mobile) {
  await pg.locator(sel).first().scrollIntoViewIfNeeded()
  const r = await pg.locator(sel).first().boundingBox()
  if (mobile) await pg.touchscreen.tap(r.x + r.width / 2, r.y + r.height / 2); else await pg.mouse.click(r.x + r.width / 2, r.y + r.height / 2)
  await pg.waitForTimeout(250)
}
for (const [nome, opz] of [['desktop', { viewport: { width: 1280, height: 900 }, locale: 'it-IT' }], ['mobile', { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2, locale: 'it-IT' }]]) {
  const ctx = await b.newContext(opz); const pg = await ctx.newPage(); const mobile = nome === 'mobile'
  const err = []; pg.on('pageerror', e => err.push(e.message))
  await pg.goto(PAGINA, { waitUntil: 'networkidle' })
  const R = rep[nome] = { errori: err, clic: {}, tab: [], file: {}, calendario: {}, otp: [], altro: {} }
  // 1. clic su ogni campo
  for (const id of ['nome', 'cognome', 'codice-fiscale', 'nascita-giorno', 'comune', 'email', 'cell-numero', 'telefono-fisso', 'ricarica', 'bollettino', 'importo-euro', 'iban', 'codice-sconto', 'data-ritiro', 'appuntamento', 'note-ritiro', 'password', 'otp-1']) {
    await clicca(pg, '#' + id, mobile)
    if (id === 'data-ritiro') { R.altro['data nativa: selettore'] = await pg.evaluate(() => document.getElementById('data-ritiro').matches(':open') ? 'aperto' : 'chiuso'); await pg.keyboard.press('Escape'); await pg.waitForTimeout(200) }
    R.clic[id] = await pg.evaluate(anello) + ' vw' + await pg.evaluate(() => innerWidth)
    await scatto(pg, `${nome}-clic-${id}`, `#${id}`, 40)
  }
  // 2. data nativa: l'icona del selettore c'è?
  R.altro['data nativa: icona'] = await pg.evaluate(() => { const e = document.getElementById('data-ritiro'); return getComputedStyle(e, '::-webkit-calendar-picker-indicator').display + ' w' + e.getBoundingClientRect().width })
  // 3. calendario
  await clicca(pg, '[data-apri-calendario]', mobile)
  R.calendario.apertura = await pg.evaluate(() => { const d = document.querySelector('.calendario'); if (!d || d.hidden) return 'NON APERTO'; const r = d.getBoundingClientRect(); return 'aperto ' + Math.round(r.left) + ',' + Math.round(r.top) + ' ' + Math.round(r.width) + '×' + Math.round(r.height) + ' viewport ' + innerWidth + ' fuoco ' + document.activeElement.dataset.data })
  R.calendario.anello = await pg.evaluate(anello)
  await scatto(pg, `${nome}-calendario`, '.form-group-calendario', 16, 520)
  const giorno = await pg.evaluate(() => { const b = [...document.querySelectorAll('.calendario-giorno:not(.is-chiusa)')][5]; return b && b.dataset.data })
  if (giorno) { await clicca(pg, `[data-data="${giorno}"]`, mobile); R.calendario.scelta = await pg.evaluate(() => document.getElementById('appuntamento').value + ' aperto=' + !document.querySelector('.calendario').hidden + ' ' + document.activeElement.className) }
  // 4. caricamento: clic in più punti
  for (const [p, fx] of [['etichetta', 0.15], ['centro', 0.5], ['icona', 0.95]]) {
    // una pagina nuova per punto: Chrome ignora un secondo selettore di file finché il primo è aperto
    const c2 = await b.newContext(opz); const p2 = await c2.newPage(); await p2.goto(PAGINA, { waitUntil: 'networkidle' }); await p2.waitForTimeout(300)
    await p2.locator('.input-upload .input-group').scrollIntoViewIfNeeded(); const r = await p2.locator('.input-upload .input-group').boundingBox()
    const att = p2.waitForEvent('filechooser', { timeout: 4000 }).then(() => 'si apre').catch(() => 'NON si apre')
    if (mobile) await p2.touchscreen.tap(r.x + r.width * fx, r.y + r.height / 2); else await p2.mouse.click(r.x + r.width * fx, r.y + r.height / 2)
    R.file[p] = await att; await c2.close()
  }
  // 5. OTP: si scrive
  await clicca(pg, '#otp-1', mobile)
  for (const c of '123456') { await pg.keyboard.type(c); R.otp.push(await pg.evaluate(anello)) }
  await scatto(pg, `${nome}-otp`, '[data-otp]', 30)
  // 6. scelte col mouse
  await clicca(pg, 'label[for="consegna-casa"]', mobile); R.altro['scelta in box'] = await pg.evaluate(() => document.getElementById('consegna-casa').checked + ' ' + document.activeElement.id)
  await scatto(pg, `${nome}-scelte`, 'fieldset.form-choices:has(#consegna-casa)', 16)
  await clicca(pg, 'label[for="fascia-2"]', mobile); R.altro['chip'] = await pg.evaluate(() => document.getElementById('fascia-2').checked)
  await clicca(pg, 'label[for="notifiche-email"]', mobile); R.altro['interruttore'] = await pg.evaluate(() => document.getElementById('notifiche-email').checked)
  await clicca(pg, 'label[for="consenso-offerte"]', mobile); R.altro['checkbox'] = await pg.evaluate(() => document.getElementById('consenso-offerte').checked)
  await clicca(pg, '#cell-prefisso', mobile); R.altro['tendina prefisso'] = await pg.evaluate(anello)
  await pg.keyboard.press('Escape')
  // 7. Tab su tutto
  await pg.goto(PAGINA, { waitUntil: 'networkidle' })
  await pg.focus('#nome')
  for (let i = 0; i < 60; i++) { await pg.waitForTimeout(60); const s = await pg.evaluate(anello); R.tab.push(s); if (/btn-primary|Conferma/.test(s)) break; await pg.keyboard.press('Tab') }
  await pg.screenshot({ path: join(OUT, `${nome}-pagina.png`), fullPage: true })
  await ctx.close()
}
await b.close()
writeFileSync(join(OUT, 'audit.json'), JSON.stringify(rep, null, 1)); console.log(JSON.stringify(rep, null, 1))
