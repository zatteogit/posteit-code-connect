// Blocco 2 di `cerca-spedizioni`, scomposto: le due `.row.row-space` e le otto pillole.
import { readdirSync, existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { INIT_EAGER, attendiImmagini } from '../tools/gate/eager.mjs'

const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8301
const LARG = [414, 768, 1024, 1200]
const chrome = () => {
  for (const d of readdirSync('/opt/pw-browsers'))
    for (const c of [join('/opt/pw-browsers', d, 'chrome-linux', 'chrome'),
                     join('/opt/pw-browsers', d, 'chrome-linux', 'headless_shell')])
      if (existsSync(c)) return c
  throw new Error('Chromium non trovato')
}
const righe = readFileSync(join(ROOT, 'scratchpad', 'pagine.tsv'), 'utf8').trim().split('\n').map(r => r.split('\t'))
const riga = righe.find(([n]) => n === 'cerca-spedizioni')
const slug = '__b2_cerca-spedizioni.html'
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), riga[1], slug], { cwd: ROOT })
const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: chrome(), args: ['--no-sandbox'] })
const out = {}
for (const L of LARG) {
  const pg = await b.newPage({ viewport: { width: L, height: 1000 } })
  await pg.addInitScript(INIT_EAGER)
  await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 45000 })
  await attendiImmagini(pg)
  out[L] = await pg.evaluate(() => {
    const r2 = n => Math.round(n * 100) / 100
    const g = e => getComputedStyle(e)
    const d = e => ({
      t: e.tagName.toLowerCase() + (e.className ? '.' + e.className.toString().trim().split(/\s+/).join('.') : ''),
      h: r2(e.getBoundingClientRect().height), w: r2(e.getBoundingClientRect().width),
      m: `${g(e).marginTop}/${g(e).marginBottom}`, p: `${g(e).paddingTop}/${g(e).paddingBottom}`,
      fs: g(e).fontSize + '/' + g(e).lineHeight + '/' + g(e).fontWeight,
    })
    const alb = (e, k) => { const o = d(e); if (k > 0) o.f = [...e.children].map(c => alb(c, k - 1)); return o }
    const bl = [...document.querySelectorAll('main > .content')][1]
    return alb(bl, 9)
  })
  await pg.close()
}
await b.close(); srv.kill()
console.log(JSON.stringify(out))
