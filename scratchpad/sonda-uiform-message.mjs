// La pillola [8] «Message» di `ui-elements-form`, dal DOM RENDERIZZATO.
//
// PERCHE' ESISTE. E' la pillola in cui `.box-messages` compare in TUTTE le sue
// forme — large, medium, small (con e senza `.box-advice`) e `standing` — piu' i
// quattro stati semantici. Le tre misure non condividono ne' padding ne'
// struttura: la large ha `box-heading` + `box-body` + un bottone di chiusura, la
// medium ha una `.row` Bootstrap dentro il body, la small e' un'icona quadrata
// accanto a un `<p>`.
//
// Misura ogni box separatamente, e dentro ogni box i suoi pezzi: un totale non
// dice quale delle dieci scatole sia sbagliata.
//
// USO: node scratchpad/sonda-uiform-message.mjs
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { writeFileSync, rmSync } from 'node:fs'
import { preparaPagina, attendiImmagini } from '../tools/gate/eager.mjs'
import { trovaChromium } from '../tools/gate/chromium.mjs'

const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8219
const LARGHEZZE = [414, 768, 1024, 1334]

const slug = '__sonda_message.html'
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
        return h && h.textContent.trim() === 'GenericForm - Message'
      })
      const box = e => { const r = e.getBoundingClientRect(); return { x: r2(r.x), y: r2(r.y), w: r2(r.width), h: r2(r.height) } }
      const cs = e => {
        const s = getComputedStyle(e)
        return { pad: [s.paddingTop, s.paddingRight, s.paddingBottom, s.paddingLeft].map(parseFloat),
                 mar: [s.marginTop, s.marginRight, s.marginBottom, s.marginLeft].map(parseFloat),
                 bw: [s.borderTopWidth, s.borderRightWidth, s.borderBottomWidth, s.borderLeftWidth].map(parseFloat),
                 bc: s.borderTopColor, bg: s.backgroundColor, rad: s.borderRadius, disp: s.display,
                 ff: s.flexDirection, jc: s.justifyContent, ai: s.alignItems, pos: s.position,
                 fs: s.fontSize, lh: s.lineHeight, weight: s.fontWeight, col: s.color, ls: s.letterSpacing,
                 minH: s.minHeight, ovf: s.overflow }
      }
      const n = (e, et) => e ? ({ e: et, cls: e.className, tag: e.tagName, ...box(e), ...cs(e) }) : null

      const dettaglioBox = (bx, i) => {
        const heading = bx.querySelector(':scope > .box-heading')
        const body = bx.querySelector(':scope > .box-body')
        const close = bx.querySelector(':scope > button.close')
        const iconaH = heading && heading.querySelector('.icon')
        const iconaB = body && body.querySelector(':scope > .icon, :scope > .row > .icon')
        const btnc = bx.querySelector('.btn-container')
        return { i, ...n(bx, '.' + bx.className),
          heading: heading ? { ...n(heading, '.box-heading'),
            h3: (() => { const x = heading.querySelector('h3'); return x ? { t: x.textContent.trim().slice(0, 30), ...n(x, 'h3') } : null })(),
            icona: iconaH ? { ...n(iconaH, '.' + iconaH.className), svg: (() => { const s = iconaH.querySelector('svg'); return s ? box(s) : null })() } : null } : null,
          body: body ? { ...n(body, '.box-body'),
            figli: [...body.children].map(c => n(c, c.tagName + '.' + c.className)),
            icona: iconaB ? { ...n(iconaB, '.' + iconaB.className), svg: (() => { const s = iconaB.querySelector('svg'); return s ? box(s) : null })() } : null,
            p: [...body.querySelectorAll('p')].map(p => ({ t: p.textContent.trim().slice(0, 34), ...box(p), ...cs(p) })),
            ul: (() => { const u = body.querySelector('ul'); return u ? { ...n(u, 'ul'), voci: [...u.children].map(li => ({ t: li.textContent.trim().slice(0, 24), ...box(li), ...cs(li) })) } : null })(),
            righe: [...body.querySelectorAll(':scope > .row')].map(r => ({ ...n(r, '.row'),
              celle: [...r.children].map(c => n(c, c.tagName + '.' + c.className)) })) } : null,
          close: close ? { ...n(close, 'button.close'), icona: (() => { const x = close.querySelector('.icon'); return x ? { ...box(x), ...cs(x) } : null })(),
            svg: (() => { const s = close.querySelector('svg'); return s ? box(s) : null })() } : null,
          btnContainer: btnc ? { ...n(btnc, '.' + btnc.className),
            bottoni: [...btnc.children].map(x => ({ t: x.textContent.trim().slice(0, 20), ...box(x), ...cs(x) })) } : null }
      }

      const wrap = pill.querySelector('.main-pills-wrap')
      const blocchi = [...wrap.children].map((b, i) => ({ i, ...n(b, b.tagName + '.' + b.className),
        celle: (() => { const r = b.querySelector(':scope > .row') || (b.classList.contains('row') ? b : null)
          return r ? [...r.children].map((c, j) => ({ j, ...n(c, c.className),
            heading: (() => { const h = c.querySelector('h3.area-heading'); return h ? { t: h.textContent.trim(), ...n(h, 'h3') } : null })(),
            editable: (() => { const x = c.querySelector('.box-editable-area'); return x ? n(x, '.box-editable-area') : null })(),
            box: [...c.querySelectorAll(':scope > [role=alert]')].map(dettaglioBox) })) : null })() }))

      return { pill: n(pill, '.main-pills'), wrap: n(wrap, '.main-pills-wrap'),
        h2: n(pill.querySelector('h2.area-heading'), 'h2'), nBlocchi: wrap.children.length, blocchi }
    })
    await pg.close()
  }
} finally {
  await b.close(); srv.kill()
  try { rmSync(join(KIT, slug)) } catch {}
}
writeFileSync(join(ROOT, 'scratchpad', 'uiform-p8.json'), JSON.stringify(out, null, 1) + '\n')
console.log(JSON.stringify(Object.fromEntries(Object.entries(out).map(([L, v]) =>
  [L, { pill: v.pill.h, wrap: [v.wrap.w, v.wrap.h], nBlocchi: v.nBlocchi,
        blocchi: v.blocchi.map(b => [b.tag + '.' + String(b.cls).slice(0, 14), b.w, b.h,
          (b.celle || []).map(c => String(c.cls).slice(0, 12) + ':' + c.h + (c.box.length ? '[' + c.box.map(x => x.h).join(',') + ']' : ''))]) }])), null, 1))
