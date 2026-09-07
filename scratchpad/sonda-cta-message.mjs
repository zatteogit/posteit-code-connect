// SONDA — le due CTA del .box-messages che contiene «Quid nostrur» (07/09).
// Misura il RESO: il ritaglio dice dove guardare, mai il verdetto.
import { join } from 'node:path'
import { rmSync } from 'node:fs'
import { execFileSync, spawn } from 'node:child_process'
import { preparaPagina, attendiImmagini } from '../tools/gate/eager.mjs'
import { trovaChromium } from '../tools/gate/chromium.mjs'

const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const arg = (k, d) => (process.argv.find(a => a.startsWith(`--${k}=`)) || `=${d}`).split('=').slice(1).join('=')
const PORTA = Number(arg('porta', 8379))
const LARG = arg('larghezze', '414,768,1024,1334').split(',').map(Number)

const RACCOGLI = () => {
  const r2 = n => Math.round(n * 100) / 100
  const box = e => { const b = e.getBoundingClientRect(); return [r2(b.width), r2(b.height), r2(b.x), r2(b.y)] }
  const st = e => { const s = getComputedStyle(e)
    return { fs: s.fontSize, lh: s.lineHeight, w: s.fontWeight, col: s.color, bg: s.backgroundColor,
             bd: s.border, r: s.borderRadius, pad: s.padding, m: s.margin, dec: s.textDecorationLine } }

  // il .box-messages che contiene la CTA «Quid nostrur»
  const bm = [...document.querySelectorAll('.box-messages')].find(b => /Quid nostrur/.test(b.textContent))
  if (!bm) return { errore: 'box-messages non trovato' }
  const cont = bm.querySelector('.btn-container')
  const ctas = [...cont.querySelectorAll('.btn')].map(b => {
    const ic = b.querySelector('.icon')
    return { tag: b.tagName, cls: b.className, testo: b.textContent.replace(/\s+/g, ' ').trim(),
             ...st(b), box: box(b), icona: ic ? box(ic) : null,
             iconaSt: ic ? { fill: getComputedStyle(ic.querySelector('svg')).fill, m: getComputedStyle(ic).margin } : null }
  })
  // corpo del box, per il confronto di corpo/interlinea
  const li = bm.querySelector('li')
  return {
    boxCls: bm.className, box: box(bm),
    contenitore: { cls: cont.className, ...st(cont), box: box(cont) },
    corpoLista: li ? { ...st(li), box: box(li) } : null,
    ctas,
    gap: ctas.length > 1 ? r2(ctas[1].box[2] - (ctas[0].box[2] + ctas[0].box[0])) : null,
  }
}

const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 900))
const br = await chromium.launch({ executablePath: trovaChromium() })
const slug = '__ctamsg.html'
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), '/pages/ui-elements-form.shtml', slug], { cwd: ROOT })
const fuori = {}
try {
  for (const w of LARG) {
    const ctx = await br.newContext({ viewport: { width: w, height: 1000 } })
    const pg = await ctx.newPage()
    await preparaPagina(pg)
    await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 60000 })
    await attendiImmagini(pg)
    fuori[w] = await pg.evaluate(RACCOGLI)
    await ctx.close()
  }
} finally { await br.close(); srv.kill(); try { rmSync(join(KIT, slug)) } catch {} }
console.log(JSON.stringify(fuori, null, 1))
