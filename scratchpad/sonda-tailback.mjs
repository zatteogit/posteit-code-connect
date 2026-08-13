// Le voci di `.list-tailback` (blocco 6 di `assistenza-home`): scatola, padding,
// indentazione dell'indicatore e punto di andata a capo, alle quattro bande.
// Protocollo del progetto: loading=eager PRIMA del parse, nessuno scroll.
import { readdirSync, existsSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { INIT_EAGER, attendiImmagini } from '../tools/gate/eager.mjs'

const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const arg = (k, d) => (process.argv.find(a => a.startsWith(`--${k}=`)) || `=${d}`).split('=').slice(1).join('=')
const PORTA = Number(arg('porta', 8293))
const PAGINA = arg('pagina', 'assistenza-home')
const SEL = arg('sel', '.list-tailback')
const LARG = arg('larghezze', '414,768,1024,1200').split(',').map(Number)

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
const slug = `__tb_${PAGINA}.html`
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), riga[1], slug], { cwd: ROOT })

const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: chrome(), args: ['--no-sandbox'] })
const esito = {}
const avvisi = []
for (const L of LARG) {
  const pg = await b.newPage({ viewport: { width: L, height: 1000 }, deviceScaleFactor: 1 })
  await pg.addInitScript(INIT_EAGER)
  await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 45000 })
  await attendiImmagini(pg)
  esito[L] = await pg.evaluate(SEL => {
    const r2 = n => Math.round(n * 100) / 100
    const g = e => getComputedStyle(e)
    const box = e => { const r = e.getBoundingClientRect(); return { x: r2(r.x), y: r2(r.y + scrollY), h: r2(r.height), w: r2(r.width) } }
    const out = []
    for (const ul of document.querySelectorAll(SEL)) {
      const su = g(ul)
      const voci = [...ul.children].map(li => {
        const s = g(li)
        const be = getComputedStyle(li, '::before')
        // righe di testo: si contano coi client rects del nodo di testo
        const rng = document.createRange(); rng.selectNodeContents(li)
        const righe = [...rng.getClientRects()].filter(r => r.height > 1).length
        return { ...box(li),
          pad: [s.paddingTop, s.paddingRight, s.paddingBottom, s.paddingLeft].map(v => parseFloat(v) || 0).join('/'),
          mar: [s.marginTop, s.marginRight, s.marginBottom, s.marginLeft].map(v => parseFloat(v) || 0).join('/'),
          bordo: [s.borderTopWidth, s.borderBottomWidth].map(v => parseFloat(v) || 0).join('/'),
          font: `${parseFloat(s.fontSize)}/${parseFloat(s.lineHeight)} ${s.fontWeight}`,
          before: `${be.position} w=${be.width} h=${be.height} left=${be.left} top=${be.top} content=${be.content}`,
          righe, testo: (li.textContent || '').trim().slice(0, 46) }
      })
      out.push({ classi: String(ul.className).trim(), ...box(ul),
        padUl: [su.paddingTop, su.paddingRight, su.paddingBottom, su.paddingLeft].map(v => parseFloat(v) || 0).join('/'),
        marUl: [su.marginTop, su.marginRight, su.marginBottom, su.marginLeft].map(v => parseFloat(v) || 0).join('/'),
        voci })
    }
    return out
  }, SEL)
  if (!esito[L].length) avvisi.push(`${L}: nessun ${SEL}`)
  await pg.close()
}
await b.close(); srv.kill()
writeFileSync(join(ROOT, 'scratchpad', `tailback-${PAGINA}.json`), JSON.stringify(esito, null, 1))
for (const L of LARG) {
  console.log(`\n=== ${L} ===`)
  for (const u of esito[L]) {
    console.log(`  ${u.classi}  y=${u.y} h=${u.h} w=${u.w} p=${u.padUl} m=${u.marUl}`)
    for (const v of u.voci) console.log(`    h=${v.h} w=${v.w} p=${v.pad} m=${v.mar} b=${v.bordo} ${v.font} righe=${v.righe}  «${v.testo}»\n       ::before ${v.before}`)
  }
}
if (avvisi.length) { console.log(`\n⚠ AVVISI (${avvisi.length}):`); for (const a of avvisi) console.log('  ' + a) }
