// Scomposizione del blocco «campagna» di `cerca` a xs: albero completo con
// scatole, margini e padding, dal `.main-pills` in giu'.
// Protocollo del progetto: loading=eager PRIMA del parse, nessuno scroll.
import { readdirSync, existsSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { INIT_EAGER, attendiImmagini } from '../tools/gate/eager.mjs'

const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const arg = (k, d) => (process.argv.find(a => a.startsWith(`--${k}=`)) || `=${d}`).split('=').slice(1).join('=')
const PORTA = Number(arg('porta', 8291))
const PAGINA = arg('pagina', 'cerca')
const LARG = arg('larghezze', '414').split(',').map(Number)

const chrome = () => {
  for (const d of readdirSync('/opt/pw-browsers'))
    for (const c of [join('/opt/pw-browsers', d, 'chrome-linux', 'chrome'),
                     join('/opt/pw-browsers', d, 'chrome-linux', 'headless_shell')])
      if (existsSync(c)) return c
  throw new Error('Chromium non trovato')
}
const righe = readFileSync(join(ROOT, 'scratchpad', 'pagine.tsv'), 'utf8').trim().split('\n').map(r => r.split('\t'))
const riga = righe.find(([n]) => n === PAGINA)
if (!riga) throw new Error(`${PAGINA} assente da pagine.tsv`)
const slug = `__camp_${PAGINA}.html`
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), riga[1], slug], { cwd: ROOT })

const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: chrome(), args: ['--no-sandbox'] })
const esito = {}
for (const L of LARG) {
  const pg = await b.newPage({ viewport: { width: L, height: 1000 }, deviceScaleFactor: 1 })
  await pg.addInitScript(INIT_EAGER)
  await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 45000 })
  await attendiImmagini(pg)
  esito[L] = await pg.evaluate(() => {
    const r2 = n => Math.round(n * 100) / 100
    const g = e => getComputedStyle(e)
    const box = e => { const r = e.getBoundingClientRect(); return { x: r2(r.x), y: r2(r.y + scrollY), w: r2(r.width), h: r2(r.height) } }
    const radice = document.querySelector('.main-pills')
    if (!radice) return { errore: 'nessun .main-pills' }
    const out = []
    const cammina = (e, liv) => {
      const s = g(e), bx = box(e)
      out.push({
        liv, tag: e.tagName.toLowerCase(),
        cls: String(e.className || '').trim().slice(0, 80),
        ...bx,
        mar: [s.marginTop, s.marginRight, s.marginBottom, s.marginLeft].map(v => parseFloat(v) || 0).join('/'),
        pad: [s.paddingTop, s.paddingRight, s.paddingBottom, s.paddingLeft].map(v => parseFloat(v) || 0).join('/'),
        bordo: [s.borderTopWidth, s.borderRightWidth, s.borderBottomWidth, s.borderLeftWidth].map(v => parseFloat(v) || 0).join('/'),
        disp: s.display, pos: s.position, flo: s.float,
        font: s.display === 'none' ? null : `${parseFloat(s.fontSize)}/${parseFloat(s.lineHeight) || s.lineHeight} ${s.fontWeight}`,
        testo: e.children.length ? null : (e.textContent || '').trim().slice(0, 40)
      })
      if (liv < 14) for (const c of e.children) cammina(c, liv + 1)
    }
    cammina(radice, 0)
    return { nodi: out }
  })
  await pg.close()
}
await b.close(); srv.kill()
writeFileSync(join(ROOT, 'scratchpad', `campagna-${PAGINA}.json`), JSON.stringify(esito, null, 1))
for (const L of LARG) {
  const e = esito[L]
  if (e.errore) { console.log(`${L}: ${e.errore}`); continue }
  console.log(`\n=== ${L} — ${e.nodi.length} nodi ===`)
  for (const n of e.nodi)
    console.log(`${'  '.repeat(n.liv)}${n.tag}.${n.cls || ''}  y=${n.y} h=${n.h} w=${n.w}  m=${n.mar} p=${n.pad} b=${n.bordo}${n.testo ? '  «' + n.testo + '»' : ''}`)
}
