import { createRequire } from 'node:module'; import { join } from 'node:path'; import { writeFileSync } from 'node:fs'
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs'
const require = createRequire(join(process.env.NODE_PATH, 'x')); const { chromium } = require('playwright')
const S = process.env.S
const b = await chromium.launch({ executablePath: trovaChromium() })
const pg = await (await b.newContext({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 2 })).newPage()
await pg.goto('http://localhost:8091/prova.html', { waitUntil: 'networkidle' })
if (process.env.PROPOSTE) { await pg.click('.fascia-anello'); await pg.waitForTimeout(200) }
await pg.fill('#comune', 'Rieti'); await pg.locator('#comune').blur(); await pg.waitForTimeout(300)
// [nome, selettore da puntare, area da fotografare, preparazione]
const casi = [
  ['link nel riepilogo errori', '#riepilogo-errori a', '#riepilogo-errori'],
  ['link «Assistenza» (header)', 'header a:has(.icon), header .btn', 'header .navbar, header'],
  ['link del footer', 'footer a[href]:not(:has(svg)):not(:has(img))', 'footer a[href]:not(:has(svg)):not(:has(img))'],
  ['bottone primario', '.btn-primary', '.btn-primary'],
  ['bottone secondario', '.btn-secondary', '.btn-secondary'],
  ['azione «Applica»', '.btn-addon-text', '.form-group:has(#codice-sconto)'],
  ['azione «Mostra»', '[data-mostra-password]', '.form-group:has(#password)'],
  ['× cancella (Comune)', '[data-cancella]', '.form-group:has(#comune)'],
  ['apri calendario', '[data-apri-calendario]', '.form-group:has(#appuntamento)'],
  ['× del messaggio', '.box-messages-dismiss', '.box-messages:has(.box-messages-dismiss)'],
  ['campo di testo', '#nome', '.form-group:has(#nome)'],
  ['tendina', '#provincia', '.form-group:has(#provincia)'],
  ['caricamento file', '.input-upload .input-group', '.form-group:has(#documento)'],
  ['scelta in box (non scelta)', '.box-rack:has(#consegna-casa)', '.box-rack:has(#consegna-casa)'],
  ['chip (non scelto)', 'label[for="fascia-2"]', 'fieldset:has(#fascia-2)'],
  ['radio (non scelto)', 'label[for="sesso-f"]', 'fieldset:has(#sesso-f)'],
  ['checkbox', 'label[for="consenso-offerte"]', '.form-check:has(#consenso-offerte)'],
  ['interruttore', '.toggles:has(#notifiche-email) label', '.toggles:has(#notifiche-email)'],
  ['voce dell’autocomplete', '[role=option]', '.form-group:has(#comune)', async () => { await pg.fill('#comune', ''); await pg.locator('#comune').focus(); await pg.keyboard.type('Ri'); await pg.waitForTimeout(200) }],
  ['giorno del calendario', '.calendario-giorno:not(.is-chiusa):not([aria-disabled=true]):not([aria-pressed=true]):not([aria-selected=true])', '.calendario', async () => { await pg.keyboard.press('Escape'); await pg.locator('#comune').blur(); await pg.click('[data-apri-calendario]'); await pg.waitForTimeout(200) }],
  ['freccia del calendario', '.calendario-nav[data-mese="1"]', '.calendario'],
]
const fotografa = async (area, f) => { const r = await pg.evaluate(a => { const e = [...document.querySelectorAll(a)].find(x => x.getBoundingClientRect().height); if (!e) return null; const r = e.getBoundingClientRect(); return { x: Math.max(0, r.left - 10), y: Math.max(0, r.top - 10), width: Math.min(1280, r.width + 20), height: Math.min(r.height + 20, 420) } }, area); if (r) await pg.screenshot({ path: f, clip: r }); return !!r }
const leggi = sel => pg.evaluate(sel => {
  const t = [...document.querySelectorAll(sel)].find(x => x.getBoundingClientRect().height); if (!t) return null
  const lum = c => { const m = c.match(/[\d.]+/g); if (!m) return null; const [r, g, b] = m.slice(0, 3).map(v => { v = v / 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4 }); return 0.2126 * r + 0.7152 * g + 0.0722 * b }
  const alpha = c => { const m = c.match(/[\d.]+/g); return m && m.length > 3 ? +m[3] : 1 }
  const fondo = e => { while (e) { const c = getComputedStyle(e).backgroundColor; if (alpha(c) > 0.5) return c; e = e.parentElement } return 'rgb(255, 255, 255)' }
  const cr = (a, b) => { const x = lum(a), y = lum(b); return Math.round((Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05) * 100) / 100 }
  const els = [t, ...t.querySelectorAll('*')]; if (t.previousElementSibling && t.previousElementSibling.matches('input')) els.push(t.previousElementSibling)
  const box = t.closest('.box-rack') ? t.closest('.box-rack').querySelector('.box-wrap') : null; if (box) els.push(box)
  const st = {}
  els.forEach((e, i) => { for (const p of [null, '::before', '::after']) { const s = getComputedStyle(e, p); if (p && (s.content === 'none' || s.content === 'normal')) continue
    const k = (i ? e.tagName.toLowerCase() + '.' + String(e.className.baseVal ?? e.className).split(' ')[0] : 'BERSAGLIO') + (p || '')
    st[k] = { colore: s.color, fondo: s.backgroundColor, bordo: s.borderTopColor + ' ' + s.borderTopWidth, sottolineato: s.textDecorationLine, ombra: s.boxShadow, opacita: s.opacity, cursore: s.cursor, filtro: s.filter, immagine: s.backgroundImage.slice(0, 60), riempimento: s.fill } } })
  const testo = [...els].find(e => [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())) || t
  return { st, contrastoTesto: cr(getComputedStyle(testo).color, fondo(testo)), coloreTesto: getComputedStyle(testo).color, fondoTesto: fondo(testo), cursore: getComputedStyle(t).cursor }
}, sel)
const report = []
for (const [i, [nome, sel, area, prep]] of casi.entries()) {
  if (prep) await prep()
  await pg.mouse.move(5, 895); await pg.waitForTimeout(150)
  await pg.evaluate(s => { const e = [...document.querySelectorAll(s)].find(x => x.getBoundingClientRect().height); e && e.scrollIntoView({ block: 'center' }) }, sel)
  await pg.waitForTimeout(150)
  const a = await leggi(sel); if (!a) { report.push({ nome, errore: 'non trovato' }); continue }
  await fotografa(area, `${S}/hov-${i}-a.png`)
  const c = await pg.evaluate(s => { const e = [...document.querySelectorAll(s)].find(x => x.getBoundingClientRect().height); const r = e.getBoundingClientRect(); return { x: r.left + Math.min(r.width / 2, 40), y: r.top + r.height / 2 } }, sel)
  await pg.mouse.move(c.x, c.y, { steps: 3 })
  await pg.waitForTimeout(450)
  const h = await leggi(sel); await fotografa(area, `${S}/hov-${i}-h.png`)
  const diff = []
  for (const k of Object.keys(h.st)) for (const p of Object.keys(h.st[k])) if (a.st[k] && a.st[k][p] !== h.st[k][p]) diff.push(`${k}.${p}: ${a.st[k][p]} → ${h.st[k][p]}`)
  report.push({ nome, cursore: h.cursore, testo: `${a.coloreTesto} ${a.contrastoTesto}:1 → ${h.coloreTesto} ${h.contrastoTesto}:1 su ${h.fondoTesto}`, cambia: diff })
}
writeFileSync(`${S}/hover.json`, JSON.stringify(report, null, 1))
for (const r of report) { console.log('## ' + r.nome + (r.errore ? ' — ' + r.errore : '') + ' | cursore ' + r.cursore); if (r.testo) console.log('   testo ' + r.testo); for (const d of (r.cambia || []).filter(d => !/ombra: none → none/.test(d)).slice(0, 8)) console.log('   - ' + d); if (r.cambia && !r.cambia.length) console.log('   (NESSUN CAMBIAMENTO)') }
await b.close()
