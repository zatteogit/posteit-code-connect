// La pillola [6] «Summary» di `ui-elements-form`, dal DOM RENDERIZZATO.
//
// PERCHE' ESISTE. E' l'unica delle dodici in cui `.box-summary` compare in
// QUATTRO forme diverse — nuda, `.box-receipt`, `.box-rack.box-grey`,
// `.box-rack.box-cyan.box-bg.bg-config-01` con un `.box-wrap` che porta un
// `background-image` — e le quattro non condividono ne' padding ne' fondo.
// Misura ogni cella separatamente, e dentro le celle ogni `.form-group`: la
// riga `.row` interna e' Bootstrap, quindi il numero della cella si CALCOLA
// dalla riga e un totale non dice quale colonna sia sbagliata.
//
// USO: node scratchpad/sonda-uiform-summary.mjs
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { writeFileSync, rmSync } from 'node:fs'
import { preparaPagina, attendiImmagini } from '../tools/gate/eager.mjs'
import { trovaChromium } from '../tools/gate/chromium.mjs'

const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8217
const LARGHEZZE = [414, 768, 1024, 1334]

const slug = '__sonda_summary.html'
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
        const h = p.querySelector('h2.area-heading')
        return h && h.textContent.trim() === 'GenericForm - Summary'
      })
      const box = e => { const r = e.getBoundingClientRect(); return { x: r2(r.x), y: r2(r.y), w: r2(r.width), h: r2(r.height) } }
      const cs = e => {
        const s = getComputedStyle(e)
        return { pad: [s.paddingTop, s.paddingRight, s.paddingBottom, s.paddingLeft].map(parseFloat),
                 mar: [s.marginTop, s.marginRight, s.marginBottom, s.marginLeft].map(parseFloat),
                 bw: [s.borderTopWidth, s.borderRightWidth, s.borderBottomWidth, s.borderLeftWidth].map(parseFloat),
                 bc: s.borderTopColor, bg: s.backgroundColor, bgImg: s.backgroundImage,
                 bgPos: s.backgroundPosition, bgSize: s.backgroundSize,
                 rad: s.borderRadius, disp: s.display, ff: s.flexDirection, jc: s.justifyContent, ai: s.alignItems,
                 fs: s.fontSize, lh: s.lineHeight, weight: s.fontWeight, col: s.color, ls: s.letterSpacing, minH: s.minHeight }
      }
      const n = (e, et) => e ? ({ e: et, cls: e.className, tag: e.tagName, ...box(e), ...cs(e) }) : null

      // ogni .form-group con label e valore
      const fg = (g, i) => {
        const lab = g.querySelector('.label-like')
        const val = g.querySelector('.form-control-static')
        const a = g.querySelector('a')
        return { i, ...n(g, '.form-group'),
          label: lab ? { t: lab.textContent.trim(), ...box(lab), ...cs(lab) } : null,
          valore: val ? { t: val.textContent.trim().slice(0, 60), ...box(val), ...cs(val) } : null,
          link: a ? { ...box(a), ...cs(a) } : null }
      }

      const wrap = pill.querySelector('.main-pills-wrap')
      const fs = pill.querySelector('fieldset')
      const row = fs.querySelector(':scope > .row')
      const celle = [...row.children]

      const dettaglio = (cel, i) => {
        const d = { i, ...n(cel, 'cella[' + i + ']'),
          figli: [...cel.children].map(c => n(c, c.tagName + '.' + c.className)) }
        const bs = cel.querySelector('.box-summary')
        if (bs) {
          d.boxSummary = { ...n(bs, '.' + bs.className),
            wrap: (() => { const x = bs.querySelector('.box-wrap'); return x ? n(x, '.box-wrap') : null })(),
            body: (() => { const x = bs.querySelector('.box-body'); return x ? n(x, '.box-body') : null })(),
            righe: [...bs.querySelectorAll('.box-body > .row')].map(r => ({ ...n(r, '.row.' + r.className),
              colonne: [...r.children].map(c => ({ ...n(c, c.className),
                gruppi: [...c.querySelectorAll(':scope > .form-group')].map(fg) })) })),
            hr: [...bs.querySelectorAll('hr')].map(h => n(h, 'hr')),
            flex: [...bs.querySelectorAll('.box-body .flex')].map(f => ({ ...n(f, '.' + f.className),
              voci: [...f.children].map(v => ({ t: v.textContent.trim(), ...box(v), ...cs(v) })) })),
            h4: (() => { const x = bs.querySelector('h4'); return x ? { t: x.textContent.trim(), ...n(x, 'h4') } : null })(),
            nota: (() => { const x = bs.querySelector('.note'); return x ? { t: x.textContent.trim().slice(0, 50), ...n(x, '.note') } : null })(),
          }
        }
        const bea = cel.querySelector ? cel.querySelector('.box-editable-area') : null
        if (bea) d.editable = { ...n(bea, '.box-editable-area'),
          h3: (() => { const x = bea.querySelector('h3'); return x ? { t: x.textContent.trim(), ...n(x, 'h3') } : null })() }
        return d
      }

      return {
        pill: n(pill, '.main-pills'), wrap: n(wrap, '.main-pills-wrap'), fieldset: n(fs, 'fieldset'),
        row: n(row, '.row'), nCelle: celle.length,
        celle: celle.map(dettaglio),
        h2: n(pill.querySelector('h2.area-heading'), 'h2'),
        rigaH2: n(pill.querySelector('.main-pills-wrap > .row'), '.row (h2)'),
      }
    })
    await pg.close()
  }
} finally {
  await b.close(); srv.kill()
  try { rmSync(join(KIT, slug)) } catch {}
}
writeFileSync(join(ROOT, 'scratchpad', 'uiform-p6.json'), JSON.stringify(out, null, 1) + '\n')
console.log(JSON.stringify(Object.fromEntries(Object.entries(out).map(([L, v]) =>
  [L, { pill: v.pill.h, wrap: [v.wrap.w, v.wrap.h], fieldset: v.fieldset.h, riga: v.row.h, nCelle: v.nCelle,
        celle: v.celle.map(c => [c.tag + '.' + String(c.cls).slice(0, 22), c.w, c.h]) }])), null, 1))
