// Dove il kit mette i puntini dei caroselli `slick-h-scroll` su brand e
// myposte-index: x del primo `li`, larghezza della `ul.slick-dots`, e la `x`
// del `.container` di riferimento — cioe' i tre numeri che servono a decidere
// se in Figma il contenitore dei dots debba essere largo quanto la riga.
//
// ⚠ Lo scroll e' vietato dal protocollo (`preparaPagina` + `attendiImmagini`),
// e i dots li scrive slick a runtime: si aspetta l'inizializzazione.
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { rmSync, writeFileSync } from 'node:fs'
import { preparaPagina, attendiImmagini } from '../tools/gate/eager.mjs'
import { trovaChromium } from '../tools/gate/chromium.mjs'

const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8293
const PAGINE = { brand: '/pages/posteit/brand.shtml', 'myposte-index': '/pages/posteit-area/private/myposte/index.shtml' }
const slugs = {}
for (const [k, p] of Object.entries(PAGINE)) { slugs[k] = `__dts_${k}.html`; execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), p, slugs[k]], { cwd: ROOT }) }
const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
const out = {}
try {
  for (const [k, slug] of Object.entries(slugs)) {
    out[k] = {}
    for (const W of [414, 768, 1024, 1334]) {
      const pg = await b.newPage({ viewport: { width: W, height: 1000 } })
      await preparaPagina(pg)
      await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 60000 })
      await attendiImmagini(pg)
      await pg.waitForTimeout(1200)  // slick inietta i dots
      out[k][W] = await pg.evaluate(() => {
        const n = x => Math.round(x * 100) / 100
        return [...document.querySelectorAll('ul.slick-dots')].map(ul => {
          const r = ul.getBoundingClientRect()
          const li = ul.querySelectorAll('li')
          const p = ul.closest('.slick-slider') || ul.parentElement
          const pr = p.getBoundingClientRect()
          const row = ul.closest('.row'); const rr = row && row.getBoundingClientRect()
          const cont = ul.closest('.container'); const cr = cont && cont.getBoundingClientRect()
          return { ulX: n(r.x), ulW: n(r.width), nLi: li.length,
                   primoX: li[0] ? n(li[0].getBoundingClientRect().x) : null,
                   centroUl: n(r.x + r.width / 2),
                   antenato: p.className.slice(0, 40), antX: n(pr.x), antW: n(pr.width),
                   rowX: rr ? n(rr.x) : null, rowW: rr ? n(rr.width) : null,
                   contX: cr ? n(cr.x) : null, contW: cr ? n(cr.width) : null,
                   pos: getComputedStyle(ul).position, ta: getComputedStyle(ul).textAlign }
        })
      })
      await pg.close()
    }
  }
} finally { await b.close(); srv.kill(); for (const s of Object.values(slugs)) { try { rmSync(join(KIT, s)) } catch {} } }
const dest = join(ROOT, 'scratchpad', 'dots-larghezza-kit.json')
writeFileSync(dest, JSON.stringify(out, null, 1))
console.log(JSON.stringify(out, null, 1))
