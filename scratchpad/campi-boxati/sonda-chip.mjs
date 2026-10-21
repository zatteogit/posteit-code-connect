// SONDA CHIP E SCELTE — come il kit rende i controlli di scelta dentro un modulo (ui-elements-form, che include
// pills-light-genericform-otherelements): chip .switch (radio e checkbox), .form-check (radio, checkbox, toggle).
// Altezze, raggi, stacchi, a capo, colori, spunta, fuoco da tastiera. A 360, 414 e 1440.
//   server del kit su :8077, pagina __uiform-chip.html (python3 tools/ssi_inline.py /pages/ui-elements-form.shtml __uiform-chip.html)
//   NODE_PATH=$(npm root -g) node scratchpad/campi-boxati/sonda-chip.mjs
import { writeFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { createRequire } from 'node:module'
import { trovaChromium } from '../../tools/gate/chromium.mjs'
const require = createRequire(join(process.env.NODE_PATH || '', 'x'))
const { chromium } = require('playwright')
const QUI = dirname(new URL(import.meta.url).pathname)
const browser = await chromium.launch({ executablePath: trovaChromium() })
const esito = {}
try {
  for (const w of [360, 414, 1440]) {
    const pg = await browser.newPage({ viewport: { width: w, height: 900 } })
    await pg.goto('http://localhost:8077/__uiform-chip.html', { waitUntil: 'networkidle' })
    esito[w] = await pg.evaluate(() => {
      const R = e => { const r = e.getBoundingClientRect(); return { x: +r.x.toFixed(2), y: +r.y.toFixed(2), w: +r.width.toFixed(2), h: +r.height.toFixed(2) } }
      const chip = [...document.querySelectorAll('.container-switch')].map(c => {
        const lev = [...c.querySelectorAll('.lever')]; if (!lev.length) return null
        const rs = lev.map(R), gapsH = [], gapsV = []
        for (let i = 1; i < rs.length; i++) { if (Math.abs(rs[i].y - rs[i - 1].y) < 1) gapsH.push(+(rs[i].x - rs[i - 1].x - rs[i - 1].w).toFixed(2)); else gapsV.push(+(rs[i].y - rs[i - 1].y - rs[i - 1].h).toFixed(2)) }
        const cs = getComputedStyle(lev[0]), inp = c.querySelector('input'), chk = c.querySelector('input:checked + .lever')
        return { tipo: inp && inp.type, destra: !!c.querySelector('.switch-right'), tonda: !!c.querySelector('.switch-round'), icona: !!c.querySelector('.lever .icon'), n: lev.length, righe: new Set(rs.map(r => Math.round(r.y))).size,
          h: rs[0].h, raggio: cs.borderRadius, font: cs.fontSize + '/' + cs.lineHeight + ' ' + cs.fontWeight, colore: cs.color, fondo: cs.backgroundColor, bordo: cs.borderTopWidth + ' ' + cs.borderTopColor,
          scelta: chk ? { fondo: getComputedStyle(chk).backgroundColor, colore: getComputedStyle(chk).color, spunta: getComputedStyle(chk, '::after').backgroundImage !== 'none', padL: getComputedStyle(chk).paddingLeft, padR: getComputedStyle(chk).paddingRight } : null,
          gapsH: [...new Set(gapsH)], gapsV: [...new Set(gapsV)], nowrap: getComputedStyle(c.querySelector('li') || lev[0]).whiteSpace, scroll: c.classList.contains('scroll-content-x'), role: c.getAttribute('role') }
      }).filter(Boolean)
      const fc = [...document.querySelectorAll('.form-check')].slice(0, 40).map(f => {
        const i = f.querySelector('input'), l = f.querySelector('label'); if (!i || !l) return null
        const rl = R(l), b = getComputedStyle(l, '::before'), a = getComputedStyle(l, '::after'), rf = R(f)
        return { tipo: i.type, cls: f.className, h: rf.h, label: getComputedStyle(l).fontSize + '/' + getComputedStyle(l).lineHeight + ' ' + getComputedStyle(l).fontWeight + ' ' + getComputedStyle(l).color, padL: getComputedStyle(l).paddingLeft,
          prima: { w: b.width, h: b.height, bordo: b.borderTopWidth + ' ' + b.borderTopColor, raggio: b.borderRadius, fondo: b.backgroundColor, top: b.top }, dopo: { w: a.width, h: a.height, fondo: a.backgroundColor, bordo: a.borderTopWidth + ' ' + a.borderTopColor }, checked: i.checked, disabled: i.disabled, mb: getComputedStyle(f).marginBottom, mt: getComputedStyle(f).marginTop }
      }).filter(Boolean)
      return { chip, formCheck: fc }
    })
    if (w === 414) {
      const el = await pg.$('.container-switch input'); await el.focus(); await pg.keyboard.press('Shift+Tab'); await pg.keyboard.press('Tab')
      esito.fuocoChip = await pg.evaluate(() => { const a = document.activeElement; const l = a && a.nextElementSibling; return a ? { tag: a.tagName + '.' + a.type, outline: l && getComputedStyle(l).outline, offset: l && getComputedStyle(l).outlineOffset, focusVisible: a.matches(':focus-visible') } : null })
      await pg.locator('.container-switch').first().screenshot({ path: join(QUI, 'scatti', 'chip-414.png') }).catch(() => {})
    }
    await pg.close()
  }
} finally { await browser.close() }
writeFileSync(join(QUI, 'misure-chip.json'), JSON.stringify(esito, null, 1))
const r = esito[414]
console.log(JSON.stringify({ chip414: r.chip, fuoco: esito.fuocoChip, chip360righe: esito[360].chip.map(c => c.righe + '/' + c.n + ' gH' + c.gapsH + ' gV' + c.gapsV) }, null, 1))
const tipi = {}; for (const f of r.formCheck) { const k = f.tipo + ' ' + f.cls; if (!tipi[k]) tipi[k] = f }
console.log(JSON.stringify(tipi, null, 1))
