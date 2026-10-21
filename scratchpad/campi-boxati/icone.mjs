import { createRequire } from 'node:module'; import { join } from 'node:path'
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs'
const require = createRequire(join(process.env.NODE_PATH, 'x')); const { chromium } = require('playwright')
const b = await chromium.launch({ executablePath: trovaChromium() })
for (const w of [390, 1280]) {
const pg = await (await b.newContext({ viewport: { width: w, height: 900 }, locale: 'it-IT' })).newPage()
await pg.goto('http://localhost:8091/prova.html', { waitUntil: 'networkidle' })
await pg.fill('#comune', 'Ri'); await pg.locator('#comune').blur(); await pg.waitForTimeout(600)
const r = await pg.evaluate(() => {
  const R = e => e.getBoundingClientRect(), n = v => Math.round(v * 10) / 10
  const out = []
  for (const g of document.querySelectorAll('.form-ui-boxed .form-group-boxed, .form-ui-boxed .form-fieldset-boxed')) {
    const box = g.querySelector('.input-group') || g.querySelector('.form-control'); if (!box) continue
    const B = R(box); if (!B.width) continue
    const lab = g.querySelector('label.control-label, legend'); const L = lab ? R(lab) : null
    const ctrl = g.querySelector('.form-control'); const cs = ctrl && getComputedStyle(ctrl)
    const id = (ctrl && ctrl.id) || g.className.slice(0, 30)
    // icone: svg, img, background-image del campo e pseudo
    const ic = []
    for (const e of g.querySelectorAll('svg, img, .btn-addon-text, [data-cancella], [data-apri-calendario], [data-mostra-password]')) {
      const E = R(e); if (!E.width || E.top > B.bottom + 2) continue
      ic.push((e.tagName.toLowerCase() === 'svg' ? 'svg' : e.tagName.toLowerCase() + '.' + (e.className.baseVal ?? e.className).split(' ')[0]) + ' ' + n(E.width) + '×' + n(E.height) + ' dx=' + n(B.right - E.right) + ' cy=' + n(E.top + E.height / 2 - B.top) + (e.closest('label') ? ' (in etichetta, ly=' + n(E.top + E.height / 2 - L.top - L.height / 2) + ')' : ''))
    }
    if (cs && cs.backgroundImage !== 'none') ic.push('bg ' + cs.backgroundSize + ' @' + cs.backgroundPosition)
    const sel = ctrl && ctrl.tagName === 'SELECT' ? 'select bg ' + cs.backgroundSize + ' @' + cs.backgroundPosition : ''
    const hint = [...g.querySelectorAll(':scope > .note, :scope > small, :scope > .help-block, :scope ~ small.note')].filter(h => R(h).width)[0]
    const H = hint && R(hint)
    out.push({ id, box: n(B.width) + '×' + n(B.height), padL: cs && cs.paddingLeft, labX: L ? n(L.left - B.left) : '-', hintX: H ? (() => { const rg = document.createRange(); rg.selectNodeContents(hint); const t = rg.getClientRects()[0]; return n(t.left - B.left) })() : '-', hintGap: H ? n(H.top - B.bottom) : '-', hintFs: hint ? getComputedStyle(hint).fontSize : '-', ic: ic.join(' | ') + (sel ? ' | ' + sel : '') })
  }
  return out })
console.log('== ' + w); for (const o of r) console.log(JSON.stringify(o))
}
await b.close()
