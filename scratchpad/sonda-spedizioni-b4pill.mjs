// Interno della pillola `main-pills-collection-link` del blocco 4, alle 4 bande.
import { readdirSync, existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { INIT_EAGER, attendiImmagini } from '../tools/gate/eager.mjs'

const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8298
const LARG = [414, 768, 1024, 1200]
const chrome = () => {
  for (const d of readdirSync('/opt/pw-browsers'))
    for (const c of [join('/opt/pw-browsers', d, 'chrome-linux', 'chrome'),
                     join('/opt/pw-browsers', d, 'chrome-linux', 'headless_shell')])
      if (existsSync(c)) return c
  throw new Error('Chromium non trovato')
}
const righe = readFileSync(join(ROOT, 'scratchpad', 'pagine.tsv'), 'utf8').trim().split('\n').map(r => r.split('\t'))
const riga = righe.find(([n]) => n === 'cerca-spedizioni')
const slug = '__sp4p_cerca-spedizioni.html'
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), riga[1], slug], { cwd: ROOT })
const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: chrome(), args: ['--no-sandbox'] })
const esito = {}
for (const L of LARG) {
  const pg = await b.newPage({ viewport: { width: L, height: 1000 }, deviceScaleFactor: 1 })
  await pg.addInitScript(INIT_EAGER)
  await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 45000 })
  await attendiImmagini(pg)
  esito[L] = await pg.evaluate(() => {
    const r2 = n => Math.round(n * 100) / 100
    const g = e => getComputedStyle(e)
    const d = e => ({
      t: e.tagName.toLowerCase() + (e.className ? '.' + e.className.toString().trim().split(/\s+/).join('.') : ''),
      h: r2(e.getBoundingClientRect().height),
      m: `${g(e).marginTop}/${g(e).marginBottom}`, p: `${g(e).paddingTop}/${g(e).paddingBottom}`,
      b: g(e).borderTopWidth + '/' + g(e).borderBottomWidth, mh: g(e).minHeight,
      fs: g(e).fontSize + '/' + g(e).lineHeight,
    })
    const alb = (e, k) => { const o = d(e); if (k > 0) o.f = [...e.children].map(c => alb(c, k - 1)); return o }
    const bl = [...document.querySelectorAll('main > .content')]
    const p4 = bl[3].querySelector('.main-pills-collection-link')
    // blocco 3: la prima card
    const c3 = bl[2].querySelectorAll('.content-wrap')[1].querySelector('.col-sm-4')
    return { pill4: alb(p4, 6), card3: alb(c3, 4) }
  })
  await pg.close()
}
await b.close(); srv.kill()
console.log(JSON.stringify(esito))
