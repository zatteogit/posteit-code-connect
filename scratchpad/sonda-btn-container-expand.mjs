// Per ogni `.btn-container` del kit: quanti `.btn` contiene e quanti portano
// `.btn-xs-expand`. Risponde alla domanda «la classe e' sempre su TUTTI i
// bottoni del contenitore?» — cioe' se il portatore puo' stare sul contenitore.
import { execFileSync, spawn } from 'node:child_process'
import { chromium } from 'playwright-core'
import { join } from 'node:path'
import { readFileSync } from 'node:fs'
import { preparaPagina, attendiImmagini } from './../tools/gate/eager.mjs'
import { trovaChromium } from './../tools/gate/chromium.mjs'

const ROOT = new URL('..', import.meta.url).pathname
const PORTA = 8244
const pagine = readFileSync(join(ROOT, 'scratchpad/pagine.tsv'), 'utf8').trim().split('\n')
  .map(r => r.split('\t'))
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)],
  { cwd: join(ROOT, 'kit_posteit_current'), stdio: 'ignore' })
await new Promise(r => setTimeout(r, 1200))
const br = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
const out = {}
for (const [slug, percorso] of pagine) {
  const file = `__sondaexp_${slug.replace(/[^a-z0-9]/gi, '_')}.html`
  execFileSync('python3', [join(ROOT, 'tools/ssi_inline.py'), percorso, file], { cwd: ROOT })
  const pg = await br.newPage({ viewport: { width: 414, height: 900 }, deviceScaleFactor: 1 })
  await preparaPagina(pg)
  await pg.goto(`http://localhost:${PORTA}/${file}`, { waitUntil: 'networkidle', timeout: 45000 })
  await attendiImmagini(pg)
  const r = await pg.evaluate(() => {
    const res = []
    for (const c of document.querySelectorAll('[class*="btn-container"]')) {
      const btns = [...c.querySelectorAll('.btn')]
      if (!btns.length) continue
      const exp = btns.filter(b => b.classList.contains('btn-xs-expand'))
      const resi = btns.filter(b => b.getBoundingClientRect().width > 0)
      res.push({ cls: c.className, n: btns.length, expand: exp.length,
        resi: resi.length,
        larghezze: resi.map(b => +b.getBoundingClientRect().width.toFixed(2)) })
    }
    return res
  })
  await pg.close()
  const conExp = r.filter(x => x.expand > 0)
  if (conExp.length || r.some(x => x.n > 1)) out[slug] = r
}
await br.close(); srv.kill()
console.log(JSON.stringify(out, null, 1))
