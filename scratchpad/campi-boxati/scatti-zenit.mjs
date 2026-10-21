// Scatti dei quattro pattern Zenit nel modulo (02/10): consegna/nuova-ui-moduli/scatti/zenit-<pattern>-<414|1024>-<chiaro|scuro>.png
// Serve modulo/ su :8091.   NODE_PATH=$(npm root -g) node scratchpad/campi-boxati/scatti-zenit.mjs
import { createRequire } from 'node:module'
import { join, dirname } from 'node:path'
const require = createRequire(join(process.env.NODE_PATH || '', 'x')); const { chromium } = require('playwright')
const { trovaChromium } = await import('../../tools/gate/chromium.mjs')
const OUT = join(dirname(new URL(import.meta.url).pathname), '../../consegna/nuova-ui-moduli/scatti')
const b = await chromium.launch({ executablePath: trovaChromium() })
const pezzi = {
  // 1. scelta non disponibile: la tendina aperta sulla carta bloccata, e le scelte in box con il corriere non disponibile
  'non-disponibile': async p => {
    await p.waitForFunction(() => document.getElementById('conto-addebito').getAttribute('aria-busy') !== 'true')
    await p.locator('#conto-addebito').focus(); await p.keyboard.press('ArrowDown'); for (let i = 0; i < 3; i++) await p.keyboard.press('ArrowDown')
    await p.waitForTimeout(300); await p.evaluate(() => document.querySelector('.tendina-elenco:not([hidden]) .is-attiva').scrollIntoView({ block: 'nearest' }))
    return p.evaluate(() => { const a = document.getElementById('consegna-ufficio').closest('fieldset').getBoundingClientRect(), l = document.querySelector('.tendina-elenco:not([hidden])').getBoundingClientRect(); return { x: 0, y: a.top + scrollY - 16, width: innerWidth, height: Math.max(a.bottom, l.bottom) - a.top + 32 } })
  },
  'indirizzi-salvati': async p => {
    await p.locator('#consegna-ind-altro').click({ force: true })
    return p.evaluate(() => { const a = document.querySelector('fieldset[data-indirizzi-salvati]').getBoundingClientRect(); return { x: 0, y: a.top + scrollY - 16, width: innerWidth, height: a.height + 32 } })
  },
  'importo': async p => {
    await p.fill('#filtri-importo-da', '100'); await p.fill('#filtri-importo-a', '50'); await p.locator('#filtri-importo-a').press('Tab'); await p.waitForTimeout(300)
    return p.evaluate(() => { const s = document.querySelector('section.filtri:not(.filtri-a-pannello)'), a = s.getBoundingClientRect(), r = s.querySelector('.filtri-riepilogo').getBoundingClientRect(); return { x: 0, y: a.top + scrollY - 16, width: innerWidth, height: r.bottom - a.top + 32 } })
  },
  'tessere': async p => {
    await p.click('section.filtri-a-pannello [data-filtri-apri]'); await p.locator('#pfb-prodotto-postepay').click({ force: true })
    return p.evaluate(() => { const s = document.querySelector('section.filtri-a-pannello'), a = s.getBoundingClientRect(), r = s.querySelector('[data-filtri-conteggio]').getBoundingClientRect(); return { x: 0, y: a.top + scrollY - 16, width: innerWidth, height: r.bottom - a.top + 32 } })
  }
}
for (const [nome, fa] of Object.entries(pezzi)) for (const w of [414, 1024]) for (const scuro of [false, true]) {
  const p = await b.newPage({ viewport: { width: w, height: 900 } })
  await p.goto('http://localhost:8091/prova.html', { waitUntil: 'networkidle' })
  if (scuro) await p.evaluate(() => document.documentElement.classList.add('tema-scuro'))
  await p.waitForTimeout(400)
  const clip = await fa(p); await p.waitForTimeout(400)
  await p.screenshot({ path: join(OUT, `zenit-${nome}-${w}-${scuro ? 'scuro' : 'chiaro'}.png`), fullPage: true, clip })
  await p.close()
}
await b.close(); console.log('fatto')
