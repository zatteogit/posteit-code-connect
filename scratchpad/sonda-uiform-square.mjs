// La pillola [1] «Square controls» di `ui-elements-form`, dal DOM RENDERIZZATO.
//
// PERCHE' ESISTE. E' la seconda delle dodici pillole a essere composta, e la
// PRIMA a un solo `.main-pills-wrap`: verifica il modello FUSO di `main-pills`
// (padding sul wrap, raggio e fondo sul contenitore in un nodo solo), che le
// altre undici useranno — il popover aveva verificato l'eccezione a due wrap.
//
// Misura ogni livello della gerarchia, cosi' che il modello Figma si scriva
// contro i numeri e non contro il markup: nel kit `.row` porta `margin: 0 -12`
// (o -8 con `gx-3`) e ogni `col-*` restituisce il gutter col proprio padding,
// e i due lati non hanno lo stesso albero.
//
// USO: node scratchpad/sonda-uiform-square.mjs
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { writeFileSync, rmSync } from 'node:fs'
import { preparaPagina, attendiImmagini } from '../tools/gate/eager.mjs'
import { trovaChromium } from '../tools/gate/chromium.mjs'

const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8203
const LARGHEZZE = [414, 768, 1024, 1334]

const slug = '__sonda_square.html'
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
      // la pillola e' quella il cui h3 dice «Square controls»
      const pill = [...main.children].find(p => {
        const h = p.querySelector('h3')
        return h && h.textContent.trim() === 'Square controls'
      })
      const box = e => { const r = e.getBoundingClientRect(); return { x: r2(r.x), y: r2(r.y), w: r2(r.width), h: r2(r.height) } }
      const cs = e => {
        const s = getComputedStyle(e)
        return { pad: [s.paddingTop, s.paddingRight, s.paddingBottom, s.paddingLeft].map(parseFloat),
                 mar: [s.marginTop, s.marginRight, s.marginBottom, s.marginLeft].map(parseFloat),
                 bw: [s.borderTopWidth, s.borderRightWidth, s.borderBottomWidth, s.borderLeftWidth].map(parseFloat),
                 bc: s.borderTopColor, bg: s.backgroundColor, rad: s.borderRadius,
                 disp: s.display, ff: s.flexDirection, fw: s.flexWrap, ai: s.alignItems, jc: s.justifyContent,
                 fs: s.fontSize, lh: s.lineHeight, weight: s.fontWeight, col: s.color, ta: s.textAlign }
      }
      const n = (e, etichetta) => ({ e: etichetta, cls: e.className, ...box(e), ...cs(e) })

      const wrap = pill.querySelector('.main-pills-wrap')
      const righe = [...wrap.querySelectorAll(':scope > .row, :scope > form > fieldset > .row')]
      const sq = [...pill.querySelectorAll('.square-control')]
      const bottoni = [...pill.querySelectorAll('.square-control-button')]
      const icone = [...pill.querySelectorAll('.square-control-button-icon')]
      const img0 = pill.querySelector('.square-control-button-icon img')
      const label = [...pill.querySelectorAll('.square-control-button-label')]
      const inp = pill.querySelector('.square-control input')
      const lab0 = pill.querySelector('.square-control-label')

      return {
        pill: n(pill, '.main-pills'),
        wrap: n(wrap, '.main-pills-wrap'),
        form: n(pill.querySelector('form'), 'form'),
        fieldset: n(pill.querySelector('fieldset'), 'fieldset'),
        righe: righe.map((r, i) => ({ ...n(r, `row[${i}]`),
          celle: [...r.children].map(c => n(c, c.className)),
          rowInterna: r.querySelector(':scope > .col-sm-12 > .row, :scope > div > .row')
            ? n(r.querySelector(':scope > div > .row'), 'row interna') : null })),
        h3: n(pill.querySelector('h3'), 'h3.area-heading.mt-0'),
        h4: n(pill.querySelector('h4'), 'h4.area-heading'),
        boxEdit: [...pill.querySelectorAll('.box-editable-area')].map((e, i) => n(e, `box-editable-area[${i}]`)),
        square: sq.map((e, i) => n(e, `square-control[${i}]`)),
        bottoni: bottoni.map((e, i) => ({ ...n(e, `square-control-button[${i}]`), ratio: e.classList.contains('ratio-2-1') })),
        icona0: icone[0] ? n(icone[0], 'icon') : null,
        img0: img0 ? { ...box(img0), nat: [img0.naturalWidth, img0.naturalHeight], src: img0.getAttribute('src') } : null,
        label0: label[0] ? n(label[0], 'label') : null,
        labelAll: label.map(e => ({ t: e.textContent.trim(), ...box(e) })),
        input0: inp ? { ...box(inp), ...cs(inp), tipo: inp.type, op: getComputedStyle(inp).opacity,
                        pos: getComputedStyle(inp).position } : null,
        lab0: lab0 ? n(lab0, '.square-control-label') : null,
        nSquare: sq.length
      }
    })
    await pg.close()
  }
} finally {
  await b.close(); srv.kill()
  try { rmSync(join(KIT, slug)) } catch {}
}
writeFileSync(join(ROOT, 'scratchpad', 'uiform-p1.json'), JSON.stringify(out, null, 1) + '\n')
console.log(JSON.stringify(Object.fromEntries(Object.entries(out).map(([L, v]) =>
  [L, { pill: v.pill.h, wrap: [v.wrap.w, v.wrap.h], nSquare: v.nSquare,
        righe: v.righe.map(r => [r.w, r.h]) }])), null, 1))
