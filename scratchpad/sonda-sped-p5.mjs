import { readdirSync, existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { INIT_EAGER, attendiImmagini } from '../tools/gate/eager.mjs'
const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8307
const chrome = () => { for (const d of readdirSync('/opt/pw-browsers')) for (const c of [join('/opt/pw-browsers', d, 'chrome-linux', 'chrome'), join('/opt/pw-browsers', d, 'chrome-linux', 'headless_shell')]) if (existsSync(c)) return c; throw new Error('x') }
const righe = readFileSync(join(ROOT, 'scratchpad', 'pagine.tsv'), 'utf8').trim().split('\n').map(r => r.split('\t'))
const riga = righe.find(([n]) => n === 'cerca-spedizioni')
const slug = '__p5_cerca-spedizioni.html'
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), riga[1], slug], { cwd: ROOT })
const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: chrome(), args: ['--no-sandbox'] })
const out = {}
for (const L of [768, 1024]) {
  const pg = await b.newPage({ viewport: { width: L, height: 1000 } })
  await pg.addInitScript(INIT_EAGER)
  await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 45000 })
  await attendiImmagini(pg)
  out[L] = await pg.evaluate(() => {
    const r2 = n => Math.round(n*100)/100
    const g = e => getComputedStyle(e)
    const rows = [...document.querySelectorAll('#content-main .row.row-space')]
    const pills = [...rows[0].querySelectorAll('.main-pills')]
    return pills.map((p, k) => {
      const c9 = p.querySelector('.col-sm-9')
      const testo = c9 ? [...c9.children].map(x => ({ t: x.tagName.toLowerCase()+'.'+x.className, h: r2(x.getBoundingClientRect().height), w: r2(x.getBoundingClientRect().width), m: g(x).marginTop+'/'+g(x).marginBottom, txt: (x.textContent||'').trim().replace(/\s+/g,' ').slice(0,90) })) : null
      return { i: k, pill: r2(p.getBoundingClientRect().height), c9: c9 && r2(c9.getBoundingClientRect().height), c9w: c9 && r2(c9.getBoundingClientRect().width), testo }
    })
  })
  await pg.close()
}
await b.close(); srv.kill()
console.log(JSON.stringify(out, null, 1))
