// Distacco fra #content-abstract-hero e il blocco successivo, sulle 5 pagine che lo condividono.
import { readdirSync, existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { INIT_EAGER, attendiImmagini } from '../tools/gate/eager.mjs'
const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8330
const chrome = () => { for (const d of readdirSync('/opt/pw-browsers')) for (const c of [join('/opt/pw-browsers', d, 'chrome-linux', 'chrome'), join('/opt/pw-browsers', d, 'chrome-linux', 'headless_shell')]) if (existsSync(c)) return c; throw new Error('x') }
const righe = readFileSync(join(ROOT, 'scratchpad', 'pagine.tsv'), 'utf8').trim().split('\n').map(r => r.split('\t'))
const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: chrome(), args: ['--no-sandbox'] })
const out = {}
for (const P of ['home', 'banner', 'landing', 'premium', 'milano-cortina']) {
  const riga = righe.find(([n]) => n === P)
  const slug = `__hg_${P}.html`
  execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), riga[1], slug], { cwd: ROOT })
  out[P] = {}
  for (const L of [414, 768, 1024, 1334]) {
    const pg = await b.newPage({ viewport: { width: L, height: 1000 } })
    await pg.addInitScript(INIT_EAGER)
    await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 60000 })
    await attendiImmagini(pg)
    out[P][L] = await pg.evaluate(() => {
      const r = n => Math.round(n * 100) / 100
      const bl = [...document.querySelectorAll('main > .content')]
      const i = bl.findIndex(e => e.id === 'content-abstract-hero')
      if (i < 0) return { i }
      const a = bl[i].getBoundingClientRect(), c = bl[i + 1] ? bl[i + 1].getBoundingClientRect() : null
      return { i, heroH: r(a.height), mb: getComputedStyle(bl[i]).marginBottom, gap: c ? r(c.top - a.bottom) : null, next: bl[i + 1] ? bl[i + 1].className.slice(0, 40) : null, nextMt: c ? getComputedStyle(bl[i + 1]).marginTop : null }
    })
    await pg.close()
  }
}
await b.close(); srv.kill()
console.log(JSON.stringify(out, null, 1))
