// L'hero di `banner` misurato con il CAROSELLO FERMATO SULLA SLIDE 0.
//
// PERCHE' ESISTE: `.hero-h-scroll` e' uno slick in autoplay. Misurando
// `.slick-slide.slick-active` a larghezze diverse si misurano SLIDE DIVERSE
// (a 414 esce mode-light con .container, a 768 mode-dark con .container-fluid)
// e se ne ricava una falsa "risposta al breakpoint". Qui si mette in pausa,
// si torna alla slide 0 e si aspetta la fine della transizione.
//
// USO: node scratchpad/riconciliazione/hero-kit.mjs larghezza[,larghezza]
import { readdirSync, existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'

const ROOT = new URL('../..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8185
const LARG = (process.argv[2] || '414,768,1024,1334').split(',').map(Number)

const chrome = () => {
  for (const d of readdirSync('/opt/pw-browsers'))
    for (const c of [join('/opt/pw-browsers', d, 'chrome-linux', 'chrome'),
                     join('/opt/pw-browsers', d, 'chrome-linux', 'headless_shell')])
      if (existsSync(c)) return c
  throw new Error('Chromium non trovato')
}

const riga = readFileSync(join(ROOT, 'scratchpad', 'pagine.tsv'), 'utf8').trim().split('\n')
  .map(r => r.split('\t')).find(([n]) => n === 'banner')
const slug = '__hero_banner.html'
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), riga[1], slug], { cwd: ROOT })

const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: chrome(), args: ['--no-sandbox'] })

for (const L of LARG) {
  const pg = await b.newPage({ viewport: { width: L, height: 1000 }, deviceScaleFactor: 1 })
  await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 45000 })
  await pg.evaluate(() => document.querySelectorAll('img').forEach(i => { i.loading = 'eager' }))
  await pg.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 40)) }
    window.scrollTo(0, 0)
  })
  // ferma il carosello e torna alla slide 0
  const stato = await pg.evaluate(() => {
    const $ = window.jQuery || window.$
    if (!$) return 'jQuery assente'
    const el = $('.hero-h-scroll')
    if (!el.length || !el.hasClass('slick-initialized')) return 'slick non inizializzato'
    try { el.slick('slickPause'); el.slick('slickGoTo', 0, true); return 'fermato su slide 0' }
    catch (e) { return 'errore slick: ' + e.message }
  })
  await pg.waitForTimeout(1200)

  const d = await pg.evaluate(() => {
    const r2 = n => Math.round(n * 100) / 100
    const q = s => document.querySelector(s)
    const h = el => el ? r2(el.getBoundingClientRect().height) : null
    const marg = el => { if (!el) return null; const s = getComputedStyle(el); return `${parseFloat(s.marginTop) || 0}/${parseFloat(s.marginBottom) || 0}` }
    const s0 = q('.hero-h-scroll .slick-slide[data-slick-index="0"]')
    const attiva = q('.hero-h-scroll .slick-slide.slick-active')
    const dentro = s0 ? [...s0.querySelectorAll('*')].slice(0, 6).map(e => {
      const cls = (e.className && e.className.baseVal !== undefined ? e.className.baseVal : e.className) || ''
      const st = getComputedStyle(e)
      return `${e.tagName.toLowerCase()}.${String(cls).trim().split(/\s+/).join('.')} h=${r2(e.getBoundingClientRect().height)} p=${parseFloat(st.paddingTop) || 0}/${parseFloat(st.paddingBottom) || 0}`
    }) : []
    return {
      indiceAttivo: attiva ? attiva.getAttribute('data-slick-index') : null,
      multiwrap: h(q('main > .content.content-multiwrap')),
      multiwrapMargine: marg(q('main > .content.content-multiwrap')),
      heroScroll: h(q('.hero-h-scroll')),
      heroScrollMargine: marg(q('.hero-h-scroll')),
      slickList: h(q('.hero-h-scroll .slick-list')),
      slickListMargine: marg(q('.hero-h-scroll .slick-list')),
      slide0: h(s0),
      dentro
    }
  })
  console.log(`\n=== banner hero @ ${L} — ${stato}, slide attiva ${d.indiceAttivo} ===`)
  console.log(`  .content-multiwrap   ${d.multiwrap}   margini ${d.multiwrapMargine}`)
  console.log(`  .hero-h-scroll       ${d.heroScroll}   margini ${d.heroScrollMargine}`)
  console.log(`  .slick-list          ${d.slickList}   margini ${d.slickListMargine}`)
  console.log(`  slide[0]             ${d.slide0}`)
  for (const r of d.dentro) console.log(`      ${r}`)
  await pg.close()
}
await b.close(); srv.kill()
