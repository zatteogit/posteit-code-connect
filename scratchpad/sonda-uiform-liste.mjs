// La pillola [7] «Liste» di `ui-elements-form`, dal DOM RENDERIZZATO.
//
// PERCHE' ESISTE. E' la piu' articolata delle quattro composte finora: un
// `fieldset` con UNA `.row` di nove celle `col-sm-12`, che alternano
// intestazioni `h4` e blocchi diversi (liste file, box-rack singoli, box-rack
// con bottone, e una griglia equalizzata di quattro box).
//
// Misura ogni cella separatamente, cosi' il modello Figma si scrive contro i
// numeri: le celle di una `.row` non hanno la stessa struttura, e un totale non
// dice quale sia sbagliata.
//
// USO: node scratchpad/sonda-uiform-liste.mjs
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { writeFileSync, rmSync } from 'node:fs'
import { preparaPagina, attendiImmagini } from '../tools/gate/eager.mjs'
import { trovaChromium } from '../tools/gate/chromium.mjs'

const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8209
const LARGHEZZE = [414, 768, 1024, 1334]

const slug = '__sonda_liste.html'
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), '/pages/ui-elements-form.shtml', slug], { cwd: ROOT })

const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })

const out = {}
try {
  for (const L of LARGHEZZE) {
    const pg = await b.newPage({ viewport: { width: L, height: 1000 }, deviceScaleFactor: 1 })
    await preparaPagina(pg)
    await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 60000 })
    const zero = await attendiImmagini(pg)
    if (zero.length) process.stderr.write(`⚠ ${L}: ${zero.length} immagini a 0x0\n`)
    await pg.addStyleTag({ content: '*,*::before,*::after{animation:none!important;transition:none!important}' })
    await pg.waitForTimeout(200)

    out[L] = await pg.evaluate(() => {
      const r2 = n => Math.round(n * 100) / 100
      const main = document.querySelector('#main')
      const pill = [...main.children].find(p => {
        const h = p.querySelector('h3')
        return h && h.textContent.trim() === 'Liste'
      })
      const box = e => { const r = e.getBoundingClientRect(); return { x: r2(r.x), y: r2(r.y), w: r2(r.width), h: r2(r.height) } }
      const cs = e => {
        const s = getComputedStyle(e)
        return { pad: [s.paddingTop, s.paddingRight, s.paddingBottom, s.paddingLeft].map(parseFloat),
                 mar: [s.marginTop, s.marginRight, s.marginBottom, s.marginLeft].map(parseFloat),
                 bw: [s.borderTopWidth, s.borderRightWidth, s.borderBottomWidth, s.borderLeftWidth].map(parseFloat),
                 bg: s.backgroundColor, rad: s.borderRadius, disp: s.display, ff: s.flexDirection,
                 fs: s.fontSize, lh: s.lineHeight, weight: s.fontWeight, col: s.color, minH: s.minHeight }
      }
      const n = (e, et) => e ? ({ e: et, cls: e.className, tag: e.tagName, ...box(e), ...cs(e) }) : null

      const wrap = pill.querySelector('.main-pills-wrap')
      const fs = pill.querySelector('fieldset')
      const row = fs.querySelector(':scope > .row')
      const celle = [...row.children]

      // dettaglio delle liste file e dei box-rack
      const dettaglio = (cel, i) => {
        const d = { i, ...n(cel, 'cella[' + i + ']'), figli: [...cel.children].map(c => n(c, c.tagName + '.' + c.className)) }
        const uls = [...cel.querySelectorAll('ul.list-file')]
        d.liste = uls.map(u => ({ ...n(u, 'ul.' + u.className),
          voci: [...u.children].map(li => ({ ...n(li, 'li.' + li.className),
            a: (() => { const a = li.querySelector('a'); return a ? { ...box(a), ...cs(a) } : null })(),
            nota: (() => { const s = li.querySelector('.note'); return s ? { ...box(s), ...cs(s) } : null })() })) }))
        d.boxRack = [...cel.querySelectorAll('.box-rack')].map(r => ({ ...n(r, '.' + r.className),
          body: (() => { const x = r.querySelector('.box-body'); return x ? n(x, '.box-body') : null })(),
          wraps: [...r.querySelectorAll('.box-wrap')].map(x => n(x, '.box-wrap')),
          btn: (() => { const x = r.querySelector('.btn'); return x ? { ...box(x), ...cs(x), t: x.textContent.trim() } : null })(),
          tag: (() => { const x = r.querySelector('.tag'); return x ? { ...box(x), ...cs(x) } : null })() }))
        return d
      }

      return {
        pill: n(pill, '.main-pills'), wrap: n(wrap, '.main-pills-wrap'), fieldset: n(fs, 'fieldset'),
        row: n(row, '.row'), nCelle: celle.length,
        celle: celle.map(dettaglio),
        h3: n(pill.querySelector('h3.area-heading'), 'h3'),
        h4: [...pill.querySelectorAll('h4.area-heading')].map((e, i) => ({ ...n(e, 'h4[' + i + ']'), t: e.textContent.trim() }))
      }
    })
    await pg.close()
  }
} finally {
  await b.close(); srv.kill()
  try { rmSync(join(KIT, slug)) } catch {}
}
writeFileSync(join(ROOT, 'scratchpad', 'uiform-p7.json'), JSON.stringify(out, null, 1) + '\n')
console.log(JSON.stringify(Object.fromEntries(Object.entries(out).map(([L, v]) =>
  [L, { pill: v.pill.h, wrap: [v.wrap.w, v.wrap.h], fieldset: v.fieldset.h, nCelle: v.nCelle,
        celle: v.celle.map(c => [c.w, c.h]) }])), null, 1))
