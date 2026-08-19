// Scomposizione di un blocco `main > .content` di una pagina, alle 4 bande.
// uso: node scratchpad/sonda-landing-blk.mjs <pagina> <indice> [profondita]
import { readdirSync, existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { INIT_EAGER, attendiImmagini } from '../tools/gate/eager.mjs'
const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8322
const PAGINA = process.argv[2] || 'landing'
const IDX = Number(process.argv[3] ?? 7)
const PROF = Number(process.argv[4] ?? 5)
const chrome = () => { for (const d of readdirSync('/opt/pw-browsers')) for (const c of [join('/opt/pw-browsers', d, 'chrome-linux', 'chrome'), join('/opt/pw-browsers', d, 'chrome-linux', 'headless_shell')]) if (existsSync(c)) return c; throw new Error('x') }
const righe = readFileSync(join(ROOT, 'scratchpad', 'pagine.tsv'), 'utf8').trim().split('\n').map(r => r.split('\t'))
const riga = righe.find(([n]) => n === PAGINA)
const slug = `__lblk_${PAGINA}.html`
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
  out[L] = await pg.evaluate(([i, prof]) => {
    const r = n => Math.round(n * 100) / 100
    const g = e => getComputedStyle(e)
    const d = e => ({
      t: e.tagName.toLowerCase() + (e.className && typeof e.className === 'string' ? '.' + e.className.trim().split(/\s+/).join('.') : ''),
      h: r(e.getBoundingClientRect().height), w: r(e.getBoundingClientRect().width),
      m: `${g(e).marginTop}/${g(e).marginBottom}`, p: `${g(e).paddingTop}/${g(e).paddingBottom}`,
      fs: g(e).fontSize + '/' + g(e).lineHeight + '/' + g(e).fontWeight,
      txt: e.children.length ? undefined : (e.textContent || '').trim().slice(0, 36),
    })
    const alb = (e, k) => { const o = d(e); if (k > 0) o.f = [...e.children].map(c => alb(c, k - 1)); return o }
    const bl = [...document.querySelectorAll('main > .content')][i]
    return alb(bl, prof)
  }, [IDX, PROF])
  await pg.close()
}
await b.close(); srv.kill()
console.log(JSON.stringify(out))
