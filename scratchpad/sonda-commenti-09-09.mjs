// Le due misure kit-side del giro sui commenti del 09/09:
//  A) ui-elements-form — ogni <fieldset> del #main: legend, sr-only, resa
//  B) brand — i .slick-dots dei caroselli: x/larghezza contro il loro contenitore
// Protocollo del progetto: ssi_inline -> http.server -> preparaPagina (eager,
// niente scroll) -> attendiImmagini. Gli artefatti __*.html si ripuliscono nel finally.
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { rmSync, writeFileSync } from 'node:fs'
import { preparaPagina, attendiImmagini } from '../tools/gate/eager.mjs'
import { trovaChromium } from '../tools/gate/chromium.mjs'

const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8291
const pagine = { uiform: '/pages/ui-elements-form.shtml', brand: '/pages/posteit/brand.shtml' }
const slug = {}
for (const [k, p] of Object.entries(pagine)) {
  slug[k] = `__c0909_${k}.html`
  execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), p, slug[k]], { cwd: ROOT })
}
const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 900))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
const out = { fieldset: {}, dots: {} }
try {
  // A — fieldset
  for (const W of [414, 1334]) {
    const pg = await b.newPage({ viewport: { width: W, height: 1000 } })
    await preparaPagina(pg)
    await pg.goto(`http://localhost:${PORTA}/${slug.uiform}`, { waitUntil: 'networkidle', timeout: 90000 })
    await attendiImmagini(pg)
    out.fieldset[W] = await pg.evaluate(() => {
      const n = x => Math.round(x * 100) / 100
      return [...document.querySelectorAll('main fieldset')].map((fs, i) => {
        const r = fs.getBoundingClientRect()
        let pill = fs.closest('.main-pills'); let tit = pill && pill.querySelector('h2')
        const lg = fs.querySelector(':scope > legend')
        const lr = lg && lg.getBoundingClientRect()
        return { i, pill: tit ? tit.textContent.trim().slice(0, 26) : '?', cls: fs.className,
          h: n(r.height), legend: lg ? { cls: lg.className, txt: lg.textContent.trim().slice(0, 24),
            w: n(lr.width), h: n(lr.height), disp: getComputedStyle(lg).display,
            pos: getComputedStyle(lg).position, clip: getComputedStyle(lg).clip } : null }
      })
    })
    await pg.close()
  }
  // B — dots di brand
  for (const W of [414, 768, 1024, 1334]) {
    const pg = await b.newPage({ viewport: { width: W, height: 1000 } })
    await preparaPagina(pg)
    await pg.goto(`http://localhost:${PORTA}/${slug.brand}`, { waitUntil: 'networkidle', timeout: 90000 })
    await attendiImmagini(pg)
    out.dots[W] = await pg.evaluate(() => {
      const n = x => Math.round(x * 100) / 100
      return [...document.querySelectorAll('.slick-dots')].map(ul => {
        const r = ul.getBoundingClientRect()
        const sl = ul.closest('.slick-slider'); const sr = sl && sl.getBoundingClientRect()
        const row = ul.closest('.row'); const rr = row && row.getBoundingClientRect()
        const li = [...ul.querySelectorAll('li')].map(l => { const b2 = l.getBoundingClientRect(); const bt = l.querySelector('button'); const br = bt && bt.getBoundingClientRect(); return { x: n(b2.x), w: n(b2.width), bw: br ? n(br.width) : null, bh: br ? n(br.height) : null, att: l.className } })
        const cs = getComputedStyle(ul)
        return { x: n(r.x), w: n(r.width), y: n(r.y), pos: cs.position, ta: cs.textAlign,
          slider: sr ? { x: n(sr.x), w: n(sr.width) } : null, row: rr ? { x: n(rr.x), w: n(rr.width) } : null,
          li: li.length, primi: li.slice(0, 4) }
      })
    })
    await pg.close()
  }
} finally {
  await b.close(); srv.kill()
  for (const s of Object.values(slug)) { try { rmSync(join(KIT, s)) } catch {} }
}
writeFileSync(join(ROOT, 'scratchpad', 'commenti-09-09-kit.json'), JSON.stringify(out, null, 1))
console.log(JSON.stringify(out.dots, null, 1).slice(0, 3000))
