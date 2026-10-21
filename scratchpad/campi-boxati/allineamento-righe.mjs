// Allineamento dei box nelle righe a due colonne: per ogni .row, la quota del primo box (campo, tendina, gruppo)
// di ogni colonna deve coincidere da sm in su (a xs le colonne si impilano).
//   (server su :8091 con la cartella modulo)  NODE_PATH=$(npm root -g) node scratchpad/campi-boxati/allineamento-righe.mjs
import { createRequire } from 'node:module'; import { join } from 'node:path'
import { trovaChromium } from '../../tools/gate/chromium.mjs'
const require = createRequire(join(process.env.NODE_PATH, 'x')); const { chromium } = require('playwright')
const b = await chromium.launch({ executablePath: trovaChromium() }); let male = 0
for (const w of [768, 1024, 1440]) {
  const pg = await (await b.newContext({ viewport: { width: w, height: 900 } })).newPage()
  await pg.goto('http://localhost:8091/prova.html', { waitUntil: 'load' }); await pg.waitForTimeout(400)
  const r = await pg.evaluate(() => [...document.querySelectorAll('form.form-ui-boxed .row')].map(row => {
    // solo le colonne AFFIANCATE alla prima: una colonna andata a capo (col-sm-6 di tre) non è disallineata
    const tutte = [...row.children].filter(c => /col-/.test(c.className) && c.getClientRects().length)
    const t0 = tutte.length ? tutte[0].getBoundingClientRect().top : 0
    const cols = tutte.filter(c => Math.abs(c.getBoundingClientRect().top - t0) < 2)
    if (cols.length < 2) return null
    const tops = cols.map(c => { const box = c.querySelector('.form-group-boxed > .form-control, .form-group-boxed > .input-group, .form-group-boxed > .select-wrapper > .form-control, .form-group-boxed > .input-upload > .input-group, .input-group-otp, .form-boxed-row, .container-switch, .box-rack'); return box ? Math.round(box.getBoundingClientRect().top) : null })
    const ids = cols.map(c => (c.querySelector('input,select,textarea') || {}).id)
    return { ids, tops }
  }).filter(Boolean))
  for (const x of r) { const t = x.tops.filter(v => v !== null); const ok = Math.max(...t) - Math.min(...t) <= 1; if (!ok) male++; console.log(w, ok ? 'ok ' : 'NO ', x.ids.join(' | '), x.tops.join(' / ')) }
  await pg.close()
}
console.log(male ? male + ' righe disallineate' : 'tutte allineate'); await b.close()
