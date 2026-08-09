import { readdirSync, existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
const ROOT = new URL('../..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current'); const PORTA = 8201
const chrome = () => { for (const d of readdirSync('/opt/pw-browsers')) for (const c of [join('/opt/pw-browsers', d, 'chrome-linux', 'chrome'), join('/opt/pw-browsers', d, 'chrome-linux', 'headless_shell')]) if (existsSync(c)) return c; throw new Error('no chromium') }
const riga = readFileSync(join(ROOT, 'scratchpad', 'pagine.tsv'), 'utf8').trim().split('\n').map(r => r.split('\t')).find(([n]) => n === 'banner')
const slug = '__probe_pausa.html'
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), riga[1], slug], { cwd: ROOT })
const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: chrome(), args: ['--no-sandbox'] })
const pg = await b.newPage({ viewport: { width: 1334, height: 1000 }, deviceScaleFactor: 1 })
await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 45000 })
await pg.waitForTimeout(700)
console.log(await pg.evaluate(() => {
  const b = document.querySelector('.slick-autoplay-toggle-button')
  if (!b) return 'assente'
  const r = b.getBoundingClientRect()
  const out = [`button x ${Math.round(r.left)}..${Math.round(r.right)} y ${Math.round(r.top+scrollY)}..${Math.round(r.bottom+scrollY)}  html=${b.innerHTML.replace(/\s+/g,' ').slice(0,400)}`]
  b.querySelectorAll('*').forEach(e => { const q=e.getBoundingClientRect(); const s=getComputedStyle(e)
    out.push(`  ${e.tagName.toLowerCase()}.${(e.getAttribute('class')||'')} x ${Math.round(q.left*100)/100}..${Math.round(q.right*100)/100} y ${Math.round((q.top+scrollY)*100)/100}..${Math.round((q.bottom+scrollY)*100)/100} fill=${s.fill} stroke=${s.stroke} color=${s.color} display=${s.display}`) })
  return out.join('\n')
}))
await pg.close(); await b.close(); srv.kill()
