// Sonda una-tantum: il min-height che `doEqualize` scrive su `posteid` dipende
// dal CARICAMENTO DEI FONT? Se a cache calda scrive 375 invece di 369, allora
// 369 e' un artefatto del nostro ambiente e non «cio' che il kit rende».
// Protocollo: due `goto` nello STESSO contesto (2° = cache calda), piu' un
// terzo giro in cui si aspetta `document.fonts.ready` PRIMA di lasciar girare
// gli script del kit (i font gia' pronti = il caso limite opposto).
import { execFileSync, spawn } from 'node:child_process'
import { chromium } from 'playwright-core'
import { join } from 'node:path'
import { INIT_EAGER, attendiImmagini, serviSegnaposto } from './../tools/gate/eager.mjs'
import { trovaChromium } from './../tools/gate/chromium.mjs'

const ROOT = new URL('..', import.meta.url).pathname
const PORTA = 8231
const SLUG = '__sonda_posteid_eq.html'
execFileSync('python3', [join(ROOT, 'tools/ssi_inline.py'),
  '/pages/posteit-area/iniziative/posteid/posteid.shtml', SLUG], { cwd: ROOT })
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: join(ROOT, 'kit_posteit_current'), stdio: 'ignore' })
await new Promise(r => setTimeout(r, 1200))
const URLP = `http://127.0.0.1:${PORTA}/${SLUG}`

const misura = async (pg) => pg.evaluate(() => {
  const c = [...document.querySelectorAll('.equalize-group .panel-cards')]
  return {
    fonts: document.fonts.status,
    carte: c.map(e => ({ h: +e.getBoundingClientRect().height.toFixed(2), min: e.style.minHeight })),
    riga: +document.querySelector('.equalize-group').getBoundingClientRect().height.toFixed(2),
    doc: +Math.max(...[...document.body.children].map(e => e.getBoundingClientRect().bottom)).toFixed(4),
  }
})

const br = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
const ctx = await br.newContext({ viewport: { width: 768, height: 1000 } })
await ctx.addInitScript(INIT_EAGER)
const out = {}
for (const giro of ['fredda', 'calda', 'calda-2']) {
  const pg = await ctx.newPage()
  await serviSegnaposto(pg)
  await pg.goto(URLP, { waitUntil: 'load' })
  await attendiImmagini(pg)
  await pg.evaluate(() => document.fonts.ready)
  await pg.waitForTimeout(1500)
  out[giro] = await misura(pg)
  await pg.close()
}
// caso limite: font gia' pronti, poi si RIESEGUE l'equalizzazione del kit
const pg = await ctx.newPage()
await serviSegnaposto(pg)
await pg.goto(URLP, { waitUntil: 'load' })
await attendiImmagini(pg)
await pg.evaluate(() => document.fonts.ready)
await pg.waitForTimeout(1000)
out['ri-equalizzata'] = await pg.evaluate(() => {
  window.equalize('.equalize-group-1 .panel-cards')
  const c = [...document.querySelectorAll('.equalize-group .panel-cards')]
  return { fonts: document.fonts.status,
    carte: c.map(e => ({ h: +e.getBoundingClientRect().height.toFixed(2), min: e.style.minHeight })),
    riga: +document.querySelector('.equalize-group').getBoundingClientRect().height.toFixed(2),
    doc: +Math.max(...[...document.body.children].map(e => e.getBoundingClientRect().bottom)).toFixed(4) }
})
await pg.close()
await br.close(); srv.kill()
console.log(JSON.stringify(out, null, 1))
