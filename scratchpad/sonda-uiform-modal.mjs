// La pillola [3] «GenericForm - Modals» di `ui-elements-form`, dal DOM RENDERIZZATO.
//
// PERCHE' ESISTE. E' la quarta delle dodici a essere composta, ed e' la piu'
// piccola: tre righe, di cui l'ultima e' un `.btn-container` con due bottoni.
// I due `.modal` dell'include sono FRATELLI del `.main-pills-wrap`, non figli,
// e al primo paint non rendono (`.modal.fade` senza `.in` → display:none):
// la sonda li misura lo stesso, cosi' l'assenza e' una MISURA e non un'ipotesi.
//
// ⚠ Il titolo della pillola e' un `h2`, non un `h3` come in «Square controls»:
// il selettore per contenuto va scritto sul tag giusto, altrimenti la ricerca
// risponde `undefined` senza fallire.
//
// USO: node scratchpad/sonda-uiform-modal.mjs
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { writeFileSync, rmSync } from 'node:fs'
import { preparaPagina, attendiImmagini } from '../tools/gate/eager.mjs'
import { trovaChromium } from '../tools/gate/chromium.mjs'

const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8205
const LARGHEZZE = [414, 768, 1024, 1334]

const slug = '__sonda_modal.html'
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
        const h = p.querySelector('h2')
        return h && h.textContent.trim() === 'GenericForm - Modals'
      })
      const box = e => { const r = e.getBoundingClientRect(); return { x: r2(r.x), y: r2(r.y), w: r2(r.width), h: r2(r.height) } }
      const cs = e => {
        const s = getComputedStyle(e)
        return { pad: [s.paddingTop, s.paddingRight, s.paddingBottom, s.paddingLeft].map(parseFloat),
                 mar: [s.marginTop, s.marginRight, s.marginBottom, s.marginLeft].map(parseFloat),
                 bw: [s.borderTopWidth, s.borderRightWidth, s.borderBottomWidth, s.borderLeftWidth].map(parseFloat),
                 bg: s.backgroundColor, rad: s.borderRadius, disp: s.display,
                 fs: s.fontSize, lh: s.lineHeight, weight: s.fontWeight, col: s.color, ta: s.textAlign }
      }
      const n = (e, etichetta) => e ? ({ e: etichetta, cls: e.className, ...box(e), ...cs(e) }) : null

      const wrap = pill.querySelector('.main-pills-wrap')
      const righe = [...wrap.querySelectorAll(':scope > .row')]
      const btnc = pill.querySelector('.btn-container')
      const bottoni = btnc ? [...btnc.querySelectorAll('.btn')] : []
      // i due .modal: FRATELLI del wrap, non figli. Al primo paint non rendono.
      const modali = [...pill.querySelectorAll(':scope > .modal')]

      return {
        pill: n(pill, '.main-pills'),
        wrap: n(wrap, '.main-pills-wrap'),
        nFigliPill: pill.children.length,
        righe: righe.map((r, i) => ({ ...n(r, `row[${i}]`),
          celle: [...r.children].map(c => n(c, c.className)) })),
        h2: n(pill.querySelector('h2.area-heading'), 'h2.area-heading.mt-0'),
        h3: n(pill.querySelector('h3.area-heading'), 'h3.area-heading'),
        boxEdit: n(pill.querySelector('.box-editable-area'), '.box-editable-area.mb-4'),
        btnContainer: n(btnc, '.btn-container.my-2.clearfix'),
        bottoni: bottoni.map((e, i) => ({ ...n(e, `btn[${i}]`), testo: e.textContent.trim(),
          icona: (() => { const s = e.querySelector('.icon'); return s ? box(s) : null })(),
          svg: (() => { const s = e.querySelector('svg'); return s ? { ...box(s), fill: getComputedStyle(s).fill } : null })(),
          gapIcona: (() => { const s = e.querySelector('.icon'); return s ? getComputedStyle(s).marginRight : null })() })),
        modali: modali.map((m, i) => ({ ...n(m, `.modal[${i}]`),
          id: m.id, resa: m.getBoundingClientRect().height > 0 })),
        nModali: modali.length
      }
    })
    await pg.close()
  }
} finally {
  await b.close(); srv.kill()
  try { rmSync(join(KIT, slug)) } catch {}
}
writeFileSync(join(ROOT, 'scratchpad', 'uiform-p3.json'), JSON.stringify(out, null, 1) + '\n')
console.log(JSON.stringify(Object.fromEntries(Object.entries(out).map(([L, v]) =>
  [L, { pill: v.pill.h, wrap: [v.wrap.w, v.wrap.h], nFigliPill: v.nFigliPill,
        nModali: v.nModali, modaliRese: v.modali.filter(m => m.resa).length,
        righe: v.righe.map(r => [r.w, r.h]),
        bottoni: v.bottoni.map(x => [x.w, x.h, x.testo]) }])), null, 1))
