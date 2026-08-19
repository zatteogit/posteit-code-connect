// Carosello di .campaign-alfa.campaign-scroll: puntini e frecce, alle 4 bande.
import { readdirSync, existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { INIT_EAGER, attendiImmagini } from '../tools/gate/eager.mjs'
const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8331
const PAGINA = process.argv[2] || 'landing'
const chrome = () => { for (const d of readdirSync('/opt/pw-browsers')) for (const c of [join('/opt/pw-browsers', d, 'chrome-linux', 'chrome'), join('/opt/pw-browsers', d, 'chrome-linux', 'headless_shell')]) if (existsSync(c)) return c; throw new Error('x') }
const righe = readFileSync(join(ROOT, 'scratchpad', 'pagine.tsv'), 'utf8').trim().split('\n').map(r => r.split('\t'))
const riga = righe.find(([n]) => n === PAGINA)
const slug = `__cmp_${PAGINA}.html`
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), riga[1], slug], { cwd: ROOT })
const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: chrome(), args: ['--no-sandbox'] })
const out = {}
for (const L of [414, 768, 1024, 1334]) {
  const pg = await b.newPage({ viewport: { width: L, height: 1000 } })
  await pg.addInitScript(INIT_EAGER)
  await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 60000 })
  await attendiImmagini(pg)
  out[L] = await pg.evaluate(() => {
    const r = n => Math.round(n * 100) / 100
    const g = e => getComputedStyle(e)
    const d = e => { const b = e.getBoundingClientRect(); const s = g(e)
      return { t: e.tagName.toLowerCase() + (e.className && typeof e.className === 'string' ? '.' + e.className.trim().split(/\s+/).join('.') : ''),
        w: r(b.width), h: r(b.height), x: r(b.left), y: r(b.top), pos: s.position, bg: s.backgroundColor, br: s.borderRadius,
        m: `${s.marginTop}/${s.marginRight}/${s.marginBottom}/${s.marginLeft}`, p: `${s.paddingTop}/${s.paddingRight}/${s.paddingBottom}/${s.paddingLeft}`,
        op: s.opacity, disp: s.display, bs: s.border } }
    const res = []
    for (const c of document.querySelectorAll('.campaign-alfa')) {
      const box = c.getBoundingClientRect()
      const dots = c.querySelector('.slick-dots')
      const arr = [...c.querySelectorAll('.slick-arrow, .campaign-alfa-controls, .slick-prev, .slick-next')]
      res.push({ cls: c.className.trim(), box: { w: r(box.width), h: r(box.height) },
        scroll: c.classList.contains('campaign-scroll'),
        dots: dots ? { ...d(dots), rel: { x: r(dots.getBoundingClientRect().left - box.left), y: r(dots.getBoundingClientRect().top - box.top) },
          li: [...dots.children].map(li => ({ ...d(li), btn: li.firstElementChild ? d(li.firstElementChild) : null })) } : null,
        arrows: arr.map(a => ({ ...d(a), rel: { x: r(a.getBoundingClientRect().left - box.left), y: r(a.getBoundingClientRect().top - box.top) } })) })
    }
    return res
  })
  await pg.close()
}
await b.close(); srv.kill()
console.log(JSON.stringify(out, null, 1))
