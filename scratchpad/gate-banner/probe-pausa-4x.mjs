import { readdirSync, existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
const ROOT = new URL('../..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current'); const PORTA = 8204
const chrome = () => { for (const d of readdirSync('/opt/pw-browsers')) for (const c of [join('/opt/pw-browsers', d, 'chrome-linux', 'chrome'), join('/opt/pw-browsers', d, 'chrome-linux', 'headless_shell')]) if (existsSync(c)) return c; throw new Error('no chromium') }
const riga = readFileSync(join(ROOT, 'scratchpad', 'pagine.tsv'), 'utf8').trim().split('\n').map(r => r.split('\t')).find(([n]) => n === 'banner')
const slug = '__probe_p4.html'
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), riga[1], slug], { cwd: ROOT })
const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: chrome(), args: ['--no-sandbox'] })
const pg = await b.newPage({ viewport: { width: 1334, height: 1000 }, deviceScaleFactor: 4 })
await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 45000 })
await pg.addStyleTag({ content: '*,*::before,*::after{animation:none!important;transition:none!important}' })
await pg.waitForTimeout(600)
const el = await pg.$('.slick-autoplay-toggle-button')
console.log('button box', JSON.stringify(await el.boundingBox()))
await el.screenshot({ path: join(ROOT, 'scratchpad', 'gate-banner', 'pausa-kit-4x.png') })
const span = await pg.$('.slick-pause-icon')
console.log('span box', JSON.stringify(await span.boundingBox()))
console.log(await pg.evaluate(() => { const s = getComputedStyle(document.querySelector('.slick-pause-icon'), '::before')
  return 'span ::before content=' + s.content + ' font=' + s.fontFamily + ' ' + s.fontSize + ' color=' + s.color }))
await pg.close(); await b.close(); srv.kill()
