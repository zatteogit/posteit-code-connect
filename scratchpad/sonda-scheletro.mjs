// Scheletro di pagina: header, main, footer, e il documento.
import { readdirSync, existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { INIT_EAGER, attendiImmagini } from '../tools/gate/eager.mjs'
const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8331
const chrome = () => { for (const d of readdirSync('/opt/pw-browsers')) for (const c of [join('/opt/pw-browsers', d, 'chrome-linux', 'chrome'), join('/opt/pw-browsers', d, 'chrome-linux', 'headless_shell')]) if (existsSync(c)) return c; throw new Error('x') }
const righe = readFileSync(join(ROOT, 'scratchpad', 'pagine.tsv'), 'utf8').trim().split('\n').map(r => r.split('\t'))
const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: chrome(), args: ['--no-sandbox'] })
const out = {}
for (const P of process.argv.slice(2)) {
  const riga = righe.find(([n]) => n === P)
  const slug = `__sk_${P.replace(/\//g, '_')}.html`
  execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), riga[1], slug], { cwd: ROOT })
  out[P] = {}
  for (const L of [414, 768, 1024, 1334]) {
    const pg = await b.newPage({ viewport: { width: L, height: 1000 } })
    await pg.addInitScript(INIT_EAGER)
    await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 60000 })
    await attendiImmagini(pg)
    out[P][L] = await pg.evaluate(() => {
      const r = n => Math.round(n * 100) / 100
      const g = e => getComputedStyle(e)
      const doc = Math.max(...[...document.body.children].map(e => e.getBoundingClientRect().bottom + scrollY))
      const d = e => e ? { h: r(e.getBoundingClientRect().height), y: r(e.getBoundingClientRect().top + scrollY), m: `${g(e).marginTop}/${g(e).marginBottom}`, p: `${g(e).paddingTop}/${g(e).paddingBottom}` } : null
      return { doc: r(doc), figliBody: [...document.body.children].map(e => ({ t: e.tagName.toLowerCase() + '.' + (typeof e.className === 'string' ? e.className.slice(0, 24) : ''), ...d(e) })) }
    })
    await pg.close()
  }
}
await b.close(); srv.kill()
console.log(JSON.stringify(out, null, 1))
