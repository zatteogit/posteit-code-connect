// Scomposizione dei blocchi 3 e 4 di `cerca-spedizioni`, alle 4 bande.
import { readdirSync, existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { INIT_EAGER, attendiImmagini } from '../tools/gate/eager.mjs'

const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8296
const PAGINA = 'cerca-spedizioni'
const LARG = [414, 768, 1024, 1200]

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
const slug = `__sp34_${PAGINA}.html`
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
    const desc = e => ({
      tag: e.tagName.toLowerCase(),
      cls: e.className && e.className.toString().slice(0, 90),
      h: r2(e.getBoundingClientRect().height),
      w: r2(e.getBoundingClientRect().width),
      mt: g(e).marginTop, mb: g(e).marginBottom,
      pt: g(e).paddingTop, pb: g(e).paddingBottom,
      bg: g(e).backgroundColor,
    })
    const blocchi = [...document.querySelectorAll('main > .content')]
    const out = { nBlocchi: blocchi.length, b3: null, b4: null }
    for (const [k, i] of [['b3', 2], ['b4', 3]]) {
      const bl = blocchi[i]
      if (!bl) continue
      const albero = (e, d) => {
        const o = desc(e)
        if (d > 0) o.figli = [...e.children].map(c => albero(c, d - 1))
        return o
      }
      out[k] = albero(bl, 3)
    }
    return out
  })
  await pg.close()
}
await b.close(); srv.kill()
console.log(JSON.stringify(esito, null, 1))
