// I DUE `.box-messages-medium` a DUE COLONNE del secondo fieldset di `Message`.
// Divergono da Figma a sm (+24 ciascuno) e a lg (+20 e +24) restando esatti a xs e md:
// una soglia dentro la colonna di testo, quindi si misurano le COLONNE, non il box.
import { writeFileSync, rmSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { preparaPagina, attendiImmagini } from '../tools/gate/eager.mjs'
import { trovaChromium } from '../tools/gate/chromium.mjs'
const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8233, LARG = [414, 768, 1024, 1334]
const RACCOGLI = () => {
  const r2 = n => Math.round(n * 100) / 100
  const h2 = [...document.querySelectorAll('.main-pills-wrap > .row h2.area-heading')]
    .find(h => h.textContent.trim() === 'GenericForm - Message')
  const fs = h2.closest('.main-pills-wrap').children[2]
  const box = [...fs.querySelectorAll('.box-messages-medium')].slice(0, 2)
  const walk = (n, d) => {
    const r = n.getBoundingClientRect(), s = getComputedStyle(n)
    return { cls: (n.tagName.toLowerCase() + '.' + String(n.className || '')).replace(/\s+/g, '.').slice(0, 52),
      w: r2(r.width), h: r2(r.height), x: r2(r.x),
      pad: [s.paddingTop, s.paddingRight, s.paddingBottom, s.paddingLeft].map(v => parseFloat(v)).join('/'),
      mar: [s.marginTop, s.marginRight, s.marginBottom, s.marginLeft].map(v => parseFloat(v)).join('/'),
      fs: r2(parseFloat(s.fontSize)), lh: s.lineHeight, disp: s.display, pos: s.position,
      f: d < 4 ? [...n.children].map(c => walk(c, d + 1)) : undefined }
  }
  return box.map(b => walk(b, 0))
}
const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
const slug = '__msgbox_uiform.html'
const out = {}
try {
  execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), '/pages/ui-elements-form.shtml', slug], { cwd: ROOT })
  for (const L of LARG) {
    const pg = await b.newPage({ viewport: { width: L, height: 1000 }, deviceScaleFactor: 1 })
    await preparaPagina(pg)
    await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 60000 })
    await attendiImmagini(pg)
    out[L] = await pg.evaluate(RACCOGLI)
    await pg.close()
  }
} finally { await b.close(); srv.kill(); try { rmSync(join(KIT, slug)) } catch {} }
const st = (n, ind) => { console.log(' '.repeat(ind) + `${n.cls}  ${n.w}x${n.h} @${n.x}  p=${n.pad} m=${n.mar} ${n.disp}${n.pos !== 'static' ? ' ' + n.pos : ''}`)
  for (const c of (n.f || [])) st(c, ind + 2) }
for (const L of LARG) { console.log(`\n########## ${L}px`); out[L].forEach((b, i) => { console.log(`--- box ${i}`); st(b, 0) }) }
writeFileSync(join(ROOT, 'scratchpad', 'message-box2col-kit.json'), JSON.stringify(out, null, 1))
