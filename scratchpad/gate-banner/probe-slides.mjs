// Le cinque slide dell'hero di `banner`: modo chiaro/scuro, sfondo, colori del
// testo e asset, alle quattro larghezze.
import { readdirSync, existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
const ROOT = new URL('../..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current'); const PORTA = 8203
const chrome = () => { for (const d of readdirSync('/opt/pw-browsers')) for (const c of [join('/opt/pw-browsers', d, 'chrome-linux', 'chrome'), join('/opt/pw-browsers', d, 'chrome-linux', 'headless_shell')]) if (existsSync(c)) return c; throw new Error('no chromium') }
const riga = readFileSync(join(ROOT, 'scratchpad', 'pagine.tsv'), 'utf8').trim().split('\n').map(r => r.split('\t')).find(([n]) => n === 'banner')
const slug = '__probe_slides.html'
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), riga[1], slug], { cwd: ROOT })
const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: chrome(), args: ['--no-sandbox'] })
for (const L of (process.argv[2] || '1334,414').split(',').map(Number)) {
  const pg = await b.newPage({ viewport: { width: L, height: 1000 }, deviceScaleFactor: 1 })
  await pg.addInitScript(() => { Object.defineProperty(HTMLImageElement.prototype, 'loading', { get: () => 'eager', set() {} }) })
  await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 45000 })
  await pg.waitForTimeout(700)
  console.log('\n=== ' + L + ' ===\n' + (await pg.evaluate(() => {
    const out = []
    document.querySelectorAll('.hero-h-scroll .slick-slide').forEach(s => {
      const idx = s.getAttribute('data-slick-index')
      const w = s.querySelector('.content-wrap')
      if (!w) { out.push(idx + ': niente content-wrap'); return }
      const cs = getComputedStyle(w)
      const h1 = s.querySelector('.abstract-heading')
      const nota = s.querySelector('.fs-extrasmall')
      const pill = s.querySelector('.advantage-detail-spec-boxed')
      const btn = s.querySelector('.btn')
      const pic = s.querySelector('picture img')
      const pat = s.querySelector('.picture-pattern')
      const col = e => e ? getComputedStyle(e).color : '-'
      const bordo = e => e ? getComputedStyle(e).borderColor : '-'
      out.push(`slide ${idx}  classi="${w.className}"`)
      out.push(`   bg=${cs.backgroundColor}  bgImg=${(cs.backgroundImage||'none').replace(/^url\("[^"]*\//,'…/').slice(0,60)}`)
      out.push(`   titolo=${col(h1)}  nota=${col(nota)}  pillola testo=${col(pill)} bordo=${bordo(pill)}`)
      out.push(`   btn=${btn?getComputedStyle(btn).backgroundColor+' / '+getComputedStyle(btn).color+' cls='+btn.className:'-'}`)
      out.push(`   foto=${pic?(pic.currentSrc||'').split('/').pop()+' '+Math.round(pic.getBoundingClientRect().width)+'x'+Math.round(pic.getBoundingClientRect().height):'-'}`)
      out.push(`   pattern=${pat?getComputedStyle(pat).backgroundImage.replace(/^url\("[^"]*\//,'…/').slice(0,44)+' '+Math.round(pat.getBoundingClientRect().width)+'x'+Math.round(pat.getBoundingClientRect().height):'-'}`)
    })
    return out.join('\n')
  })))
  await pg.close()
}
await b.close(); srv.kill()
