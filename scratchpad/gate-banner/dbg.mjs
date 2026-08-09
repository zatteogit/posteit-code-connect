import { readdirSync, existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
const ROOT = new URL('../..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current'); const PORTA = 8197
const chrome = () => { for (const d of readdirSync('/opt/pw-browsers')) for (const c of [join('/opt/pw-browsers', d, 'chrome-linux', 'chrome'), join('/opt/pw-browsers', d, 'chrome-linux', 'headless_shell')]) if (existsSync(c)) return c; throw new Error('no chromium') }
const riga = readFileSync(join(ROOT, 'scratchpad', 'pagine.tsv'), 'utf8').trim().split('\n').map(r => r.split('\t')).find(([n]) => n === 'banner')
const slug = '__dbg.html'
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), riga[1], slug], { cwd: ROOT })
const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: chrome(), args: ['--no-sandbox'] })
for (const L of [414, 768]) {
  const pg = await b.newPage({ viewport: { width: L, height: 1000 }, deviceScaleFactor: 1 })
  await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 45000 })
  await pg.evaluate(() => document.querySelectorAll('img').forEach(i => { i.loading = 'eager' }))
  await pg.evaluate(async () => { const h = document.body.scrollHeight; for (let y = 0; y < h; y += 600) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 40)) } window.scrollTo(0, 0); document.querySelectorAll('*').forEach(n => { n.scrollTop = 0; n.scrollLeft = 0 }) })
  const info = await pg.evaluate(() => {
    const $ = window.jQuery || window.$
    const el = $('.slick-initialized')
    const out = ['n=' + el.length]
    el.each(function () { out.push(' - ' + this.className) ; try { $(this).slick('slickPause'); $(this).slick('slickGoTo', 0, true) } catch (e) { out.push('   errore ' + e.message) } })
    return out
  })
  await pg.waitForTimeout(1200)
  const dopo = await pg.evaluate(() => [...document.querySelectorAll('.slick-initialized')].map(s => {
    const a = s.querySelector('.slick-slide.slick-current')
    return s.className.split(' ')[0] + '=' + (a ? a.getAttribute('data-slick-index') : '?')
  }))
  console.log(L, info.join('\n'), '\n  dopo:', dopo.join(', '))
  await pg.close()
}
await b.close(); srv.kill()
