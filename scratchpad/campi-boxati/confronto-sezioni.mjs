// Scatti «nuova UI» per il confronto di ogni sezione dell'artefatto (nuova-1024-N.png, N = indice della .main-pills).
// Gli scatti «KIT HTML attuale» li fa confronto-kit-vero.mjs dalle pagine vere del kit: NON si ricavano più da questo
// markup togliendo le classi -boxed (mostrava pezzi e composizioni che il kit non ha).
// Serve modulo/ su :8091 (python3 -m http.server 8091 -d modulo).
//   node confronto-sezioni.mjs [larghezza=1024]
import { createRequire } from 'module'
import { join } from 'path'
import { trovaChromium } from '../../tools/gate/chromium.mjs'
const require = createRequire(join(process.env.NODE_PATH || '', 'x')); const { chromium } = require('playwright')
import fs from 'fs'
const W = +(process.argv[2] || 1024), OUT = new URL('./scatti/confronto/', import.meta.url).pathname
fs.mkdirSync(OUT, { recursive: true })
const b = await chromium.launch({ executablePath: trovaChromium() })
try {
  for (const [nome, file] of [['nuova', 'prova.html']]) {
    const pg = await b.newPage({ viewport: { width: W, height: 900 }, deviceScaleFactor: 1 })
    await pg.goto('http://localhost:8091/' + file, { waitUntil: 'networkidle' })
    await pg.addStyleTag({ content: '.fascia-prova,.back-to-top{display:none!important} *{animation:none!important;transition:none!important}' })
    // stati da mostrare nel confronto: «Altro periodo» aperto (Dal e Al), come lo vede chi lo sceglie
    if (nome === 'nuova') await pg.evaluate(() => { const r = document.querySelector('input[value=altro]'); if (r) { r.checked = true; r.dispatchEvent(new Event('change', { bubbles: true })) } })
    await pg.waitForTimeout(400)
    const sez = await pg.$$eval('.main-pills', l => l.map((e, i) => [i, e.offsetHeight > 0, (e.querySelector('h2') || {}).textContent]))
    for (const [i, vis, t] of sez) {
      if (!vis) continue
      const el = (await pg.$$('.main-pills'))[i]
      await el.scrollIntoViewIfNeeded()
      await el.screenshot({ path: `${OUT}${nome}-${W}-${i}.png` })
    }
    console.log(nome, JSON.stringify(sez))
    await pg.close()
  }
} finally { await b.close() }
