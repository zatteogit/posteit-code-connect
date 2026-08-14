// Catena dal `.content` che contiene `.list-tailback` fino alle voci, alle 4 bande.
// Serve a separare il difetto di ALTEZZA (clearing dei float) da quello di LARGHEZZA.
import { readdirSync, existsSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { INIT_EAGER, attendiImmagini } from '../tools/gate/eager.mjs'

const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const arg = (k, d) => (process.argv.find(a => a.startsWith(`--${k}=`)) || `=${d}`).split('=').slice(1).join('=')
const PORTA = Number(arg('porta', 8295))
const PAGINA = arg('pagina', 'assistenza-home')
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
const slug = `__b6_${PAGINA}.html`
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
    const ul = document.querySelector('.list-tailback')
    if (!ul) return { errore: 'nessun .list-tailback' }
    // catena di antenati fino al `.content` diretto di <main>
    const catena = []
    let e = ul
    while (e && !(e.parentElement && e.parentElement.tagName === 'MAIN')) { catena.unshift(e); e = e.parentElement }
    if (e) catena.unshift(e)
    const desc = n => { const s = g(n), r = n.getBoundingClientRect()
      return { tag: n.tagName.toLowerCase(), cls: String(n.className || '').trim().slice(0, 62),
        x: r2(r.x), y: r2(r.y + scrollY), w: r2(r.width), h: r2(r.height),
        pad: [s.paddingTop, s.paddingRight, s.paddingBottom, s.paddingLeft].map(v => parseFloat(v) || 0).join('/'),
        mar: [s.marginTop, s.marginRight, s.marginBottom, s.marginLeft].map(v => parseFloat(v) || 0).join('/') } }
    return { catena: catena.map(desc) }
  })
  await pg.close()
}
await b.close(); srv.kill()
writeFileSync(join(ROOT, 'scratchpad', `blocco6-${PAGINA}.json`), JSON.stringify(esito, null, 1))
for (const L of LARG) {
  console.log(`\n=== ${L} ===`)
  const e = esito[L]
  if (e.errore) { console.log('  ' + e.errore); continue }
  e.catena.forEach((n, i) => console.log(`${'  '.repeat(i + 1)}${n.tag}.${n.cls}  x=${n.x} y=${n.y} w=${n.w} h=${n.h} p=${n.pad} m=${n.mar}`))
}
