// Albero renderizzato di un sottoinsieme di una pagina del kit, con altezze,
// margini e la classe: serve a dire DOVE va l'altezza, non solo quanta ne manca.
//
// USO: node scratchpad/riconciliazione/dentro-kit.mjs pagina 'selettore' larghezza[,larghezza] [profondita]
import { readdirSync, existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'

const ROOT = new URL('../..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8184
const [, , NOME, SEL, LARGS, PROF] = process.argv
const LARG = LARGS.split(',').map(Number)
const MAXD = Number(PROF || 4)

const chrome = () => {
  for (const d of readdirSync('/opt/pw-browsers'))
    for (const c of [join('/opt/pw-browsers', d, 'chrome-linux', 'chrome'),
                     join('/opt/pw-browsers', d, 'chrome-linux', 'headless_shell')])
      if (existsSync(c)) return c
  throw new Error('Chromium non trovato')
}

const riga = readFileSync(join(ROOT, 'scratchpad', 'pagine.tsv'), 'utf8').trim().split('\n')
  .map(r => r.split('\t')).find(([n]) => n === NOME)
const slug = `__dentro_${NOME.replace(/[^a-z0-9]/gi, '_')}.html`
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), riga[1], slug], { cwd: ROOT })

const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: chrome(), args: ['--no-sandbox'] })

for (const L of LARG) {
  const pg = await b.newPage({ viewport: { width: L, height: 1000 }, deviceScaleFactor: 1 })
  await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 45000 })
  await pg.evaluate(() => document.querySelectorAll('img').forEach(i => { i.loading = 'eager' }))
  await pg.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 40)) }
    window.scrollTo(0, 0)
  })
  await pg.waitForTimeout(600)
  const righe = await pg.evaluate(([sel, maxd]) => {
    const fuori = []
    const r2 = n => Math.round(n * 100) / 100
    const walk = (el, d) => {
      const r = el.getBoundingClientRect()
      const s = getComputedStyle(el)
      if (r.height === 0 && s.display === 'none') return
      const mt = parseFloat(s.marginTop) || 0, mb = parseFloat(s.marginBottom) || 0
      const pt = parseFloat(s.paddingTop) || 0, pb = parseFloat(s.paddingBottom) || 0
      const cls = (el.className && el.className.baseVal !== undefined ? el.className.baseVal : el.className) || ''
      fuori.push(`${'  '.repeat(d)}${el.tagName.toLowerCase()}${cls ? '.' + String(cls).trim().split(/\s+/).join('.') : ''}` +
        `  h=${r2(r.height)}  w=${r2(r.width)}` +
        (mt || mb ? `  m ${mt}/${mb}` : '') + (pt || pb ? `  p ${pt}/${pb}` : ''))
      if (d < maxd) for (const c of el.children) walk(c, d + 1)
    }
    document.querySelectorAll(sel).forEach(el => walk(el, 0))
    return fuori
  }, [SEL, MAXD])
  console.log(`\n=== ${NOME} @ ${L} — ${SEL} ===\n` + righe.join('\n'))
  await pg.close()
}
await b.close(); srv.kill()
