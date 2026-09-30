// SONDA — il campo boxed reso dal kit, alle quattro bande più i due bordi di xs.
//
//   python3 tools/ssi_inline.py /pages/posteit-area/form-generic/form-01.shtml __form01.html
//   python3 scratchpad/campi-boxati/costruisci.py
//   (server del kit su :8077)
//   NODE_PATH=$(npm root -g) node scratchpad/campi-boxati/sonda.mjs
//
// Misura (getBoundingClientRect + getComputedStyle) ogni .form-group-boxed:
// scatola del box, posizione e corpo dell'etichetta, riga del valore, e le
// caselle OTP. Scatta la pagina intera e, a 414, il focus da tastiera.
// Stampa CHE COSA ha misurato (selettore, id, classe) accanto al numero.
import { writeFileSync, mkdirSync, rmSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { createRequire } from 'node:module'
import { preparaPagina, attendiImmagini } from '../../tools/gate/eager.mjs'
import { trovaChromium } from '../../tools/gate/chromium.mjs'

const require = createRequire(join(process.env.NODE_PATH || '', 'x'))
const { chromium } = require('playwright')
const QUI = dirname(new URL(import.meta.url).pathname)
const OUT = join(QUI, 'scatti')
mkdirSync(OUT, { recursive: true })
const KIT = join(QUI, '..', '..', 'kit_posteit_current')
const LARGHEZZE = [360, 414, 767, 768, 1024, 1440]
const PAGINE = ['__prova-boxed.html', '__prova-boxed-pieno.html']

const browser = await chromium.launch({ executablePath: trovaChromium() })
const esito = {}
try {
  for (const p of PAGINE) {
    for (const w of LARGHEZZE) {
      const pg = await browser.newPage({ viewport: { width: w, height: 900 } })
      await preparaPagina(pg)
      await pg.goto(`http://localhost:8077/${p}`, { waitUntil: 'networkidle' })
      await attendiImmagini(pg)
      await pg.addStyleTag({ content: '*,*::before,*::after{animation:none!important;transition:none!important}' })
      const m = await pg.evaluate(() => {
        const r = (e) => { const b = e.getBoundingClientRect(); return [+b.x.toFixed(2), +b.y.toFixed(2), +b.width.toFixed(2), +b.height.toFixed(2)] }
        const campi = [...document.querySelectorAll('.form-group-boxed')].map((g) => {
          const box = g.querySelector(':scope > .input-group, :scope > .form-control, :scope > .select-wrapper > .form-control')
          const lab = g.querySelector('label.control-label')
          const ctl = g.querySelector('.form-control')
          const bb = box.getBoundingClientRect(), lb = lab.getBoundingClientRect()
          const cs = getComputedStyle(lab), cb = getComputedStyle(box)
          return {
            id: ctl.id, box: box.className || box.tagName, boxR: r(box),
            bordo: cb.borderTopWidth + ' ' + cb.borderTopColor, raggio: cb.borderTopLeftRadius, fondo: cb.backgroundColor,
            label: lab.textContent.trim(), labelDalBox: [+(lb.x - bb.x).toFixed(2), +(lb.y - bb.y).toFixed(2)],
            labelFont: cs.fontSize + '/' + cs.lineHeight + ' ' + cs.color,
            valore: ctl.value || '', valorePad: getComputedStyle(ctl).paddingTop,
            nota: g.querySelector('.note') ? r(g.querySelector('.note')) : null,
            gruppo: r(g),
          }
        })
        const otp = [...document.querySelectorAll('.input-group-otp input')].map(r)
        const sel = { abstract: '#content-abstract, .content-abstract, .abstract', stepper: '.stepper', pannello: '.main-pills', h2: '.main-pills .area-heading', p: '.main-pills .area-heading + p', hr: 'hr.separator', radio: '.form-inline .form-check', otp: '.form-otp', bottoni: '#form-1 .btn-container', footer: 'footer, #footer' }
        const blocchi = Object.fromEntries(Object.entries(sel).map(([k, q]) => { const e = document.querySelector(q); return [k, e ? r(e) : null] }))
        return { campi, otp, blocchi, main: r(document.querySelector('#main')), doc: document.documentElement.scrollHeight }
      })
      esito[`${p}@${w}`] = m
      await pg.screenshot({ path: join(OUT, `${p.replace(/^__|\.html$/g, '')}-${w}.png`), fullPage: true })
      if (p === PAGINE[0] && (w === 414 || w === 1440)) {
        // focus da TASTIERA (il ring del kit si accende solo così): Tab fino al campo Quantità
        await pg.focus('#b-tipo'); await pg.keyboard.press('Tab')
        const g = await pg.$('#b-qta')
        const box = await (await g.evaluateHandle((e) => e.closest('.form-group'))).asElement()
        await box.screenshot({ path: join(OUT, `focus-qta-${w}.png`), scale: 'device' })
      }
      await pg.close()
    }
  }
} finally {
  await browser.close()
  for (const f of ['__prova-boxed.html', '__prova-boxed-pieno.html', '__boxed.css', '__form01.html']) rmSync(join(KIT, f), { force: true })
}
writeFileSync(join(QUI, 'misure-kit.json'), JSON.stringify(esito, null, 1))
for (const [k, v] of Object.entries(esito)) {
  console.log(k, 'doc', v.doc, JSON.stringify(Object.fromEntries(Object.entries(v.blocchi).map(([a, b]) => [a, b && [b[1], b[3]]]))))
  for (const c of v.campi) console.log('  ', c.id.padEnd(7), 'box', c.boxR.join(','), '|', c.bordo, c.raggio, c.fondo, '| label', c.labelDalBox.join(','), c.labelFont, '| val', JSON.stringify(c.valore), c.valorePad)
  console.log('   otp', v.otp.map((o) => o[2] + 'x' + o[3]).join(' '))
}
