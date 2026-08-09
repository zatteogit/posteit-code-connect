import { readdirSync, existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
const ROOT = new URL('../..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current'); const PORTA = 8202
const chrome = () => { for (const d of readdirSync('/opt/pw-browsers')) for (const c of [join('/opt/pw-browsers', d, 'chrome-linux', 'chrome'), join('/opt/pw-browsers', d, 'chrome-linux', 'headless_shell')]) if (existsSync(c)) return c; throw new Error('no chromium') }
const riga = readFileSync(join(ROOT, 'scratchpad', 'pagine.tsv'), 'utf8').trim().split('\n').map(r => r.split('\t')).find(([n]) => n === 'banner')
const slug = '__probe_nx.html'
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), riga[1], slug], { cwd: ROOT })
const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: chrome(), args: ['--no-sandbox'] })
for (const L of [414, 768, 1334]) {
  const pg = await b.newPage({ viewport: { width: L, height: 1000 }, deviceScaleFactor: 1 })
  await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 45000 })
  await pg.waitForTimeout(400)
  console.log('\n=== ' + L + ' ===\n' + (await pg.evaluate(() => {
    const out = []
    const d = (lbl, e) => { if (!e) { out.push(lbl + ' assente'); return } const b = e.getBoundingClientRect(); const s = getComputedStyle(e)
      out.push(`${lbl} <${e.tagName.toLowerCase()}.${(e.getAttribute('class')||'').slice(0,34)}> x ${Math.round(b.left*100)/100}..${Math.round(b.right*100)/100} y ${Math.round(b.top*100)/100}..${Math.round(b.bottom*100)/100} p ${parseFloat(s.paddingLeft)||0}/${parseFloat(s.paddingRight)||0} bg=${s.backgroundColor} r=${s.borderRadius} f=${s.fontSize}/${s.lineHeight}`) }
    const a = document.querySelector('.navbar-nav .navbar-object')
    d('navbar a  ', a)
    if (a) [...a.children].forEach((c,i) => { d('  figlio'+i, c); [...c.children].forEach((g,j)=>d('    g'+j,g)) })
    d('brand     ', document.querySelector('.navbar-brand'))
    d('logo img  ', document.querySelector('.navbar-brand img, .navbar-brand svg'))
    const s2 = document.querySelectorAll('.navbar-nav')[1]
    d('nav destra', s2)
    if (s2) d('  a', s2.querySelector('a'))
    return out.join('\n')
  })))
  await pg.close()
}
await b.close(); srv.kill()
