import { createRequire } from 'node:module'; import { join } from 'node:path'
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs'
const require = createRequire(join(process.env.NODE_PATH, 'x')); const { chromium } = require('playwright')
const S = process.env.S
const b = await chromium.launch({ executablePath: trovaChromium() })
const portatori = `*:focus-visible:not(.focus-mouse),
  .form-group-boxed > .input-group:has(> .form-control:focus-visible:not(.focus-mouse)),
  .form-check:not(.form-boxed) :is([type=checkbox],[type=radio]):focus-visible:not(.focus-mouse) + label,
  .toggles [type=checkbox]:focus-visible:not(.focus-mouse) + .lever,
  .btn-group-chip [type=radio]:focus-visible:not(.focus-mouse) + .lever,
  .box-rack:has(.form-check.form-boxed [type=radio]:focus-visible:not(.focus-mouse)) .box-wrap::before`
const VAR = { A: '', P: require('fs').readFileSync('/home/user/posteit-code-connect/consegna/nuova-ui-moduli/assets-da/core/css/focus-ring-proposta.css', 'utf8') }
const casi = [['campo', '#nome', '.form-group:has(#nome)'], ['campo con comando', '#codice-sconto', '.form-group:has(#codice-sconto)'], ['radio', '#sesso-m', 'fieldset:has(#sesso-m)'], ['scelta in box selezionata', '#consegna-ufficio', '.box-rack:has(#consegna-ufficio)'],
  ['chip selezionato', '#fascia-1', 'fieldset:has(#fascia-1)'], ['casella OTP (4px fra le caselle)', '#otp-2', '[data-otp]'], ['checkbox', '#consenso-condizioni', '.form-check:has(#consenso-condizioni)'], ['interruttore', '#notifiche-app', '.toggles:has(#notifiche-app)'],
  ['bottone primario', '.btn-primary', '.main-pills-footer, .btn-primary'], ['bottone su fondo blu', '#prova-scuro .btn', '#prova-scuro']]
const tagli = {}
for (const [v, css] of Object.entries(VAR)) {
  const pg = await (await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 })).newPage()
  await pg.goto('http://localhost:8091/prova.html', { waitUntil: 'networkidle' })
  await pg.evaluate(() => { const d = document.createElement('div'); d.id = 'prova-scuro'; d.style.cssText = 'background:#0047BB;padding:24px'; d.innerHTML = '<button type="button" class="btn btn-default">Scopri di più</button>'; document.querySelector('.form-ui-boxed').prepend(d) })
  if (css) await pg.evaluate(c => { const s = document.createElement('style'); s.textContent = c; document.body.append(s) }, css)
  for (const [nome, sel, area] of casi) {
    await pg.keyboard.press('Shift')
    await pg.evaluate(s => { const e = document.querySelector(s); e.scrollIntoView({ block: 'center' }); e.focus() }, sel)
    await pg.waitForTimeout(120)
    const r = await pg.evaluate(a => { const e = document.querySelector(a); const r = e.getBoundingClientRect(); return { x: Math.max(0, r.left - 14), y: r.top - 14, width: Math.min(390 - Math.max(0, r.left - 14), r.width + 28), height: Math.min(r.height + 28, 260) } }, area)
    const f = `${S}/anello-${v}-${casi.findIndex(c => c[0] === nome)}.png`
    await pg.screenshot({ path: f, clip: r }); (tagli[nome] = tagli[nome] || {})[v] = f
  }
  await pg.close()
}
console.log(JSON.stringify(Object.keys(tagli)))
await b.close()
