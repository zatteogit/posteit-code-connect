// Altezza totale della pagina renderizzata, per le pagine e le larghezze passate.
// Serve a giudicare se una variazione lato Figma avvicina o allontana dal kit.
//
// Perche' forza lazy->eager e scorre: un <img loading="lazy"> mai portato in
// viewport non ha altezza, e la pagina misura corta (lezione 08/08, -25px per giorni).
//
// USO: node scratchpad/riconciliazione/altezze-kit.mjs pagina[,pagina] larghezza[,larghezza]
import { readdirSync, existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'

const ROOT = new URL('../..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8182
const SOLO = process.argv[2].split(',')
const LARG = process.argv[3].split(',').map(Number)

const chrome = () => {
  for (const d of readdirSync('/opt/pw-browsers'))
    for (const c of [join('/opt/pw-browsers', d, 'chrome-linux', 'chrome'),
                     join('/opt/pw-browsers', d, 'chrome-linux', 'headless_shell')])
      if (existsSync(c)) return c
  throw new Error('Chromium non trovato')
}

const pagine = readFileSync(join(ROOT, 'scratchpad', 'pagine.tsv'), 'utf8').trim().split('\n')
  .map(r => r.split('\t')).filter(([n]) => SOLO.includes(n))

const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: chrome(), args: ['--no-sandbox'] })

for (const [nome, path] of pagine) {
  const slug = `__gate_alt_${nome.replace(/[^a-z0-9]/gi, '_')}.html`
  execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), path, slug], { cwd: ROOT })
  const out = []
  for (const L of LARG) {
    const pg = await b.newPage({ viewport: { width: L, height: 1000 }, deviceScaleFactor: 1 })
    await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 45000 })
    await pg.evaluate(() => document.querySelectorAll('img').forEach(i => { i.loading = 'eager' }))
    await pg.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 40)) }
      window.scrollTo(0, 0)
    })
    await pg.waitForTimeout(600)
    const h = await pg.evaluate(() => Math.round(document.documentElement.getBoundingClientRect().height))
    out.push(`${L}=${h}`)
    await pg.close()
  }
  console.log(`${nome}\t${out.join('\t')}`)
}
await b.close(); srv.kill()
