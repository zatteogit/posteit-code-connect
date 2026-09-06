// Misura dal DOM le celle `col-*` che in Figma restano FIXED senza carrier, per
// dire se il numero congelato e' quello del kit oppure no. Le celle in esame
// stanno quasi tutte in righe ANNIDATE (dentro .tile-col, .panel-body, .col-*),
// dove nessun token `tech/grid/width/*` puo' portarle: la larghezza e' una
// frazione della colonna madre, non della riga di pagina.
import { execFileSync } from 'node:child_process'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright-core'
import { trovaChromium } from '../../tools/gate/chromium.mjs'
import { preparaPagina, attendiImmagini } from '../../tools/gate/eager.mjs'
import { createServer } from 'node:http'
import { readFileSync, existsSync, unlinkSync } from 'node:fs'
import { extname } from 'node:path'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..')
const KIT = join(ROOT, 'kit_posteit_current')

const CASI = [
  { slug: 'bacheca', rel: '/pages/posteit-area/private/myposte/bacheca.shtml', sel: '.panel-tile .tile-col, .panel-tile .row.gx-3, .panel-tile .row.gx-3 > div, .panel-tile .row.gx-3 > div > .tile-wrap' },
  { slug: 'cerca-spedizioni', rel: '/pages/posteit-area/cerca/cerca-spedizioni.shtml', sel: '.col-sm-3' },
  { slug: 'scheda-default', rel: '/pages/posteit/scheda-default.shtml', sel: '.row > .col-xs-12.col-sm-3, .row > .col-sm-7' },
  { slug: 'login',          rel: '/pages/posteit-area/login/login.shtml',          sel: '.row > .col-sm-9, .row > .col-md-5, .row > .col-sm-3' },
  { slug: 'posteid',        rel: '/pages/posteit-area/iniziative/posteid/posteid.shtml',        sel: '.row > .col-md-5, .row > .col-md-7' },
]
const LARG = [414, 768, 1024, 1334]

const MIME = { '.html':'text/html', '.css':'text/css', '.js':'text/javascript', '.png':'image/png',
  '.jpg':'image/jpeg', '.jpeg':'image/jpeg', '.svg':'image/svg+xml', '.woff2':'font/woff2', '.ttf':'font/ttf', '.json':'application/json' }
const srv = createServer((req, res) => {
  const p = join(KIT, decodeURIComponent(req.url.split('?')[0]))
  if (!existsSync(p) || p.endsWith('/')) { res.writeHead(404); return res.end() }
  res.writeHead(200, { 'Content-Type': MIME[extname(p)] || 'application/octet-stream' })
  res.end(readFileSync(p))
})
await new Promise(r => srv.listen(8099, r))

const browser = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
const out = {}
for (const c of CASI) {
  const tmp = `__cf_${c.slug.replace(/[^a-z0-9]/gi, '_')}.html`
  execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), c.rel, tmp], { cwd: ROOT })
  out[c.slug] = {}
  for (const w of LARG) {
    const ctx = await browser.newContext({ viewport: { width: w, height: 1000 } })
    const pg = await ctx.newPage()
    await preparaPagina(pg)
    await pg.goto(`http://localhost:8099/${tmp}`, { waitUntil: 'networkidle' })
    await attendiImmagini(pg)
    out[c.slug][w] = await pg.evaluate(sel => [...document.querySelectorAll(sel)]
      .map(e => ({ cls: e.className, w: +e.getBoundingClientRect().width.toFixed(2), pad: getComputedStyle(e).paddingLeft + '/' + getComputedStyle(e).paddingRight, mar: getComputedStyle(e).marginLeft + '/' + getComputedStyle(e).marginRight,
                   riga: e.parentElement ? +e.parentElement.getBoundingClientRect().width.toFixed(2) : null }))
      .filter(r => r.w > 0), c.sel)
    await ctx.close()
  }
  unlinkSync(join(KIT, tmp))
}
await browser.close(); srv.close()
console.log(JSON.stringify(out, null, 1))
