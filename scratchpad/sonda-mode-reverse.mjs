// Misura i due pseudo-elementi di `.mode-reverse.content-pattern` a xs.
//
// PERCHE' UNA SONDA DEDICATA: `sonda_dom.mjs` descrive elementi, e questi due
// NON sono elementi — sono `::before`/`::after` trasparenti la cui unica resa e'
// una `box-shadow` bianca. Servono tre cose che quella sonda non da':
//   1. `getComputedStyle(el, '::before')`, cioe' i valori USATI dello pseudo;
//   2. la scatola del contenitore, per sciogliere il `110%` e il `bottom: 0`;
//   3. il campionamento dei pixel del reso, perche' cio' che si vede e' l'OMBRA,
//      non la figura — e leggere i numeri della figura descrive con precisione
//      una forma che non c'e' (lezione della sagoma di Concept A).
//
// USO: node scratchpad/sonda-mode-reverse.mjs [--larghezze=414]
import { readdirSync, existsSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { INIT_EAGER, attendiImmagini } from '../tools/gate/eager.mjs'

const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const arg = (k, d) => (process.argv.find(a => a.startsWith(`--${k}=`)) || `=${d}`).split('=').slice(1).join('=')
const PORTA = Number(arg('porta', 8231))
const LARG = arg('larghezze', '414').split(',').map(Number)
const PAGINE = arg('pagine', 'myposte-index,profilo,bacheca,conti').split(',')

const chrome = () => {
  for (const d of readdirSync('/opt/pw-browsers'))
    for (const c of [join('/opt/pw-browsers', d, 'chrome-linux', 'chrome'),
                     join('/opt/pw-browsers', d, 'chrome-linux', 'headless_shell')])
      if (existsSync(c)) return c
  throw new Error('Chromium non trovato')
}
const righe = readFileSync(join(ROOT, 'scratchpad', 'pagine.tsv'), 'utf8').trim().split('\n').map(r => r.split('\t'))

const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: chrome(), args: ['--no-sandbox'] })
const esito = {}

for (const nome of PAGINE) {
  const riga = righe.find(([n]) => n === nome)
  if (!riga) { esito[nome] = { errore: 'assente da pagine.tsv' }; continue }
  const slug = `__mr_${nome.replace(/[^a-z0-9]/gi, '_')}.html`
  execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), riga[1], slug], { cwd: ROOT })
  esito[nome] = {}
  for (const L of LARG) {
    const pg = await b.newPage({ viewport: { width: L, height: 1000 }, deviceScaleFactor: 1 })
    await pg.addInitScript(INIT_EAGER)
    await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 45000 })
    await attendiImmagini(pg)
    await pg.addStyleTag({ content: '*,*::before,*::after{animation:none!important;transition:none!important}' })
    await pg.waitForTimeout(300)
    esito[nome][L] = await pg.evaluate(() => {
      const r2 = n => Math.round(n * 100) / 100
      const el = document.querySelector('#content-abstract')
      if (!el) return { nessunBlocco: true }
      const b = el.getBoundingClientRect(), s = getComputedStyle(el)
      const pseudo = p => {
        const c = getComputedStyle(el, p)
        return { display: c.display, content: c.content, width: c.width, height: c.height,
          position: c.position, left: c.left, right: c.right, bottom: c.bottom,
          borderRadius: c.borderRadius, boxShadow: c.boxShadow, background: c.backgroundColor,
          bgImage: c.backgroundImage, zIndex: c.zIndex }
      }
      return { classi: el.className, blocco: { x: r2(b.x), y: r2(b.y), w: r2(b.width), h: r2(b.height) },
        position: s.position, overflow: s.overflow, bg: s.backgroundColor,
        before: pseudo('::before'), after: pseudo('::after') }
    })
    await pg.close()
  }
}
await b.close(); srv.kill()
const out = join(ROOT, 'scratchpad', 'mode-reverse-kit.json')
writeFileSync(out, JSON.stringify(esito, null, 1))
console.log(JSON.stringify(esito, null, 1))
