import { readdirSync, existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { INIT_EAGER, attendiImmagini } from '../tools/gate/eager.mjs'
const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8312
const chrome = () => { for (const d of readdirSync('/opt/pw-browsers')) for (const c of [join('/opt/pw-browsers', d, 'chrome-linux', 'chrome'), join('/opt/pw-browsers', d, 'chrome-linux', 'headless_shell')]) if (existsSync(c)) return c; throw new Error('x') }
const righe = readFileSync(join(ROOT, 'scratchpad', 'pagine.tsv'), 'utf8').trim().split('\n').map(r => r.split('\t'))
const riga = righe.find(([n]) => n === 'cerca')
const slug = '__cl_cerca.html'
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), riga[1], slug], { cwd: ROOT })
const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: chrome(), args: ['--no-sandbox'] })
const out = {}
for (const L of [768, 1024, 1200]) {
  const pg = await b.newPage({ viewport: { width: L, height: 1000 } })
  await pg.addInitScript(INIT_EAGER)
  await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 45000 })
  await attendiImmagini(pg)
  out[L] = await pg.evaluate(() => {
    const r = n => Math.round(n*100)/100
    const g = e => getComputedStyle(e)
    const ul = document.querySelector('main .main-pills-collection-link ul.list-tailback')
    const b0 = ul.getBoundingClientRect()
    return { ul: { h: r(b0.height), p: g(ul).paddingTop+'/'+g(ul).paddingBottom, m: g(ul).marginTop+'/'+g(ul).marginBottom },
      li: [...ul.children].map((li, i) => { const b = li.getBoundingClientRect();
        return { i, y: r(b.y - b0.y), h: r(b.height), x: r(b.x - b0.x), w: r(b.width),
          txt: li.textContent.trim().replace(/\s+/g,' ').slice(0,34) } }) }
  })
  await pg.close()
}
await b.close(); srv.kill()
console.log(JSON.stringify(out, null, 1))
