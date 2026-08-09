import { readdirSync, existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
const ROOT = new URL('../..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current'); const PORTA = 8198
const chrome = () => { for (const d of readdirSync('/opt/pw-browsers')) for (const c of [join('/opt/pw-browsers', d, 'chrome-linux', 'chrome'), join('/opt/pw-browsers', d, 'chrome-linux', 'headless_shell')]) if (existsSync(c)) return c; throw new Error('no chromium') }
const riga = readFileSync(join(ROOT, 'scratchpad', 'pagine.tsv'), 'utf8').trim().split('\n').map(r => r.split('\t')).find(([n]) => n === 'banner')
const slug = '__probe_hdr.html'
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), riga[1], slug], { cwd: ROOT })
const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: chrome(), args: ['--no-sandbox'] })
for (const L of [1334, 1024, 768]) {
  const pg = await b.newPage({ viewport: { width: L, height: 1000 }, deviceScaleFactor: 1 })
  await pg.addInitScript(() => { Object.defineProperty(HTMLImageElement.prototype, 'loading', { get: () => 'eager', set() {} }) })
  await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 45000 })
  await pg.waitForTimeout(500)
  const d = await pg.evaluate(() => {
    const out = []
    const desc = (lbl, e) => { if (!e) { out.push(lbl + ': assente'); return }
      const b = e.getBoundingClientRect(); const s = getComputedStyle(e)
      out.push(`${lbl}  x ${Math.round(b.left*100)/100}..${Math.round(b.right*100)/100} y ${Math.round(b.top*100)/100}..${Math.round(b.bottom*100)/100} (${Math.round(b.width*100)/100}x${Math.round(b.height*100)/100})  f ${s.fontSize}/${s.lineHeight} ${s.fontWeight} ${s.color}  m ${parseFloat(s.marginLeft)||0}/${parseFloat(s.marginRight)||0}  p ${parseFloat(s.paddingLeft)||0}/${parseFloat(s.paddingRight)||0} ${parseFloat(s.paddingTop)||0}/${parseFloat(s.paddingBottom)||0}  "${(e.textContent||'').trim().slice(0,18)}"`) }
    const fed = document.querySelector('.header-fedbar, .top-menu, header > div:first-child')
    desc('fedbar   ', fed)
    document.querySelectorAll('header .top-menu-item, header .fedbar a, header nav a').forEach((a,i) => { if (i<10) desc('  voce'+i, a) })
    // il contenitore delle voci
    const ul = document.querySelector('header ul')
    desc('ul       ', ul)
    if (ul) [...ul.children].slice(0,8).forEach((li,i) => desc('  li'+i, li))
    return out
  })
  console.log(`\n=== ${L} ===\n` + d.join('\n'))
  await pg.close()
}
await b.close(); srv.kill()
