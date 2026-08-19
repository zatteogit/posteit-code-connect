import { readdirSync, existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { INIT_EAGER, attendiImmagini } from '../tools/gate/eager.mjs'
const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8308
const chrome = () => { for (const d of readdirSync('/opt/pw-browsers')) for (const c of [join('/opt/pw-browsers', d, 'chrome-linux', 'chrome'), join('/opt/pw-browsers', d, 'chrome-linux', 'headless_shell')]) if (existsSync(c)) return c; throw new Error('x') }
const righe = readFileSync(join(ROOT, 'scratchpad', 'pagine.tsv'), 'utf8').trim().split('\n').map(r => r.split('\t'))
const riga = righe.find(([n]) => n === 'cerca-spedizioni')
const slug = '__col_cerca-spedizioni.html'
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
    const r = n => Math.round(n*100)/100
    const rows = [...document.querySelectorAll('#content-main .row.row-space')]
    const pills = [...rows[0].querySelectorAll('.main-pills')]
    return pills.map((p, k) => {
      const mid = p.querySelector('.col-sm-12.mb-3.mb-sm-1')
      const inner = mid && mid.querySelector('.row')
      const c9 = inner && inner.querySelector('.col-sm-9')
      const c3 = inner && inner.querySelector('.col-sm-3')
      const img = c3 && c3.querySelector('img')
      const bb = e => e ? { h: r(e.getBoundingClientRect().height), w: r(e.getBoundingClientRect().width) } : null
      return { i: k, pill: r(p.getBoundingClientRect().height), riga: bb(inner), c9: bb(c9), c3: bb(c3), img: bb(img),
        src: img && img.getAttribute('src').split('/').pop() }
    })
  })
  await pg.close()
}
await b.close(); srv.kill()
console.log(JSON.stringify(out))
