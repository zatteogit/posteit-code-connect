import { readdirSync, existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
const ROOT = new URL('../..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current'); const PORTA = 8194
const chrome = () => { for (const d of readdirSync('/opt/pw-browsers')) for (const c of [join('/opt/pw-browsers', d, 'chrome-linux', 'chrome'), join('/opt/pw-browsers', d, 'chrome-linux', 'headless_shell')]) if (existsSync(c)) return c; throw new Error('no chromium') }
const riga = readFileSync(join(ROOT, 'scratchpad', 'pagine.tsv'), 'utf8').trim().split('\n').map(r => r.split('\t')).find(([n]) => n === 'banner')
const slug = '__probe_pill.html'
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), riga[1], slug], { cwd: ROOT })
const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: chrome(), args: ['--no-sandbox'] })
for (const L of [414, 768, 1334]) {
  const pg = await b.newPage({ viewport: { width: L, height: 1000 }, deviceScaleFactor: 1 })
  await pg.addInitScript(() => { Object.defineProperty(HTMLImageElement.prototype, 'loading', { get: () => 'eager', set() {} }) })
  await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 45000 })
  await pg.evaluate(() => { const $ = window.jQuery || window.$; const el = $ && $('.hero-h-scroll'); if (el && el.length && el.hasClass('slick-initialized')) { el.slick('slickPause'); el.slick('slickGoTo', 0, true) } })
  await pg.waitForTimeout(900)
  const d = await pg.evaluate(() => {
    const S = '.hero-h-scroll .slick-slide[data-slick-index="0"] '
    const p = document.querySelector(S + '.advantage-detail-spec-boxed')
    const out = []
    const desc = (e, d) => { const b = e.getBoundingClientRect(); const s = getComputedStyle(e)
      out.push('  '.repeat(d) + e.tagName.toLowerCase() + '.' + (e.className||'').toString().trim().split(/\s+/).join('.')
        + `  y ${Math.round((b.top+scrollY)*100)/100}..${Math.round((b.bottom+scrollY)*100)/100} h=${Math.round(b.height*100)/100} w=${Math.round(b.width*100)/100}`
        + `  font ${s.fontSize}/${s.lineHeight} ${s.fontWeight}  m ${parseFloat(s.marginTop)||0}/${parseFloat(s.marginBottom)||0} p ${parseFloat(s.paddingTop)||0}/${parseFloat(s.paddingBottom)||0}`
        + `  r=${s.borderRadius} b=${s.borderWidth} ${s.borderColor}  "${(e.textContent||'').trim().slice(0,24)}"`)
      for (const c of e.children) desc(c, d+1) }
    if (p) desc(p, 0)
    const note = document.querySelector(S + '.abstract-advantage p.fs-extrasmall')
    if (note) desc(note, 0)
    const bc = document.querySelector(S + '.btn-container')
    if (bc) desc(bc, 0)
    return out
  })
  console.log(`\n=== ${L} ===\n` + d.join('\n'))
  await pg.close()
}
await b.close(); srv.kill()
