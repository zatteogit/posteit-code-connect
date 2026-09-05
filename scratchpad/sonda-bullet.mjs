// Dov'e' e quanto e' grande il PALLINO di un <ul> senza classe.
// Il ::marker non sta nel layout: si campionano i pixel a dsf 4.
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { writeFileSync, rmSync } from 'node:fs'
import { preparaPagina, attendiImmagini } from '../tools/gate/eager.mjs'
import { trovaChromium } from '../tools/gate/chromium.mjs'
const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8221
const slug = '__sonda_bullet.html'
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), '/pages/ui-elements-form.shtml', slug], { cwd: ROOT })
const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
try {
  const pg = await b.newPage({ viewport: { width: 1334, height: 1000 }, deviceScaleFactor: 4 })
  await preparaPagina(pg)
  await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 60000 })
  await attendiImmagini(pg)
  // isola la seconda voce (una riga sola) del ul del box danger large e la seconda del standing
  const casi = await pg.evaluate(() => {
    const q = (sel, i) => document.querySelectorAll(sel)[i]
    const r = []
    const ulLarge = q('.box-messages-large.box-danger .box-body ul', 0)
    const ulStand = q('.box-messages-standing .box-body ul', 0)
    for (const [nome, sel] of [['large', '.box-messages-large.box-danger'], ['standing', '.box-messages-standing .box-body']]) {
      const body = document.querySelector(sel)
      const ul = body.querySelector('ul')
      const li = ul.children[1]
      const bb = body.getBoundingClientRect(), lb = li.getBoundingClientRect(), ub = ul.getBoundingClientRect()
      r.push({ nome, sel, bodyW: bb.width, ulDx: ub.x - bb.x, liDy: lb.y - bb.y, liH: lb.height,
               fs: getComputedStyle(li).fontSize, lh: getComputedStyle(li).lineHeight, col: getComputedStyle(li).color })
    }
    return r
  })
  const png = {}
  for (const c of casi) {
    const el = await pg.$(c.sel)
    const buf = await el.screenshot()
    writeFileSync(join(ROOT, 'scratchpad', `bullet-${c.nome}.png`), buf)
    png[c.nome] = c
  }
  console.log(JSON.stringify(png, null, 1))
} finally { await b.close(); srv.kill(); try { rmSync(join(KIT, slug)) } catch {} }
