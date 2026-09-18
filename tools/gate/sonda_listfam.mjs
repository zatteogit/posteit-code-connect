// Coda 2: le due family divergenti di `list-item`. Il CSS dice inline-block/float:
// il DOM deve dire che allungando l'etichetta la voce SI ALLARGA invece di andare a capo.
import { spawn, execFileSync } from 'node:child_process'
import { unlinkSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs'
const ROOT = '/home/user/posteit-code-connect'
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8764
const LUNGO = 'Voce elenco molto piu lunga di quella di partenza per vedere se va a capo'
const CASI = [
  ['inline',       'pages/posteit/brand.shtml',                      '.list-inline-basic li'],
  ['applfunction', 'pages/posteit-area/cerca/cerca-spedizioni.shtml', '.list-applfunction li'],
]
const _pw = await import('/home/user/posteit-code-connect/node_modules/playwright-core/index.js')
const chromium = (_pw.default && _pw.default.chromium) || _pw.chromium
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 900))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
const fatti = []
try {
  for (const [et, PAG, SEL] of CASI) {
    const slug = '__lf_' + et + '.html'
    execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), PAG, slug], { cwd: ROOT }); fatti.push(slug)
    for (const w of [1334, 414]) {
      const pg = await b.newPage({ viewport: { width: w, height: 900 } })
      await pg.goto(`http://127.0.0.1:${PORTA}/${slug}`, { waitUntil: 'networkidle' })
      const r = await pg.evaluate(({ SEL, LUNGO }) => {
        const R = n => +n.toFixed(2)
        const vis = e => { const q = e.getBoundingClientRect(); return q.width > 1 && q.height > 1 }
        const li = [...document.querySelectorAll(SEL)].find(vis)
        if (!li) return { errore: 'nessun ' + SEL }
        const cs = getComputedStyle(li)
        const ul = li.parentElement
        const foglia = (function f(e) { const c = [...e.children].filter(vis); return c.length ? f(c[0]) : e })(li)
        const prima = { li: R(li.getBoundingClientRect().width), liH: R(li.getBoundingClientRect().height),
                        ul: R(ul.getBoundingClientRect().width), ulH: R(ul.getBoundingClientRect().height) }
        const old = foglia.textContent
        foglia.textContent = LUNGO
        const q = li.getBoundingClientRect(), qu = ul.getBoundingClientRect()
        const dopo = { li: R(q.width), liH: R(q.height), ul: R(qu.width), ulH: R(qu.height) }
        foglia.textContent = old
        return { display: cs.display, float: cs.cssFloat, ws: cs.whiteSpace,
                 foglia: foglia.tagName + '.' + foglia.className, ulDisplay: getComputedStyle(ul).display,
                 prima, dopo, esito: dopo.li > prima.li + 1 ? 'SI ALLARGA' : (dopo.liH > prima.liH + 1 ? 'VA A CAPO' : 'INVARIATA') }
      }, { SEL, LUNGO })
      console.log(et, w, JSON.stringify(r))
      await pg.close()
    }
  }
} finally { await b.close(); srv.kill(); for (const f of fatti) { const p = join(KIT, f); if (existsSync(p)) unlinkSync(p) } }
