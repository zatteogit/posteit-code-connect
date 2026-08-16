import { readdirSync, existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { INIT_EAGER, attendiImmagini } from '../tools/gate/eager.mjs'
const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8302
const chrome = () => { for (const d of readdirSync('/opt/pw-browsers')) for (const c of [join('/opt/pw-browsers', d, 'chrome-linux', 'chrome'), join('/opt/pw-browsers', d, 'chrome-linux', 'headless_shell')]) if (existsSync(c)) return c; throw new Error('x') }
const righe = readFileSync(join(ROOT, 'scratchpad', 'pagine.tsv'), 'utf8').trim().split('\n').map(r => r.split('\t'))
const riga = righe.find(([n]) => n === 'cerca-spedizioni')
const slug = '__p_cerca-spedizioni.html'
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), riga[1], slug], { cwd: ROOT })
const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: chrome(), args: ['--no-sandbox'] })
const out = {}
for (const L of [414, 768, 1024, 1200]) {
  const pg = await b.newPage({ viewport: { width: L, height: 1000 } })
  await pg.addInitScript(INIT_EAGER)
  await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 45000 })
  await attendiImmagini(pg)
  out[L] = await pg.evaluate(() => {
    const r2 = n => Math.round(n*100)/100
    const g = e => getComputedStyle(e)
    const cella = document.querySelector('#content-main .col-sm-12.fs-large')
    const p = cella.querySelector('p')
    // le tre pillole della seconda riga
    const r2row = [...document.querySelectorAll('#content-main .row.row-space')][1]
    const pills = [...r2row.querySelectorAll('.main-pills')].map(x => ({ h: r2(x.getBoundingClientRect().height), w: r2(x.getBoundingClientRect().width), m: g(x).marginBottom }))
    return { cella: r2(cella.getBoundingClientRect().height), cellaW: r2(cella.getBoundingClientRect().width),
      p: r2(p.getBoundingClientRect().height), pm: g(p).marginTop + '/' + g(p).marginBottom,
      pfs: g(p).fontSize + '/' + g(p).lineHeight, txt: p.textContent.trim().replace(/\s+/g,' ').slice(0,80), pills }
  })
  await pg.close()
}
await b.close(); srv.kill()
console.log(JSON.stringify(out, null, 1))
