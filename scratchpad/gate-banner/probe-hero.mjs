// Posizioni assolute (y di pagina) dei nodi chiave dell'hero di `banner`,
// col carosello fermato sulla slide 0 e SENZA scroll.
import { readdirSync, existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
const ROOT = new URL('../..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8191
const LARG = (process.argv[2] || '414,768,1024,1334').split(',').map(Number)
const chrome = () => { for (const d of readdirSync('/opt/pw-browsers')) for (const c of [join('/opt/pw-browsers', d, 'chrome-linux', 'chrome'), join('/opt/pw-browsers', d, 'chrome-linux', 'headless_shell')]) if (existsSync(c)) return c; throw new Error('no chromium') }
const riga = readFileSync(join(ROOT, 'scratchpad', 'pagine.tsv'), 'utf8').trim().split('\n').map(r => r.split('\t')).find(([n]) => n === 'banner')
const slug = '__probe_hero.html'
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), riga[1], slug], { cwd: ROOT })
const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: chrome(), args: ['--no-sandbox'] })
for (const L of LARG) {
  const pg = await b.newPage({ viewport: { width: L, height: 1000 }, deviceScaleFactor: 1 })
  await pg.addInitScript(() => { Object.defineProperty(HTMLImageElement.prototype, 'loading', { get: () => 'eager', set() {} }) })
  await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 45000 })
  await pg.evaluate(() => { const $ = window.jQuery || window.$; const el = $ && $('.hero-h-scroll'); if (el && el.length && el.hasClass('slick-initialized')) { el.slick('slickPause'); el.slick('slickGoTo', 0, true) } })
  await pg.waitForTimeout(1000)
  const d = await pg.evaluate(() => {
    const S = '.hero-h-scroll .slick-slide[data-slick-index="0"] '
    const r = s => { const e = document.querySelector(s); if (!e) return null; const b = e.getBoundingClientRect(); return `${Math.round((b.top + scrollY) * 100) / 100} .. ${Math.round((b.bottom + scrollY) * 100) / 100}  (h ${Math.round(b.height * 100) / 100}, x ${Math.round(b.left)}..${Math.round(b.right)})` }
    return {
      header: r('header'),
      banda: r(S + '.content-wrap'),
      containerFluid: r(S + '.container-fluid'),
      colTesto: r(S + '.col-sm-7.abstract-wrap'),
      block: r(S + '.col-sm-7 .block'),
      heading: r(S + '.abstract-heading'),
      h1: r(S + '.abstract-heading h1'),
      advantage: r(S + '.abstract-advantage'),
      btn: r(S + '.abstract-advantage .btn'),
      colImg: r(S + '.col-sm-5.abstract-wrap'),
      img: r(S + '.col-sm-5 img'),
      controls: r('.hero-h-scroll-controls'),
    }
  })
  console.log(`\n=== banner @ ${L} ===`)
  for (const [k, v] of Object.entries(d)) console.log(`  ${k.padEnd(16)} ${v}`)
  await pg.close()
}
await b.close(); srv.kill()
