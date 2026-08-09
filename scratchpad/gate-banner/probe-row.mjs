import { readdirSync, existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
const ROOT = new URL('../..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current'); const PORTA = 8192
const LARG = (process.argv[2] || '414,768,1024,1334').split(',').map(Number)
const chrome = () => { for (const d of readdirSync('/opt/pw-browsers')) for (const c of [join('/opt/pw-browsers', d, 'chrome-linux', 'chrome'), join('/opt/pw-browsers', d, 'chrome-linux', 'headless_shell')]) if (existsSync(c)) return c; throw new Error('no chromium') }
const riga = readFileSync(join(ROOT, 'scratchpad', 'pagine.tsv'), 'utf8').trim().split('\n').map(r => r.split('\t')).find(([n]) => n === 'banner')
const slug = '__probe_row.html'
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
    const desc = e => { const b = e.getBoundingClientRect(); const s = getComputedStyle(e)
      const cls = (e.className||'').toString().trim().split(/\s+/).join('.')
      return `${e.tagName.toLowerCase()}.${cls}  y ${Math.round((b.top+scrollY)*100)/100}..${Math.round((b.bottom+scrollY)*100)/100} h=${Math.round(b.height*100)/100} w=${Math.round(b.width*100)/100}`
        + `  m ${parseFloat(s.marginTop)||0}/${parseFloat(s.marginBottom)||0}  p ${parseFloat(s.paddingTop)||0}/${parseFloat(s.paddingBottom)||0}` }
    const out = []
    const row = document.querySelector(S + '.abstract-advantage > .row')
    if (row) { out.push('ROW  ' + desc(row)); for (const c of row.children) { out.push('  ' + desc(c)); for (const g of c.children) out.push('    ' + desc(g)) } }
    const ci = document.querySelector(S + '.col-sm-5.abstract-wrap')
    if (ci) { out.push('IMG-COL  ' + desc(ci)); const walk=(e,d)=>{ if(d>3) return; for(const c of e.children){ out.push('  '.repeat(d+1)+desc(c)); walk(c,d+1) } }; walk(ci,0) }
    return out
  })
  console.log(`\n=== banner @ ${L} ===\n` + d.join('\n'))
  await pg.close()
}
await b.close(); srv.kill()
