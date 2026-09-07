// SONDA — i quattro rilievi del cancello visivo su ui-elements-form (07/09).
// Misura il RESO, perche' il ritaglio affiancato dice dove guardare e mai il verdetto.
import { join } from 'node:path'
import { rmSync } from 'node:fs'
import { execFileSync, spawn } from 'node:child_process'
import { preparaPagina, attendiImmagini } from '../tools/gate/eager.mjs'
import { trovaChromium } from '../tools/gate/chromium.mjs'

const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const arg = (k, d) => (process.argv.find(a => a.startsWith(`--${k}=`)) || `=${d}`).split('=').slice(1).join('=')
const PORTA = Number(arg('porta', 8251))
const LARG = arg('larghezze', '1334').split(',').map(Number)

const RACCOGLI = () => {
  const r2 = n => Math.round(n * 100) / 100
  const st = e => { const s = getComputedStyle(e); return { fs: s.fontSize, lh: s.lineHeight, w: s.fontWeight, col: s.color, dec: s.textDecorationLine } }

  // 1. il link «Quid nostrur» dentro il btn-container di un box-message
  const link = [...document.querySelectorAll('.box-messages a.btn-link, .box-messages-large a.btn-link, a.btn.btn-link')]
    .filter(a => /Quid nostrur/.test(a.textContent))
    .map(a => ({ cls: a.className, testo: a.textContent.trim().slice(0, 22), ...st(a), larg: r2(a.getBoundingClientRect().width) }))

  // 2. il <p> di «Campi inline»: il testo reso, carattere per carattere
  const inline = [...document.querySelectorAll('p')]
    .filter(p => /contenitore/.test(p.textContent) && /form-inline|select-wrapper/.test(p.textContent))
    .map(p => ({
      reso: p.textContent.replace(/\s+/g, ' ').trim().slice(0, 90),
      strong: [...p.querySelectorAll('strong')].map(s => s.textContent),
    }))

  // 3. i box-messages medium: quali pezzi sono in <strong>/<i>
  const medium = [...document.querySelectorAll('.box-messages')].map(b => {
    const p = b.querySelector('p')
    return p ? {
      cls: String(b.className).slice(0, 44),
      reso: p.textContent.replace(/\s+/g, ' ').trim().slice(0, 80),
      strong: [...p.querySelectorAll('strong')].map(s => s.textContent.replace(/\s+/g, ' ').trim()),
      i: [...p.querySelectorAll('i,em')].map(s => s.textContent.replace(/\s+/g, ' ').trim().slice(0, 40)),
    } : null
  }).filter(Boolean)

  // 4. i bottoni «primary button»: hanno un'icona?
  const bottoni = [...document.querySelectorAll('button.btn, a.btn')]
    .filter(b => /primary button/i.test(b.textContent))
    .map(b => ({
      cls: String(b.className), testo: b.textContent.replace(/\s+/g, ' ').trim(),
      icone: b.querySelectorAll('.icon, svg, img').length,
      box: [r2(b.getBoundingClientRect().width), r2(b.getBoundingClientRect().height)],
    }))
  return { link, inline, medium, bottoni }
}

const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 900))
const br = await chromium.launch({ executablePath: trovaChromium() })
const slug = '__uigate_uiform.html'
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
