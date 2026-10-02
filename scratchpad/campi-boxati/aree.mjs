import { createRequire } from 'node:module'; import { join } from 'node:path'
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs'
const require = createRequire(join(process.env.NODE_PATH, 'x')); const { chromium } = require('playwright')
const b = await chromium.launch({ executablePath: trovaChromium() })
for (const w of [390, 1280]) {
  const pg = await (await b.newContext({ viewport: { width: w, height: 900 } })).newPage()
  await pg.goto('http://localhost:8091/prova.html', { waitUntil: 'networkidle' })
  await pg.fill('#comune', 'Rieti'); await pg.locator('#comune').blur(); await pg.waitForTimeout(400)
  const casi = [['×comune', '#comune ~ .input-group-addon button', 'svg'], ['calendario', '[data-apri-calendario]', 'svg'], ['Applica', '[data-codice-sconto] , .btn-addon-text', null], ['Mostra', '[data-mostra-password]', null], ['× messaggio', '.box-messages-dismiss', 'svg'],
    ['radio F', '#sesso-f', 'label'], ['radio M', '#sesso-m', 'label'], ['check 1', '#consenso-condizioni', 'label'], ['check 2', '#consenso-offerte', 'label'], ['switch 1', '#notifiche-app', 'lever'], ['switch 2', '#notifiche-email', 'lever']]
  const out = []
  for (const [nome, sel, vis] of casi) {
    await pg.evaluate(s => { const e = document.querySelector(s); e && e.scrollIntoView({ block: 'center' }) }, sel); await pg.waitForTimeout(80)
    out.push(nome.padEnd(12) + await pg.evaluate(([sel, vis]) => {
      const el = document.querySelector(sel); if (!el) return 'non trovato'
      let v = el
      if (vis === 'svg') v = el.querySelector('svg') || el
      if (vis === 'label') v = document.querySelector(`label[for="${el.id}"]`)
      if (vis === 'lever') v = el.closest('label').querySelector('.lever')
      const r = v.getBoundingClientRect(); const cx = (vis === 'label' || vis === 'lever') ? r.left + 9 : r.left + r.width / 2, cy = r.top + r.height / 2
      const mio = e => e && (e === el || el.contains(e) || e.contains(el) && e.tagName === 'LABEL' && e.htmlFor === el.id || (e.tagName === 'LABEL' && e.htmlFor === el.id) || e.closest('label') === el.closest('label') && el.closest('label'))
      let tot = 0, ok = 0, altri = new Set()
      for (let dx = -23; dx <= 23; dx += 2) for (let dy = -23; dy <= 23; dy += 2) { tot++; const e = document.elementFromPoint(cx + dx, cy + dy); if (mio(e)) ok++; else if (e && e.matches('input,button,select,textarea,label,a')) altri.add(e.id || e.tagName) }
      // area effettiva: estensione verticale/orizzontale dei punti che colpiscono
      let top = 0, bot = 0; for (let d = 0; d < 60; d++) { if (mio(document.elementFromPoint(cx, cy - d))) top = d; else break } for (let d = 0; d < 60; d++) { if (mio(document.elementFromPoint(cx, cy + d))) bot = d; else break }
      return ' 48×48 coperto ' + Math.round(ok / tot * 100) + '%  alt.eff ' + (top + bot + 1) + (altri.size ? '  invade: ' + [...altri].join(',') : '')
    }, [sel, vis]))
  }
  console.log('== ' + w); out.forEach(x => console.log(x))
}
await b.close()
