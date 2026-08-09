import { readdirSync, existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
const ROOT = new URL('../..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current'); const PORTA = 8199
const chrome = () => { for (const d of readdirSync('/opt/pw-browsers')) for (const c of [join('/opt/pw-browsers', d, 'chrome-linux', 'chrome'), join('/opt/pw-browsers', d, 'chrome-linux', 'headless_shell')]) if (existsSync(c)) return c; throw new Error('no chromium') }
const riga = readFileSync(join(ROOT, 'scratchpad', 'pagine.tsv'), 'utf8').trim().split('\n').map(r => r.split('\t')).find(([n]) => n === 'banner')
const slug = '__probe_tb.html'
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), riga[1], slug], { cwd: ROOT })
const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: chrome(), args: ['--no-sandbox'] })
for (const L of [1334, 768]) {
  const pg = await b.newPage({ viewport: { width: L, height: 1000 }, deviceScaleFactor: 1 })
  await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 45000 })
  await pg.waitForTimeout(400)
  const d = await pg.evaluate(() => {
    const out = []
    const desc = (lbl, e) => { const b = e.getBoundingClientRect(); const s = getComputedStyle(e)
      out.push(`${lbl} <${e.tagName.toLowerCase()}.${(e.className||'').toString().trim().split(/\s+/).join('.')}>  x ${Math.round(b.left*100)/100}..${Math.round(b.right*100)/100} y ${Math.round(b.top*100)/100}..${Math.round(b.bottom*100)/100}  f ${s.fontSize}/${s.lineHeight} ${s.fontWeight}  p ${parseFloat(s.paddingLeft)||0}/${parseFloat(s.paddingRight)||0} ${parseFloat(s.paddingTop)||0}/${parseFloat(s.paddingBottom)||0}  m ${parseFloat(s.marginLeft)||0}/${parseFloat(s.marginRight)||0}  bb=${s.borderBottom} "${(e.textContent||'').trim().slice(0,16)}"`) }
    const ul = document.querySelector('header ul')
    const cont = ul.closest('.container, .container-fluid')
    if (cont) desc('container', cont)
    desc('ul       ', ul)
    ;[...ul.children].forEach((li,i) => { desc('  li'+i, li); [...li.children].forEach((c,j) => { desc('    a'+j, c); [...c.children].forEach((g,k)=>desc('      g'+k, g)) }) })
    // barra e riga attiva
    const att = ul.querySelector('.active, [class*=active]')
    if (att) { const cs = getComputedStyle(att, '::after'); out.push('  ::after su .active: ' + cs.content + ' h=' + cs.height + ' w=' + cs.width + ' bg=' + cs.backgroundColor + ' r=' + cs.borderRadius + ' bottom=' + cs.bottom + ' left=' + cs.left) }
    return out
  })
  console.log(`\n=== ${L} ===\n` + d.join('\n'))
  await pg.close()
}
await b.close(); srv.kill()
