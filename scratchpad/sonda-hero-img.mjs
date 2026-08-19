// Immagini dell'hero (#content-abstract-hero, slide 0) alle 4 bande.
import { readdirSync, existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { INIT_EAGER, attendiImmagini } from '../tools/gate/eager.mjs'
const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8341
const PAGINA = process.argv[2] || 'landing'
const chrome = () => { for (const d of readdirSync('/opt/pw-browsers')) for (const c of [join('/opt/pw-browsers', d, 'chrome-linux', 'chrome'), join('/opt/pw-browsers', d, 'chrome-linux', 'headless_shell')]) if (existsSync(c)) return c; throw new Error('x') }
const righe = readFileSync(join(ROOT, 'scratchpad', 'pagine.tsv'), 'utf8').trim().split('\n').map(r => r.split('\t'))
const riga = righe.find(([n]) => n === PAGINA)
const slug = `__hi_${PAGINA}.html`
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
  await pg.evaluate(() => { const s = document.querySelector('#content-abstract-hero .slick-slider'); if (s && window.jQuery) { jQuery(s).slick('slickPause'); jQuery(s).slick('slickGoTo', 0, true) } })
  await attendiImmagini(pg)
  out[L] = await pg.evaluate(() => {
    const r = n => Math.round(n * 100) / 100
    const hero = document.querySelector('#content-abstract-hero')
    const sl = hero.querySelector('.slick-slide[data-slick-index="0"]') || hero
    const box = sl.getBoundingClientRect()
    const res = []
    for (const im of sl.querySelectorAll('img, .picture-pattern')) {
      const b = im.getBoundingClientRect(); const s = getComputedStyle(im)
      res.push({ t: im.tagName.toLowerCase() + (im.className && typeof im.className === 'string' ? '.' + im.className.trim().split(/\s+/).join('.') : ''),
        src: (im.currentSrc || im.src || s.backgroundImage || '').split('/').pop().replace(/["')]/g, ''),
        w: r(b.width), h: r(b.height), x: r(b.left - box.left), y: r(b.top - box.top), nat: im.naturalWidth ? im.naturalWidth + 'x' + im.naturalHeight : '' })
    }
    const pw = sl.querySelector('.picture-wrap')
    return { slide: { w: r(box.width), h: r(box.height) }, pictureWrap: pw ? { w: r(pw.getBoundingClientRect().width), h: r(pw.getBoundingClientRect().height), x: r(pw.getBoundingClientRect().left - box.left), y: r(pw.getBoundingClientRect().top - box.top) } : null, img: res }
  })
  await pg.close()
}
await b.close(); srv.kill()
console.log(JSON.stringify(out, null, 1))
