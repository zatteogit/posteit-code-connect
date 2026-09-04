// Stato APERTO dell'accordion del footer: il kit lo rende chiuso, si apre con un click.
import { readdirSync, existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { INIT_EAGER, attendiImmagini } from '../tools/gate/eager.mjs'
const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8317
const chrome = () => { for (const d of readdirSync('/opt/pw-browsers')) for (const c of [join('/opt/pw-browsers', d, 'chrome-linux', 'chrome'), join('/opt/pw-browsers', d, 'chrome-linux', 'headless_shell')]) if (existsSync(c)) return c; throw new Error('x') }
const righe = readFileSync(join(ROOT, 'scratchpad', 'pagine.tsv'), 'utf8').trim().split('\n').map(r => r.split('\t'))
const riga = righe.find(([n]) => n === 'cerca')
const slug = '__ap_cerca.html'
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), riga[1], slug], { cwd: ROOT })
const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: chrome(), args: ['--no-sandbox'] })
const out = {}
for (const L of [414, 768]) {
  const pg = await b.newPage({ viewport: { width: L, height: 1000 } })
  await pg.addInitScript(INIT_EAGER)
  await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 45000 })
  await attendiImmagini(pg)
  const misura = () => pg.evaluate(() => {
    const r = n => Math.round(n*100)/100
    const g = (e,p) => getComputedStyle(e,p)
    const pan = document.querySelectorAll('footer .panel-group-accordion .panel')
    const p0 = pan[0], p1 = pan[1]
    const t0 = p0.querySelector('.accordion-toggle')
    const c0 = p0.querySelector('.panel-collapse')
    const body = p0.querySelector('.panel-body')
    const ul = body && body.querySelector('ul')
    const bb = e => e ? { h: r(e.getBoundingClientRect().height), w: r(e.getBoundingClientRect().width) } : null
    const af = g(t0, ':after')
    return {
      classiToggle: t0.className, aperto: t0.getAttribute('aria-expanded'),
      panel0: bb(p0), panel1: bb(p1), heading: bb(p0.querySelector('.panel-heading')),
      collapse: bb(c0), body: bb(body), ul: bb(ul),
      bodyPad: body && g(body).padding,
      voci: ul ? [...ul.children].map(li => ({ h: r(li.getBoundingClientRect().height), fs: g(li.firstElementChild||li).fontSize, lh: g(li.firstElementChild||li).lineHeight, m: g(li).marginTop+'/'+g(li).marginBottom, txt: li.textContent.trim().slice(0,30) })) : null,
      marker: { content: af.content, fs: af.fontSize, lh: af.lineHeight, top: af.top, left: af.left, fw: af.fontWeight, color: af.color },
    }
  })
  const chiuso = await misura()
  await pg.click('footer .panel-group-accordion .accordion-toggle')
  await pg.waitForTimeout(900)
  const aperto = await misura()
  out[L] = { chiuso, aperto }
  await pg.close()
}
await b.close(); srv.kill()
console.log(JSON.stringify(out, null, 1))
