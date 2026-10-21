// SONDA PLACEHOLDER — la variante content=placeholder del campo boxed nel kit: .stable + placeholder vero.
//   (stessa preparazione di sonda-motion.mjs) NODE_PATH=$(npm root -g) node scratchpad/campi-boxati/sonda-placeholder.mjs
// Inietta in __prova-boxed.html due campi (nudo e con prefisso +39) con label.stable e placeholder,
// misura etichetta, testo suggerito (colore ::placeholder) e sovrapposizioni, a 414 e 1440.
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
  for (const w of [414, 1440]) {
    const pg = await browser.newPage({ viewport: { width: w, height: 900 } })
    await pg.goto('http://localhost:8077/__prova-boxed.html', { waitUntil: 'networkidle' })
    esito[w] = await pg.evaluate(() => {
      const ospite = document.querySelector('.form-group-boxed').parentElement
      const html = `
<div class="form-group form-group-abs form-group-boxed" id="__p1"><label for="__i1" class="control-label stable">Email</label><input class="form-control" id="__i1" type="email" placeholder="nome@dominio.it"></div>
<div class="form-group form-group-abs form-group-boxed" id="__p2"><label for="__i2" class="control-label stable">Telefono</label><div class="input-group"><span class="input-group-addon">+39</span><input class="form-control" id="__i2" type="tel" placeholder="333 1234567"></div></div>`
      ospite.insertAdjacentHTML('afterbegin', html)
      const R = (e) => { const r = e.getBoundingClientRect(); return { x: +r.x.toFixed(2), y: +r.y.toFixed(2), w: +r.width.toFixed(2), h: +r.height.toFixed(2) } }
      return ['__p1', '__p2'].map((id) => {
        const g = document.getElementById(id), lab = g.querySelector('label'), inp = g.querySelector('input'), box = g.querySelector('.input-group') || inp
        const ci = getComputedStyle(inp), cl = getComputedStyle(lab)
        const rl = R(lab), ri = R(inp), rb = R(box)
        const testoTop = ri.y + parseFloat(ci.paddingTop) + parseFloat(ci.borderTopWidth)
        return { id, box: rb, label: { ...rl, size: cl.fontSize, top: +(rl.y - rb.y).toFixed(2), color: cl.color },
          placeholder: { color: getComputedStyle(inp, '::placeholder').color, size: ci.fontSize, testoTop: +(testoTop - rb.y).toFixed(2), x: +(ri.x + parseFloat(ci.paddingLeft) - rb.x).toFixed(2) },
          sovrapposti: rl.y + rl.h > testoTop + 0.5, showing: inp.matches(':placeholder-shown') }
      })
    })
    await pg.locator('#__p1').screenshot({ path: join(QUI, 'scatti', `placeholder-${w}.png`) }).catch(() => {})
    await pg.close()
  }
} finally { await browser.close() }
writeFileSync(join(QUI, 'misure-placeholder.json'), JSON.stringify(esito, null, 1))
console.log(JSON.stringify(esito, null, 1))
