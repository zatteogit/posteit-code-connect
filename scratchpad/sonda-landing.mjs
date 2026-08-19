// Blocchi `main > .content` di landing, alle 4 bande.
import { readdirSync, existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { INIT_EAGER, attendiImmagini } from '../tools/gate/eager.mjs'
const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8320
const PAGINA = process.argv[2] || 'landing'
const chrome = () => { for (const d of readdirSync('/opt/pw-browsers')) for (const c of [join('/opt/pw-browsers', d, 'chrome-linux', 'chrome'), join('/opt/pw-browsers', d, 'chrome-linux', 'headless_shell')]) if (existsSync(c)) return c; throw new Error('x') }
const righe = readFileSync(join(ROOT, 'scratchpad', 'pagine.tsv'), 'utf8').trim().split('\n').map(r => r.split('\t'))
const riga = righe.find(([n]) => n === PAGINA)
if (!riga) throw new Error(PAGINA + ' assente')
const slug = `__ld_${PAGINA}.html`
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), riga[1], slug], { cwd: ROOT })
const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: chrome(), args: ['--no-sandbox'] })
const out = {}
for (const L of [414, 768, 1024, 1334]) {
  const pg = await b.newPage({ viewport: { width: L, height: 1000 } })
  await pg.addInitScript(INIT_EAGER)
  await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 60000 })
  await attendiImmagini(pg)
  out[L] = await pg.evaluate(() => {
    const r = n => Math.round(n*100)/100
    const g = e => getComputedStyle(e)
    const main = document.querySelector('main')
    const y0 = main.getBoundingClientRect().top
    const bl = [...document.querySelectorAll('main > .content')]
    return { main: r(main.getBoundingClientRect().height), blocchi: bl.map((e,i) => {
      const b = e.getBoundingClientRect()
      return { i, cls: e.className.slice(0,56), id: e.id, y: r(b.top - y0), h: r(b.height),
        mt: g(e).marginTop, mb: g(e).marginBottom }
    }) }
  })
  await pg.close()
}
await b.close(); srv.kill()
console.log(JSON.stringify(out, null, 1))
