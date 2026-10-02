// Scatti per il confronto di ogni sezione dell'artefatto: la stessa sezione col KIT HTML (classi -boxed tolte,
// form-boxed.css/js e proposte spenti) e con la nuova UI. Serve modulo/ su :8091 (python3 -m http.server 8091 -d modulo).
//   node confronto-sezioni.mjs [larghezza=1024]
import { createRequire } from 'module'
import { join } from 'path'
import { trovaChromium } from '../../tools/gate/chromium.mjs'
const require = createRequire(join(process.env.NODE_PATH || '', 'x')); const { chromium } = require('playwright')
import fs from 'fs'
const W = +(process.argv[2] || 1024), OUT = new URL('./scatti/confronto/', import.meta.url).pathname
fs.mkdirSync(OUT, { recursive: true })
const src = fs.readFileSync(new URL('./modulo/prova.html', import.meta.url), 'utf8')
const kit = src.replace(/<link[^>]*(form-boxed|proposta)[^>]*>/g, '').replace(/<script src="assets-da\/core\/js\/form-boxed\.js"[^>]*><\/script>/, '')
  .replace(/class="([^"]*)"/g, (m, c) => 'class="' + c.split(/\s+/).filter(x => !/boxed/.test(x)).join(' ') + '"')
fs.writeFileSync(new URL('./modulo/__kit.html', import.meta.url), kit)
const b = await chromium.launch({ executablePath: trovaChromium() })
try {
  for (const [nome, file] of [['kit', '__kit.html'], ['nuova', 'prova.html']]) {
    const pg = await b.newPage({ viewport: { width: W, height: 900 }, deviceScaleFactor: 1 })
    await pg.goto('http://localhost:8091/' + file, { waitUntil: 'networkidle' })
    await pg.addStyleTag({ content: '.fascia-prova,.back-to-top{display:none!important} *{animation:none!important;transition:none!important}' })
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
} finally { await b.close(); fs.unlinkSync(new URL('./modulo/__kit.html', import.meta.url)) }
