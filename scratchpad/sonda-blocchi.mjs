// Decompone una pagina del kit nei suoi blocchi `main > .content` alle quattro
// bande. E' il passo che il delta di pagina non sa fare: una schermata a Sigma 0
// puo' avere blocchi sbagliati che si annullano.
// USO: node scratchpad/sonda-blocchi.mjs <file-inline> [porta]
import { chromium } from 'playwright-core'
import { trovaChromium } from '../tools/gate/chromium.mjs'
import { INIT_EAGER, attendiImmagini } from '../tools/gate/eager.mjs'
import { spawn } from 'node:child_process'
import { join } from 'node:path'
const FILE = process.argv[2]
const PORTA = Number(process.argv[3] || 8211)
const ROOT = new URL('..', import.meta.url).pathname
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: join(ROOT, 'kit_posteit_current'), stdio: 'ignore' })
await new Promise(r => setTimeout(r, 900))
const b = await chromium.launch({ executablePath: trovaChromium() })
const out = {}
for (const w of [414, 768, 1024, 1334]) {
  const p = await b.newPage({ viewport: { width: w, height: 1000 } })
  await p.addInitScript(INIT_EAGER)
  await p.goto(`http://127.0.0.1:${PORTA}/${FILE}`, { waitUntil: 'networkidle' })
  await attendiImmagini(p)
  out[w] = await p.evaluate(() => {
    const R = n => ({ h: +n.getBoundingClientRect().height.toFixed(4), y: +n.getBoundingClientRect().top.toFixed(4) })
    const doc = [...document.body.children].reduce((a, n) => Math.max(a, n.getBoundingClientRect().bottom), 0)
    return {
      doc: +doc.toFixed(4),
      header: (() => { const h = document.querySelector('header, #header'); return h ? R(h) : null })(),
      footer: (() => { const h = document.querySelector('#footer, footer'); return h ? R(h) : null })(),
      blocchi: [...document.querySelectorAll('main > .content')].map((n, i) => ({
        i, cls: n.className, ...R(n),
        mt: getComputedStyle(n).marginTop, mb: getComputedStyle(n).marginBottom,
        conMargine: +(n.getBoundingClientRect().height + parseFloat(getComputedStyle(n).marginBottom)).toFixed(4)
      })),
      img: document.querySelectorAll('main img').length
    }
  })
  await p.close()
}
await b.close(); srv.kill()
console.log(JSON.stringify(out))
