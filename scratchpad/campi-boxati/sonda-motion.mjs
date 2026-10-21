// SONDA MOTION — le transizioni che il campo boxed eredita dal kit, misurate nel browser.
//   python3 tools/ssi_inline.py /pages/posteit-area/form-generic/form-01.shtml __form01.html
//   python3 scratchpad/campi-boxati/costruisci.py
//   NODE_PATH=$(npm root -g) node scratchpad/campi-boxati/sonda-motion.mjs
// Stampa transition-property/duration/timing di etichetta, campo nudo e box con addon, poi campiona la salita
// dell'etichetta (top, font-size) e il bordo ogni ~16 ms dopo il fuoco, con e senza prefers-reduced-motion.
import { writeFileSync, rmSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { createRequire } from 'node:module'
import { trovaChromium } from '../../tools/gate/chromium.mjs'
const require = createRequire(join(process.env.NODE_PATH || '', 'x'))
const { chromium } = require('playwright')
const QUI = dirname(new URL(import.meta.url).pathname)
const KIT = join(QUI, '..', '..', 'kit_posteit_current')
const browser = await chromium.launch({ executablePath: trovaChromium() })
const esito = {}
try {
  for (const rm of ['no-preference', 'reduce']) {
    const pg = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: rm })
    await pg.goto('http://localhost:8077/__prova-boxed.html', { waitUntil: 'networkidle' })
    const r = await pg.evaluate(async () => {
      const T = (e) => { const c = getComputedStyle(e); return { prop: c.transitionProperty, dur: c.transitionDuration, ease: c.transitionTimingFunction } }
      const nudo = [...document.querySelectorAll('.form-group-boxed > .form-control')].find((e) => !e.value)
      const gruppo = document.querySelector('.form-group-boxed > .input-group')
      const lab = nudo.closest('.form-group').querySelector('label')
      const dich = { etichetta: T(lab), campo: T(nudo), box_con_addon: T(gruppo), input_nel_box: T(gruppo.querySelector('.form-control')) }
      // campionamento della salita
      nudo.scrollIntoView({ block: 'center' }); await new Promise((r) => setTimeout(r, 300))
      const camp = []; const t0 = performance.now()
      nudo.focus()
      await new Promise((res) => { const f = () => { const c = getComputedStyle(lab), b = getComputedStyle(nudo); camp.push([Math.round(performance.now() - t0), c.top, c.fontSize, b.borderTopColor, b.boxShadow.slice(0, 40)]); if (performance.now() - t0 < 320) requestAnimationFrame(f); else res() }; requestAnimationFrame(f) })
      nudo.blur(); const inp = gruppo.querySelector('.form-control'); inp.scrollIntoView({ block: 'center' }); await new Promise((r) => setTimeout(r, 300))
      const camp2 = []; const t1 = performance.now(); inp.focus()
      await new Promise((res) => { const f = () => { const b = getComputedStyle(gruppo); camp2.push([Math.round(performance.now() - t1), b.borderTopColor, b.boxShadow.slice(0, 40)]); if (performance.now() - t1 < 220) requestAnimationFrame(f); else res() }; requestAnimationFrame(f) })
      return { dich, campioni: camp.filter((_, i) => i % 2 === 0), box: camp2.filter((_, i) => i % 2 === 0) }
    })
    esito[rm] = r
    await pg.close()
  }
} finally { await browser.close() }
writeFileSync(join(QUI, 'misure-motion.json'), JSON.stringify(esito, null, 1))
for (const [k, v] of Object.entries(esito)) { console.log('==', k); console.log(JSON.stringify(v.dich, null, 0)); for (const c of v.campioni) console.log('  ', c.join(' · ')); console.log('  box con addon:'); for (const c of v.box) console.log('  ', c.join(' · ')) }
