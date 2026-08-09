// Le frecce dell'hero: aspetto reso, scatola, e se la loro presenza restringe
// il contenuto (ipotesi dell'utente: un JS limita la larghezza).
import { readdirSync, existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
const ROOT = new URL('../..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current'); const PORTA = 8206
const chrome = () => { for (const d of readdirSync('/opt/pw-browsers')) for (const c of [join('/opt/pw-browsers', d, 'chrome-linux', 'chrome'), join('/opt/pw-browsers', d, 'chrome-linux', 'headless_shell')]) if (existsSync(c)) return c; throw new Error('no chromium') }
const riga = readFileSync(join(ROOT, 'scratchpad', 'pagine.tsv'), 'utf8').trim().split('\n').map(r => r.split('\t')).find(([n]) => n === 'banner')
const slug = '__probe_fr2.html'
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), riga[1], slug], { cwd: ROOT })
const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: chrome(), args: ['--no-sandbox'] })
for (const L of [414, 1334]) {
  const pg = await b.newPage({ viewport: { width: L, height: 1000 }, deviceScaleFactor: 4 })
  await pg.addInitScript(() => { Object.defineProperty(HTMLImageElement.prototype, 'loading', { get: () => 'eager', set() {} }) })
  await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 45000 })
  await pg.addStyleTag({ content: '*,*::before,*::after{animation:none!important;transition:none!important}' })
  await pg.waitForTimeout(600)
  console.log('\n=== ' + L + ' ===\n' + (await pg.evaluate(() => {
    const out = []
    const d = (lbl, e) => { if (!e) { out.push(lbl + ' ASSENTE'); return } const b = e.getBoundingClientRect(); const s = getComputedStyle(e)
      out.push(`${lbl} x ${Math.round(b.left*100)/100}..${Math.round(b.right*100)/100} y ${Math.round((b.top+scrollY)*100)/100}..${Math.round((b.bottom+scrollY)*100)/100} (${Math.round(b.width*100)/100}x${Math.round(b.height*100)/100})`
        + ` bg=${s.backgroundColor} bgi=${(s.backgroundImage||'none').replace(/^url\("[^"]*\//,'…/').slice(0,44)} bgpos=${s.backgroundPosition} bgsize=${s.backgroundSize}`
        + ` border=${s.border} r=${s.borderRadius} vis=${s.visibility} disp=${s.display} op=${s.opacity} z=${s.zIndex} inline="${(e.getAttribute('style')||'').slice(0,60)}"`) }
    d('hero-arrows', document.querySelector('#content-abstract-hero .hero-arrows'))
    d('  prev     ', document.querySelector('#content-abstract-hero .hero-arrows .slick-prev'))
    d('  prev icon', document.querySelector('#content-abstract-hero .hero-arrows .slick-prev .slick-prev-icon'))
    d('  next     ', document.querySelector('#content-abstract-hero .hero-arrows .slick-next'))
    d('  next icon', document.querySelector('#content-abstract-hero .hero-arrows .slick-next .slick-next-icon'))
    const S = '.hero-h-scroll .slick-slide[data-slick-index="0"] '
    d('container  ', document.querySelector(S + '.container'))
    d('col testo  ', document.querySelector(S + '.col-sm-7.abstract-wrap'))
    d('block      ', document.querySelector(S + '.col-sm-7 .block'))
    return out.join('\n')
  })))
  const el = await pg.$('#content-abstract-hero .hero-arrows .slick-prev')
  if (el) await el.screenshot({ path: join(ROOT, 'scratchpad', 'gate-banner', `freccia-kit-${L}-4x.png`) })
  await pg.close()
}
await b.close(); srv.kill()
