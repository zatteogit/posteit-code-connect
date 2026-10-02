// Misure dei pattern Zenit sul DOM per l'allineamento Figma (02/10). Serve modulo/ su :8091.
import { createRequire } from 'node:module'
import { join } from 'node:path'
const require = createRequire(join(process.env.NODE_PATH || '', 'x')); const { chromium } = require('playwright')
const { trovaChromium } = await import('../../tools/gate/chromium.mjs')
const b = await chromium.launch({ executablePath: trovaChromium() })
const out = {}
for (const w of [414, 1024]) {
  const p = await b.newPage({ viewport: { width: w, height: 900 } })
  await p.goto('http://localhost:8091/prova.html', { waitUntil: 'networkidle' }); await p.waitForTimeout(400)
  out[w] = await p.evaluate(() => {
    const R = e => { const r = e.getBoundingClientRect(); return [+r.left.toFixed(2), +(r.top + scrollY).toFixed(2), +r.width.toFixed(2), +r.height.toFixed(2)] }
    const S = (e, ks) => { const c = getComputedStyle(e); return Object.fromEntries(ks.map(k => [k, c[k]])) }
    const tag = e => ({ r: R(e), ...S(e, ['fontSize', 'lineHeight', 'fontWeight', 'letterSpacing', 'padding', 'borderRadius', 'backgroundColor', 'color', 'borderTopColor', 'borderTopWidth', 'display', 'verticalAlign', 'textTransform']) })
    const res = {}
    res.tags = [...document.querySelectorAll('.tag-preferito,.tag-consigliato,.tag-non-disponibile')].slice(0, 4).map(e => ({ cls: e.className, txt: e.textContent, ...tag(e), parentLabel: e.parentElement.tagName === 'LABEL' ? R(e.parentElement) : null }))
    // box indirizzi salvati
    res.boxes = [...document.querySelectorAll('fieldset[data-indirizzi-salvati] > .box-rack')].map(rk => {
      const w = rk.querySelector('.box-wrap'), inp = rk.querySelector('input'), lab = rk.querySelector('label'), nota = rk.querySelector('.ms-5')
      return { id: inp.id, checked: inp.checked, rack: R(rk), wrap: R(w), wrapStyle: S(w, ['padding', 'borderTopWidth', 'borderTopColor', 'backgroundColor', 'boxSizing', 'minHeight']), body: R(rk.querySelector('.box-body')), bodyStyle: S(rk.querySelector('.box-body'), ['padding']), check: S(rk.querySelector('.form-check'), ['padding', 'margin', 'minHeight']), checkR: R(rk.querySelector('.form-check')), lab: R(lab), labS: S(lab, ['lineHeight', 'fontSize', 'fontWeight', 'padding', 'margin']), nota: nota ? R(nota) : null, notaS: nota ? S(nota, ['marginTop', 'paddingTop', 'lineHeight']) : null, rackS: S(rk, ['marginBottom', 'marginTop']) }
    })
    const alt = document.getElementById('consegna-altro'); res.altro = { r: R(alt), s: S(alt, ['marginTop', 'paddingLeft', 'marginLeft', 'borderLeftWidth', 'borderLeftColor', 'paddingTop', 'display']) }
    // importo vuoto
    res.importo = [...document.querySelectorAll('.form-importo-intervallo')].slice(0, 1).map(fs => {
      const gs = [...fs.querySelectorAll('.form-group')]
      return { fs: R(fs), legend: { r: R(fs.querySelector('legend')), ...S(fs.querySelector('legend'), ['fontSize', 'lineHeight', 'fontWeight', 'marginBottom']) }, row: R(fs.querySelector('.form-boxed-row')), groups: gs.map(g => { const l = g.querySelector('label'), i = g.querySelector('input'), a = g.querySelector('.input-group-addon'); return { g: R(g), label: { r: R(l), ...S(l, ['fontSize', 'lineHeight', 'color', 'transform', 'top']) }, input: { r: R(i), ...S(i, ['paddingTop', 'paddingRight', 'textAlign', 'color']) }, addon: { r: R(a), ...S(a, ['opacity', 'visibility', 'color', 'fontSize', 'display']) } } }), note: { r: R(fs.querySelector('.note')), ...S(fs.querySelector('.note'), ['marginTop', 'paddingLeft', 'fontSize', 'lineHeight', 'letterSpacing']) } }
    })
    return res
  })
  // stato: Un altro indirizzo scelto
  await p.locator('#consegna-ind-altro').click({ force: true }); await p.waitForTimeout(400)
  out[w].dopoAltro = await p.evaluate(() => {
    const R = e => { const r = e.getBoundingClientRect(); return [+r.left.toFixed(2), +(r.top + scrollY).toFixed(2), +r.width.toFixed(2), +r.height.toFixed(2)] }
    return [...document.querySelectorAll('fieldset[data-indirizzi-salvati] > .box-rack')].map(rk => ({ id: rk.querySelector('input').id, checked: rk.querySelector('input').checked, wrap: R(rk.querySelector('.box-wrap')), lab: R(rk.querySelector('label')), bw: getComputedStyle(rk.querySelector('.box-wrap')).borderTopWidth, pad: getComputedStyle(rk.querySelector('.box-wrap')).padding }))
  })
  await p.fill('#filtri-importo-da', '100'); await p.waitForTimeout(300)
  out[w].importoPieno = await p.evaluate(() => { const g = document.getElementById('filtri-importo-da').closest('.form-group'); const R = e => { const r = e.getBoundingClientRect(); return [+r.left.toFixed(2), +(r.top + scrollY).toFixed(2), +r.width.toFixed(2), +r.height.toFixed(2)] }; return { label: R(g.querySelector('label')), lfs: getComputedStyle(g.querySelector('label')).fontSize, addon: R(g.querySelector('.input-group-addon')), op: getComputedStyle(g.querySelector('.input-group-addon')).opacity, input: R(g.querySelector('input')), g: R(g) } })
  await p.close()
}
await b.close(); console.log(JSON.stringify(out, null, 1))
