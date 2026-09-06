// Il `.note` dentro `.list-file li a` e il `.tag` della cella 6 di [7] Liste.
//
// PERCHE' ESISTE. `list-item family=file` di Figma veste il Meta con
// `body/small/regular` (14/20) e lo colora `color/neutral/10`; il kit ha
// `.note.fs-extrasmall` DENTRO l'`a`, quindi eredita il colore del link.
// Le due cose vanno misurate, non dedotte dal CSS: `.note` non dichiara
// nessun colore, ma l'assenza di una regola non e' la resa.
//
// USO: node scratchpad/sonda-liste-note.mjs
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { writeFileSync, rmSync } from 'node:fs'
import { preparaPagina, attendiImmagini } from '../tools/gate/eager.mjs'
import { trovaChromium } from '../tools/gate/chromium.mjs'

const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8213
const LARGHEZZE = [414, 1334]

const slug = '__sonda_liste_note.html'
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), '/pages/ui-elements-form.shtml', slug], { cwd: ROOT })

const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })

const out = {}
try {
  for (const w of LARGHEZZE) {
    const ctx = await b.newContext({ viewport: { width: w, height: 1000 }, deviceScaleFactor: 1 })
    const pg = await ctx.newPage()
    await preparaPagina(pg)
    await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle' })
    await attendiImmagini(pg)
    out[w] = await pg.evaluate(() => {
      const pill = [...document.querySelectorAll('.main-pills')].find(p => {
        const h = p.querySelector('h3.area-heading')
        return h && h.textContent.trim() === 'Liste'
      })
      if (!pill) return { errore: 'pillola Liste non trovata' }
      const g = (e) => {
        if (!e) return null
        const s = getComputedStyle(e), r = e.getBoundingClientRect()
        return {
          w: +r.width.toFixed(2), h: +r.height.toFixed(2),
          fs: s.fontSize, lh: s.lineHeight, ls: s.letterSpacing,
          col: s.color, weight: s.fontWeight, disp: s.display,
          mar: [s.marginTop, s.marginRight, s.marginBottom, s.marginLeft].map(v => parseFloat(v)),
          pad: [s.paddingTop, s.paddingRight, s.paddingBottom, s.paddingLeft].map(v => parseFloat(v)),
          t: e.textContent.trim().replace(/\s+/g, ' ').slice(0, 60),
        }
      }
      const r = {}
      const uls = pill.querySelectorAll('ul.list-file')
      r.aBlu = g(uls[0].querySelector('li a'))
      r.noteBlu = g(uls[0].querySelector('li a .note'))
      r.aNero = g(uls[1].querySelector('li a'))
      r.noteNero = g(uls[1].querySelector('li a .note'))
      r.h3 = g(pill.querySelector('h3.area-heading'))
      r.h4 = [...pill.querySelectorAll('h4.area-heading')].map(g)
      const rack = [...pill.querySelectorAll('.box-rack.flex')][1]
      r.tag = rack ? g(rack.querySelector('.tag')) : null
      r.tagIcona = rack ? g(rack.querySelector('.tag .icon')) : null
      r.tagImg = rack ? g(rack.querySelector('.tag .icon img')) : null
      r.tagTesto = rack ? (() => {
        const t = rack.querySelector('.tag')
        if (!t) return null
        const rng = document.createRange()
        rng.selectNodeContents(t)
        return { testo: t.textContent.trim().replace(/\s+/g, ' ') }
      })() : null
      return r
    })
    await ctx.close()
  }
} finally {
  await b.close()
  srv.kill()
  try { rmSync(join(KIT, slug)) } catch {}
}
writeFileSync(join(ROOT, 'scratchpad', 'uiform-p7-note.json'), JSON.stringify(out, null, 1))
console.log(JSON.stringify(out, null, 1))
