import { readdirSync, existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { INIT_EAGER, attendiImmagini } from '../tools/gate/eager.mjs'
const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8315
const chrome = () => { for (const d of readdirSync('/opt/pw-browsers')) for (const c of [join('/opt/pw-browsers', d, 'chrome-linux', 'chrome'), join('/opt/pw-browsers', d, 'chrome-linux', 'headless_shell')]) if (existsSync(c)) return c; throw new Error('x') }
const righe = readFileSync(join(ROOT, 'scratchpad', 'pagine.tsv'), 'utf8').trim().split('\n').map(r => r.split('\t'))
const riga = righe.find(([n]) => n === 'cerca')
const slug = '__pa_cerca.html'
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), riga[1], slug], { cwd: ROOT })
const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: chrome(), args: ['--no-sandbox'] })
const out = {}
for (const L of [414, 768, 1024, 1200]) {
  const pg = await b.newPage({ viewport: { width: L, height: 1000 } })
  await pg.addInitScript(INIT_EAGER)
  await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 45000 })
  await attendiImmagini(pg)
  out[L] = await pg.evaluate(() => {
    const r = n => Math.round(n*100)/100
    const g = (e, p) => getComputedStyle(e, p)
    const a = document.querySelector('footer .panel-group-accordion .accordion-toggle')
    if (!a) return { errore: 'toggle non trovato' }
    const pg2 = a.closest('.panel-group')
    const bb = a.getBoundingClientRect()
    const cs = g(a), af = g(a, ':after'), be = g(a, ':before')
    return {
      classi: pg2.className,
      toggle: { h: r(bb.height), w: r(bb.width), p: cs.padding, lh: cs.lineHeight, fs: cs.fontSize, pos: cs.position },
      after: { content: af.content, fs: af.fontSize, lh: af.lineHeight, top: af.top, left: af.left, right: af.right,
        pos: af.position, fl: af.float, w: af.width, h: af.height, fw: af.fontWeight, color: af.color },
      before: { content: be.content, fs: be.fontSize, lh: be.lineHeight, top: be.top, left: be.left, pos: be.position, w: be.width, h: be.height },
    }
  })
  await pg.close()
}
await b.close(); srv.kill()
console.log(JSON.stringify(out, null, 1))
