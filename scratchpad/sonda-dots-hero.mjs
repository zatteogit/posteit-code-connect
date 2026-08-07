// La barra dei puntini del carosello hero di home, dal DOM renderizzato.
// Ancora: #content-abstract-hero .slick-dots — misura contenitore, voci, bottoni e
// qualunque controllo extra (play/pausa) che sta nella stessa barra.
import { readdirSync, existsSync } from 'node:fs'; import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
const ROOT = new URL('..', import.meta.url).pathname, KIT = join(ROOT, 'kit_posteit_current'), PORTA = 8129
function chr() { for (const d of readdirSync('/opt/pw-browsers')) for (const c of [join('/opt/pw-browsers', d, 'chrome-linux', 'chrome'), join('/opt/pw-browsers', d, 'chrome-linux', 'headless_shell')]) if (existsSync(c)) return c }
const { chromium } = await import('playwright-core')
const s = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' }); await new Promise(r => setTimeout(r, 700))
const b = await chromium.launch({ executablePath: chr(), args: ['--no-sandbox'] })
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), '/pages/posteit/home.shtml', '__gate_dots.html'], { cwd: ROOT })
for (const larghezza of [375, 768, 992, 1200]) {
  const pg = await b.newPage({ viewport: { width: larghezza, height: 900 } })
  await pg.goto(`http://localhost:${PORTA}/__gate_dots.html`, { waitUntil: 'networkidle' })
  await pg.waitForTimeout(1200)
  const r = await pg.evaluate(() => {
    const box = el => { const r = el.getBoundingClientRect(); return { w: +r.width.toFixed(2), h: +r.height.toFixed(2) } }
    const st = (el, ...p) => { const s = getComputedStyle(el); const o = {}; for (const k of p) o[k] = s[k]; return o }
    const hero = document.querySelector('#content-abstract-hero')
    if (!hero) return { assente: true }
    const ul = hero.querySelector('.slick-dots')
    const barra = ul ? ul.parentElement : null
    const voci = ul ? Array.from(ul.children).map(li => {
      const btn = li.querySelector('button')
      return {
        classiLi: li.className, li: box(li),
        btn: btn ? { ...box(btn), ...st(btn, 'backgroundColor', 'borderRadius', 'opacity', 'transition') } : null,
        liStile: st(li, 'marginLeft', 'marginRight', 'width', 'height')
      }
    }) : null
    const extra = barra ? Array.from(barra.children).filter(x => x !== ul).map(x => ({ tag: x.tagName, classi: x.className, ...box(x), ...st(x, 'backgroundColor', 'color') })) : []
    return {
      barra: barra ? { classi: barra.className, ...box(barra), ...st(barra, 'display', 'justifyContent', 'gap', 'padding') } : null,
      ul: ul ? { classi: ul.className, ...box(ul), ...st(ul, 'display', 'gap', 'padding', 'margin') } : null,
      nVoci: voci ? voci.length : 0, voci,
      controlliExtra: extra
    }
  })
  await pg.close(); console.log('\n== ' + larghezza + ' =='); console.log(JSON.stringify(r, null, 1))
}
await b.close(); s.kill()
