import { readdirSync, existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
const ROOT = new URL('../..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current'); const PORTA = 8200
const chrome = () => { for (const d of readdirSync('/opt/pw-browsers')) for (const c of [join('/opt/pw-browsers', d, 'chrome-linux', 'chrome'), join('/opt/pw-browsers', d, 'chrome-linux', 'headless_shell')]) if (existsSync(c)) return c; throw new Error('no chromium') }
const riga = readFileSync(join(ROOT, 'scratchpad', 'pagine.tsv'), 'utf8').trim().split('\n').map(r => r.split('\t')).find(([n]) => n === 'banner')
const slug = '__probe_fr.html'
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), riga[1], slug], { cwd: ROOT })
const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: chrome(), args: ['--no-sandbox'] })
for (const L of [1334, 414]) {
  const pg = await b.newPage({ viewport: { width: L, height: 1000 }, deviceScaleFactor: 1 })
  await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 45000 })
  await pg.waitForTimeout(400)
  const d = await pg.evaluate(() => {
    const out = []
    const desc = (lbl, e) => { if (!e) { out.push(lbl + ' assente'); return } const b = e.getBoundingClientRect(); const s = getComputedStyle(e)
      out.push(`${lbl} <${e.tagName.toLowerCase()}.${(e.className||'').toString().trim().split(/\s+/).join('.').slice(0,40)}>  x ${Math.round(b.left*100)/100}..${Math.round(b.right*100)/100} y ${Math.round(b.top*100)/100}..${Math.round(b.bottom*100)/100}  p ${parseFloat(s.paddingLeft)||0}/${parseFloat(s.paddingRight)||0}  m ${parseFloat(s.marginLeft)||0}/${parseFloat(s.marginRight)||0}  f ${s.fontSize}/${s.lineHeight} ${s.fontWeight}  "${(e.textContent||'').replace(/\s+/g,' ').trim().slice(0,20)}"`) }
    // fedbar: tutto cio' che sta nella riga 0..44 sul lato destro
    const fed = document.querySelector('header .container')
    desc('fedbar container', fed)
    document.querySelectorAll('header .container > *').forEach((e,i) => desc('  figlio'+i, e))
    const dx = document.querySelectorAll('header .nav')
    dx.forEach((u,i) => { desc('  nav'+i, u); [...u.children].forEach((li,j) => { desc('    li'+j, li); [...li.children].forEach((a,k)=>desc('      a'+k,a)) }) })
    desc('navbar-wrap', document.querySelector('.navbar-wrap'))
    desc('riga2 container', document.querySelectorAll('header .container')[1])
    return out
  })
  console.log(`\n=== ${L} ===\n` + d.join('\n'))
  await pg.close()
}
await b.close(); srv.kill()
