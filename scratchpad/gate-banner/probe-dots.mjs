import { readdirSync, existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
const ROOT = new URL('../..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current'); const PORTA = 8205
const chrome = () => { for (const d of readdirSync('/opt/pw-browsers')) for (const c of [join('/opt/pw-browsers', d, 'chrome-linux', 'chrome'), join('/opt/pw-browsers', d, 'chrome-linux', 'headless_shell')]) if (existsSync(c)) return c; throw new Error('no chromium') }
const riga = readFileSync(join(ROOT, 'scratchpad', 'pagine.tsv'), 'utf8').trim().split('\n').map(r => r.split('\t')).find(([n]) => n === 'banner')
const slug = '__probe_dots.html'
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), riga[1], slug], { cwd: ROOT })
const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: chrome(), args: ['--no-sandbox'] })
for (const L of [414, 768, 1024, 1334]) {
  const pg = await b.newPage({ viewport: { width: L, height: 1000 }, deviceScaleFactor: 1 })
  await pg.addInitScript(() => { Object.defineProperty(HTMLImageElement.prototype, 'loading', { get: () => 'eager', set() {} }) })
  await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 45000 })
  await pg.addStyleTag({ content: '*,*::before,*::after{animation:none!important;transition:none!important}' })
  await pg.waitForTimeout(500)
  console.log('\n=== ' + L + ' ===\n' + (await pg.evaluate(() => {
    const out = []
    const d = (lbl, e) => { if (!e) { out.push(lbl + ' assente'); return } const b = e.getBoundingClientRect(); const s = getComputedStyle(e)
      out.push(`${lbl} x ${Math.round(b.left*100)/100}..${Math.round(b.right*100)/100} y ${Math.round((b.top+scrollY)*100)/100}..${Math.round((b.bottom+scrollY)*100)/100} m ${parseFloat(s.marginLeft)||0}/${parseFloat(s.marginRight)||0} p ${parseFloat(s.paddingLeft)||0}/${parseFloat(s.paddingRight)||0}`) }
    d('toggle  ', document.querySelector('.slick-autoplay-toggle-button'))
    const ul = document.querySelector('#content-abstract-hero .slick-dots')
    d('ul dots ', ul)
    if (ul) [...ul.children].forEach((li,i) => { d('  li'+i, li); const bt = li.querySelector('button'); if (bt) d('    btn', bt) })
    return out.join('\n')
  })))
  await pg.close()
}
await b.close(); srv.kill()
