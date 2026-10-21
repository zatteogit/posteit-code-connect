// Prova «l'icona dell'errore» (commento Figma del 02/10, riquadro M5 · errore): scatti e misure delle quattro varianti.
//   (modulo su :8091)  NODE_PATH=$(npm root -g) node scratchpad/campi-boxati/sonda-prove-icona.mjs
// Scatti a scala 1 in chiaro e in scuro, a 414 e 1024: consegna/nuova-ui-moduli/scatti/prove-icona-errore-<larghezza>-<tema>.png.
// Misure: scatola dell'icona nell'etichetta e della × di svuotamento, tinta risolta della forma, × visibile.
import { createRequire } from 'node:module'; import { join, dirname } from 'node:path'; import { writeFileSync } from 'node:fs'
import { trovaChromium } from '../../tools/gate/chromium.mjs'
const require = createRequire(join(process.env.NODE_PATH || '', 'x')); const { chromium } = require('playwright')
const QUI = dirname(new URL(import.meta.url).pathname), SC = join(QUI, '..', '..', 'consegna/nuova-ui-moduli/scatti')
const b = await chromium.launch({ executablePath: trovaChromium() }), out = {}
for (const w of [414, 1024]) for (const tema of ['chiaro', 'scuro']) {
  const pg = await b.newPage({ viewport: { width: w, height: 900 }, deviceScaleFactor: 1 })
  await pg.goto('http://localhost:8091/prova.html', { waitUntil: 'networkidle' })
  await pg.addStyleTag({ content: '.fascia-prova,.back-to-top{display:none!important} *{animation:none!important;transition:none!important}' })
  if (tema === 'scuro') await pg.evaluate(() => document.documentElement.classList.add('tema-scuro'))
  await pg.waitForTimeout(300)
  out[w + '-' + tema] = await pg.evaluate(() => [...document.querySelectorAll('.prova-icona-errore .form-group-boxed')].map(g => {
    const ic = g.querySelector('label .icon > *'), x = g.querySelector('[data-svuota-campo]'), R = e => { const r = e.getBoundingClientRect(); return [+r.width.toFixed(2), +r.height.toFixed(2)] }
    const forma = ic.querySelector('.esito-forma, .esito-icona') || ic
    return { id: g.querySelector('input').id, icona: ic.tagName.toLowerCase() + ' ' + R(ic).join('×'), tinta: ic.tagName === 'IMG' ? ic.currentSrc.split('/').pop().slice(0, 40) : getComputedStyle(ic.matches('.esito-icona') ? ic : forma).fill, svuota: x && !x.hidden ? R(x.querySelector('svg')).join('×') : 'nascosta' }
  }))
  const el = await pg.$('.prova-icona-errore .main-pills-wrap > .row:last-child'); await el.scrollIntoViewIfNeeded()
  await el.screenshot({ path: join(SC, `prove-icona-errore-${w}-${tema}.png`) })
  await pg.close()
}
await b.close()
writeFileSync(join(QUI, 'misure-prove-icona.json'), JSON.stringify(out, null, 1))
for (const [k, v] of Object.entries(out)) console.log(k, JSON.stringify(v))
