// La pillola [5] «Progress Bar» di `ui-elements-form`, dal DOM RENDERIZZATO.
//
// PERCHE' ESISTE. E' la terza delle dodici pillole a essere composta, e la
// seconda a un solo `.main-pills-wrap` (modello FUSO di `main-pills`). Ha una
// forma che le prime due non avevano: OTTO `.progress` sovrapposte, in cui il
// colore di ogni barra e' scritto INLINE — quindi editoriale per istanza, non
// una variante — e la larghezza e' una percentuale, che in Figma non e' un
// carrier legabile.
//
// Misura ogni livello, cosi' che il modello si scriva contro i numeri e non
// contro il markup.
//
// USO: node scratchpad/sonda-uiform-bar.mjs
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { writeFileSync, rmSync } from 'node:fs'
import { preparaPagina, attendiImmagini } from '../tools/gate/eager.mjs'
import { trovaChromium } from '../tools/gate/chromium.mjs'

const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8204
const LARGHEZZE = [414, 768, 1024, 1334]

const slug = '__sonda_bar.html'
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
        return h && h.textContent.trim() === 'Progress Bar'
      })
      const box = e => { const r = e.getBoundingClientRect(); return { x: r2(r.x), y: r2(r.y), w: r2(r.width), h: r2(r.height) } }
      const cs = e => {
        const s = getComputedStyle(e)
        return { pad: [s.paddingTop, s.paddingRight, s.paddingBottom, s.paddingLeft].map(parseFloat),
                 mar: [s.marginTop, s.marginRight, s.marginBottom, s.marginLeft].map(parseFloat),
                 bw: [s.borderTopWidth, s.borderRightWidth, s.borderBottomWidth, s.borderLeftWidth].map(parseFloat),
                 bc: s.borderTopColor, bg: s.backgroundColor, rad: s.borderRadius,
                 disp: s.display, pos: s.position, ovf: s.overflow, ff: s.flexDirection,
                 minW: s.minWidth, minH: s.minHeight, ti: s.textIndent, ws: s.whiteSpace,
                 fs: s.fontSize, lh: s.lineHeight, weight: s.fontWeight, col: s.color, ta: s.textAlign }
      }
      const n = (e, etichetta) => ({ e: etichetta, cls: e.className, ...box(e), ...cs(e) })

      const wrap = pill.querySelector('.main-pills-wrap')
      const fs = pill.querySelector('fieldset')
      const righe = [...fs.querySelectorAll(':scope > .row')]
      const progress = [...pill.querySelectorAll('.progress')]

      return {
        pill: n(pill, '.main-pills'),
        wrap: n(wrap, '.main-pills-wrap'),
        haForm: !!pill.querySelector('form'),
        fieldset: n(fs, 'fieldset'),
        legend: (() => { const l = fs.querySelector('legend'); return l ? n(l, 'legend.sr-only') : null })(),
        righe: righe.map((r, i) => ({ ...n(r, `row[${i}]`),
          celle: [...r.children].map(c => n(c, c.className)) })),
        h3: n(pill.querySelector('h3'), 'h3.area-heading.mt-0'),
        boxEdit: [...pill.querySelectorAll('.box-editable-area')].map((e, i) => n(e, `box-editable-area[${i}]`)),
        progress: progress.map((p, i) => ({
          ...n(p, `progress[${i}]`),
          barre: [...p.children].map((bar, j) => ({
            ...n(bar, `bar[${j}]`),
            testo: bar.textContent.trim(),
            styleInline: bar.getAttribute('style'),
            extra: bar.classList.contains('progress-bar-extra')
          }))
        })),
        nProgress: progress.length
      }
    })
    await pg.close()
  }
} finally {
  await b.close(); srv.kill()
  try { rmSync(join(KIT, slug)) } catch {}
}
writeFileSync(join(ROOT, 'scratchpad', 'uiform-p5.json'), JSON.stringify(out, null, 1) + '\n')
console.log(JSON.stringify(Object.fromEntries(Object.entries(out).map(([L, v]) =>
  [L, { pill: v.pill.h, wrap: [v.wrap.w, v.wrap.h], nProgress: v.nProgress,
        righe: v.righe.map(r => [r.w, r.h]),
        progress: v.progress.map(p => [p.w, p.h, p.barre.length]) }])), null, 1))
