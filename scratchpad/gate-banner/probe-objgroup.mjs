import { readdirSync, existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
const ROOT = new URL('../..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current'); const PORTA = 8195
const chrome = () => { for (const d of readdirSync('/opt/pw-browsers')) for (const c of [join('/opt/pw-browsers', d, 'chrome-linux', 'chrome'), join('/opt/pw-browsers', d, 'chrome-linux', 'headless_shell')]) if (existsSync(c)) return c; throw new Error('no chromium') }
const riga = readFileSync(join(ROOT, 'scratchpad', 'pagine.tsv'), 'utf8').trim().split('\t' === '' ? '\n' : '\n').map(r => r.split('\t')).find(([n]) => n === 'banner')
const slug = '__probe_obj.html'
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), riga[1], slug], { cwd: ROOT })
const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: chrome(), args: ['--no-sandbox'] })
for (const L of [414, 768, 1024, 1334]) {
  const pg = await b.newPage({ viewport: { width: L, height: 1000 }, deviceScaleFactor: 1 })
  await pg.addInitScript(() => { Object.defineProperty(HTMLImageElement.prototype, 'loading', { get: () => 'eager', set() {} }) })
  await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 45000 })
  await pg.evaluate(() => { const $ = window.jQuery || window.$; const el = $ && $('.hero-h-scroll'); if (el && el.length && el.hasClass('slick-initialized')) { el.slick('slickPause'); el.slick('slickGoTo', 0, true) } })
  await pg.waitForTimeout(1500)
  const d = await pg.evaluate(() => {
    const S = '.hero-h-scroll .slick-slide[data-slick-index="0"] '
    const banda = document.querySelector(S + '.content-wrap').getBoundingClientRect()
    const g = document.querySelector(S + '.animation-objgroup')
    if (!g) return ['objgroup assente']
    const gc = g.className
    const out = ['objgroup class="' + gc + '"  box ' + Math.round(g.getBoundingClientRect().left) + '..' + Math.round(g.getBoundingClientRect().right)]
    let i = 0
    for (const s of g.children) {
      const r = s.getBoundingClientRect(); const st = getComputedStyle(s)
      const vis = r.bottom > banda.top && r.top < banda.bottom && r.right > 0 && r.left < banda.right
      out.push(`  [${i++}] ${s.className || '(no class)'}  x ${Math.round((r.left - banda.left)*100)/100}..${Math.round((r.right - banda.left)*100)/100}  y ${Math.round((r.top - banda.top)*100)/100}..${Math.round((r.bottom - banda.top)*100)/100}  ${Math.round(r.width*100)/100}x${Math.round(r.height*100)/100}  bg=${st.backgroundColor} bgi=${(st.backgroundImage||'none').slice(0,60)} r=${st.borderRadius} op=${st.opacity} tr=${st.transform} ${vis ? 'VISIBILE' : ''}`)
    }
    return out
  })
  console.log(`\n=== ${L} ===\n` + d.join('\n'))
  await pg.close()
}
await b.close(); srv.kill()
