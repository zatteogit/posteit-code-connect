// STRESS dei campi boxed a TUTTE le larghezze: 320 → 1440 a passo 4 (più i bordi dei breakpoint).
// Per ogni campo: box fuori dalla colonna, etichetta tagliata o sovrapposta alle icone, valore tagliato,
// addon fuori dal box, nota più larga del box, campi della stessa riga sovrapposti, scroll orizzontale.
//   (server su :8091 con la cartella modulo)  NODE_PATH=$(npm root -g) node scratchpad/campi-boxati/stress-larghezze.mjs
import { createRequire } from 'node:module'; import { join } from 'node:path'; import fs from 'node:fs'
import { trovaChromium } from '../../tools/gate/chromium.mjs'
const require = createRequire(join(process.env.NODE_PATH, 'x')); const { chromium } = require('playwright')
const larg = []; for (let w = 320; w <= 1440; w += 4) larg.push(w)
for (const w of [767, 768, 991, 992, 1199, 1200, 375, 390, 412, 414]) if (!larg.includes(w)) larg.push(w)
larg.sort((a, b) => a - b)
const b = await chromium.launch({ executablePath: trovaChromium() })
const pg = await (await b.newContext({ viewport: { width: 320, height: 900 } })).newPage()
await pg.goto('http://localhost:8091/prova.html', { waitUntil: 'load' }); await pg.waitForTimeout(600)
// valori lunghi: lo stress dell'aspetto è con il contenuto peggiore
await pg.evaluate(() => {
  for (const c of document.querySelectorAll('.form-group-boxed input.form-control:not([type=date]):not([type=file]):not([readonly]), .form-group-boxed textarea')) {
    if (c.closest('[data-otp]') || c.maxLength > 0 && c.maxLength < 12) continue
    if (!c.value) c.value = c.type === 'email' ? 'nome.cognome.molto.lungo@dominio-di-posta.example.it' : 'Valore molto lungo per vedere come si comporta il campo'
  }
  for (const l of document.querySelectorAll('.form-group-boxed label.control-label')) l.classList.add('active')
})
const esiti = {}
for (const w of larg) {
  await pg.setViewportSize({ width: w, height: 900 }); await pg.waitForTimeout(60)
  const r = await pg.evaluate(() => {
    const out = [], R = e => e.getBoundingClientRect(), vis = e => e && e.getClientRects().length && getComputedStyle(e).visibility !== 'hidden'
    const sopra = (a, b) => a.left < b.right - 0.5 && b.left < a.right - 0.5 && a.top < b.bottom - 0.5 && b.top < a.bottom - 0.5
    if (document.documentElement.scrollWidth > innerWidth) out.push('scroll orizzontale +' + (document.documentElement.scrollWidth - innerWidth))
    document.querySelectorAll('.form-group-boxed, .form-fieldset-boxed, .form-otp-boxed').forEach(g => {
      if (!vis(g)) return
      const id = (g.querySelector('input, select, textarea') || {}).id || g.className.split(' ').pop()
      const col = g.closest('[class*="col-"]') || g.parentElement, rc = R(col), pad = parseFloat(getComputedStyle(col).paddingRight)
      const box = g.querySelector(':scope > .input-group, :scope > .form-control, :scope > .select-wrapper, :scope > .input-upload > .input-group') || g
      const rb = R(box)
      if (rb.right > rc.right - pad + 0.5) out.push(id + ': box fuori colonna +' + (rb.right - rc.right + pad).toFixed(1))
      const lab = g.querySelector(':scope > label.control-label, :scope > .input-upload > label.control-label')
      if (vis(lab)) {
        const rl = R(lab)
        if (lab.scrollWidth > lab.clientWidth + 1 && getComputedStyle(lab).textOverflow !== 'ellipsis') out.push(id + ': etichetta tagliata senza ellissi')
        if (rl.right > rb.right - 1) out.push(id + ': etichetta oltre il box')
        g.querySelectorAll('.input-group-addon').forEach(a => { if (vis(a) && (a.querySelector('.icon,button,svg') ) && sopra(rl, R(a.querySelector('.icon,button,svg')))) out.push(id + ': etichetta sopra un’icona') })
      }
      g.querySelectorAll('.input-group-addon').forEach(a => { if (!vis(a)) return; const ra = R(a); if (ra.right > rb.right + 0.5 || ra.left < rb.left - 0.5) out.push(id + ': addon fuori dal box') })
      const c = g.querySelector('.form-control')
      if (c && vis(c) && c.tagName === 'INPUT') {
        g.querySelectorAll('.input-group-addon .icon, .input-group-addon button, .input-group-addon svg').forEach(i => { if (vis(i) && sopra(R(c), R(i)) && R(i).width > 4) { const cs = getComputedStyle(c); const rc2 = R(c); const ri = R(i); const inner = { left: rc2.left + parseFloat(cs.paddingLeft), right: rc2.right - parseFloat(cs.paddingRight), top: rc2.top, bottom: rc2.bottom }; if (sopra(inner, ri)) out.push(id + ': icona sopra il testo del valore') } })
        if (R(c).width < 40) out.push(id + ': valore largo ' + R(c).width.toFixed(0))
      }
      g.querySelectorAll(':scope > .note, :scope > .help-block').forEach(n => { if (vis(n) && R(n).right > rc.right - pad + 0.5) out.push(id + ': nota fuori colonna') })
    })
    // campi della stessa riga sovrapposti
    const gs = [...document.querySelectorAll('.form-group-boxed')].filter(vis)
    for (let i = 0; i < gs.length; i++) for (let j = i + 1; j < gs.length; j++) if (!gs[i].contains(gs[j]) && !gs[j].contains(gs[i]) && sopra(R(gs[i]), R(gs[j]))) out.push('sovrapposti: ' + ((gs[i].querySelector('input,select,textarea') || {}).id) + ' / ' + ((gs[j].querySelector('input,select,textarea') || {}).id))
    // controlli di scelta: testo che esce
    document.querySelectorAll('.form-check, .toggles label, .box-rack').forEach(e => { if (vis(e) && e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).overflowX !== 'visible') out.push('scelta tagliata: ' + e.textContent.trim().slice(0, 30)) })
    return out
  })
  for (const p of r) (esiti[p] = esiti[p] || []).push(w)
}
const righe = Object.entries(esiti).map(([p, ws]) => { const tratti = []; let a = ws[0], z = ws[0]; for (const x of ws.slice(1)) { if (x - z <= 4) z = x; else { tratti.push(a === z ? a : a + '–' + z); a = z = x } } tratti.push(a === z ? a : a + '–' + z); return p + '  @ ' + tratti.join(', ') })
console.log('larghezze provate:', larg.length, '(' + larg[0] + '–' + larg[larg.length - 1] + ')'); console.log(righe.length ? righe.join('\n') : 'nessun problema')
await b.close()
