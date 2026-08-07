// Barra di progresso del carosello hero: verifica VISIVA + misura.
// La resa NON e' nel CSS: `createHeroProg` (poste-it.js 452-517) scrive stili INLINE
//   riposo/inattivo : background #909194, border 1px #909194        (stopHeroProg)
//   attivo animato  : border 1px #0047bb, background linear-gradient(90deg, #0047bb, N%, transparent N%)
// Quindi `backgroundColor` da' `transparent` sull'attivo e la misura precedente ha perso il gradiente:
// va letto `backgroundImage`. Lo scatto e' d'elemento a deviceScaleFactor 4.
import { readdirSync, existsSync, mkdirSync } from 'node:fs'; import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
const ROOT = new URL('..', import.meta.url).pathname, KIT = join(ROOT, 'kit_posteit_current'), PORTA = 8151
const OUT = join(ROOT, 'scratchpad', 'progbar'); mkdirSync(OUT, { recursive: true })
function chr() { for (const d of readdirSync('/opt/pw-browsers')) for (const c of [join('/opt/pw-browsers', d, 'chrome-linux', 'chrome'), join('/opt/pw-browsers', d, 'chrome-linux', 'headless_shell')]) if (existsSync(c)) return c }
const { chromium } = await import('playwright-core')
const s = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' }); await new Promise(r => setTimeout(r, 700))
const b = await chromium.launch({ executablePath: chr(), args: ['--no-sandbox'] })
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), '/pages/posteit/home.shtml', '__gate_pb.html'], { cwd: ROOT })
for (const larghezza of [375, 768, 992, 1200]) {
  const pg = await b.newPage({ viewport: { width: larghezza, height: 900 }, deviceScaleFactor: 4 })
  await pg.goto(`http://localhost:${PORTA}/__gate_pb.html`, { waitUntil: 'networkidle' })
  // lasciar correre l'autoplay: il gradiente cresce di 1% ogni 80ms
  await pg.waitForTimeout(2600)
  const r = await pg.evaluate(() => {
    const barra = document.querySelector('#content-abstract-hero .slick-dots-hero-progressive')
    if (!barra) return { errore: 'barra assente' }
    const ul = barra.querySelector('.slick-dots')
    const voci = Array.from(ul.querySelectorAll('li')).map(li => {
      const bt = li.querySelector('button'), c = getComputedStyle(bt), rb = bt.getBoundingClientRect(), rl = li.getBoundingClientRect()
      return {
        attivo: li.classList.contains('slick-active'),
        li: { w: +rl.width.toFixed(2), h: +rl.height.toFixed(2), ml: getComputedStyle(li).marginLeft, mr: getComputedStyle(li).marginRight },
        btn: { w: +rb.width.toFixed(2), h: +rb.height.toFixed(2) },
        bgColor: c.backgroundColor,
        bgImage: (c.backgroundImage || '').slice(0, 120),
        bordo: c.borderWidth + ' ' + c.borderStyle + ' ' + c.borderColor,
        raggio: c.borderRadius,
        boxSizing: c.boxSizing,
        padding: c.padding
      }
    })
    const rbar = ul.getBoundingClientRect()
    const prog = barra.querySelector('.prog-dots')
    return {
      barra: { w: +barra.getBoundingClientRect().width.toFixed(2), h: +barra.getBoundingClientRect().height.toFixed(2) },
      ul: { w: +rbar.width.toFixed(2), h: +rbar.height.toFixed(2), textAlign: getComputedStyle(ul).textAlign },
      progDots: prog ? { display: getComputedStyle(prog).display, box: prog.getBoundingClientRect().toJSON() } : null,
      voci
    }
  })
  console.log('\n=== ' + larghezza + ' ===')
  console.log(JSON.stringify(r, null, 1))
  const el = await pg.$('#content-abstract-hero .slick-dots-hero-progressive .slick-dots')
  if (el) await el.screenshot({ path: join(OUT, 'kit-' + larghezza + '.png') })
  await pg.close()
}
await b.close(); s.kill()
