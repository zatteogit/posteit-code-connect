// Il CTA del carosello hero di home: e' su fondo scuro nel kit? di che colore rende?
import { readdirSync, existsSync } from 'node:fs'; import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
const ROOT = new URL('..', import.meta.url).pathname, KIT = join(ROOT, 'kit_posteit_current'), PORTA = 8127
function chr() { for (const d of readdirSync('/opt/pw-browsers')) for (const c of [join('/opt/pw-browsers', d, 'chrome-linux', 'chrome'), join('/opt/pw-browsers', d, 'chrome-linux', 'headless_shell')]) if (existsSync(c)) return c }
const { chromium } = await import('playwright-core')
const s = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' }); await new Promise(r => setTimeout(r, 700))
const b = await chromium.launch({ executablePath: chr(), args: ['--no-sandbox'] })
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), '/pages/posteit/home.shtml', '__gate_hero.html'], { cwd: ROOT })
for (const larghezza of [375, 768, 992, 1200]) {
  const pg = await b.newPage({ viewport: { width: larghezza, height: 900 } })
  await pg.goto(`http://localhost:${PORTA}/__gate_hero.html`, { waitUntil: 'networkidle' })
  const r = await pg.evaluate(() => {
    const g = (el, ...p) => { if (!el) return null; const s = getComputedStyle(el); const o = {}; for (const k of p) o[k] = s[k]; return o }
    const hero = document.querySelector('#content-abstract-hero')
    const slide = hero && hero.querySelector('.slick-slide:not(.slick-cloned), .picture-wrap, .content-wrap')
    const btns = hero ? Array.from(hero.querySelectorAll('.btn')).slice(0, 3) : []
    return {
      classiHero: hero ? hero.className : null,
      antenatiDark: hero ? Array.from(hero.querySelectorAll('.mode-dark')).length : 0,
      classiSlide: slide ? slide.className : null,
      titolo: g(hero && hero.querySelector('h1, h2, .h1, .h2'), 'color'),
      bottoni: btns.map(x => ({ classi: x.className, dentroDark: !!x.closest('.mode-dark'), ...g(x, 'color', 'backgroundColor', 'borderColor') }))
    }
  })
  await pg.close(); console.log('\n== ' + larghezza + ' =='); console.log(JSON.stringify(r, null, 1))
}
await b.close(); s.kill()
