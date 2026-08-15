// `.btn-container` e `.btn` di una pagina, alle bande date: scatola e margini.
import { readdirSync, existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { INIT_EAGER, attendiImmagini } from '../tools/gate/eager.mjs'
const ROOT = new URL('..', import.meta.url).pathname, KIT = join(ROOT, 'kit_posteit_current')
const arg = (k, d) => (process.argv.find(a => a.startsWith(`--${k}=`)) || `=${d}`).split('=').slice(1).join('=')
const PORTA = Number(arg('porta', 8302)), PAGINA = arg('pagina', 'form-01')
const LARG = arg('larghezze', '414,768').split(',').map(Number)
const chrome = () => { for (const d of readdirSync('/opt/pw-browsers'))
  for (const c of [join('/opt/pw-browsers', d, 'chrome-linux', 'chrome'), join('/opt/pw-browsers', d, 'chrome-linux', 'headless_shell')])
    if (existsSync(c)) return c; throw new Error('Chromium non trovato') }
const riga = readFileSync(join(ROOT, 'scratchpad', 'pagine.tsv'), 'utf8').trim().split('\n').map(r => r.split('\t')).find(([n]) => n === PAGINA)
const slug = `__bc_${PAGINA}.html`
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), riga[1], slug], { cwd: ROOT })
const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: chrome(), args: ['--no-sandbox'] })
for (const L of LARG) {
  const pg = await b.newPage({ viewport: { width: L, height: 1000 }, deviceScaleFactor: 1 })
  await pg.addInitScript(INIT_EAGER)
  await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 45000 })
  await attendiImmagini(pg)
  const r = await pg.evaluate(() => {
    const r2 = n => Math.round(n * 100) / 100, g = e => getComputedStyle(e)
    const m = s => [s.marginTop, s.marginBottom].map(v => parseFloat(v) || 0).join('/')
    return [...document.querySelectorAll('main .btn-container')].map(e => ({
      cls: String(e.className).trim().slice(0, 40), h: r2(e.getBoundingClientRect().height), m: m(g(e)),
      btn: [...e.querySelectorAll('.btn')].map(x => `${r2(x.getBoundingClientRect().height)} m=${m(g(x))} ${String(x.className).trim().slice(0,34)}`) }))
  })
  console.log(`=== ${PAGINA} ${L} · ${r.length} .btn-container ===`)
  for (const x of r) console.log(`  h=${x.h} m=${x.m} «${x.cls}»\n     ${x.btn.join('\n     ')}`)
  await pg.close()
}
await b.close(); srv.kill()
