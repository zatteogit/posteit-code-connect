// Domanda dell'utente: a xs il pannello deve mostrare i bordi?
// Nel kit dipende dalla CLASSE: .main-pills-xs-basic a xs perde bordo, fondo e padding.
import { spawn, execFileSync } from 'node:child_process'
import { unlinkSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs'
const ROOT = '/home/user/posteit-code-connect'
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8767
const PAGINE = [
  ['form-01 (generic)', 'pages/posteit-area/form-generic/form-01.shtml'],
  ['vol-01',            'pages/posteit-area/form-generic/vol-01.shtml'],
  ['login',             'pages/posteit-area/login.shtml'],
]
const _pw = await import('/home/user/posteit-code-connect/node_modules/playwright-core/index.js')
const chromium = (_pw.default && _pw.default.chromium) || _pw.chromium
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 900))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
const fatti = []
try {
  for (const [et, PAG] of PAGINE) {
    let slug = '__px_' + et.replace(/[^a-z0-9]/gi, '_') + '.html'
    try { execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), PAG, slug], { cwd: ROOT }) }
    catch (e) { console.log(et, 'ssi fallita'); continue }
    fatti.push(slug)
    for (const w of [414, 1334]) {
      const pg = await b.newPage({ viewport: { width: w, height: 900 } })
      await pg.goto(`http://127.0.0.1:${PORTA}/${slug}`, { waitUntil: 'networkidle' })
      const r = await pg.evaluate(() => {
        const R = n => +n.toFixed(2)
        const vis = e => { const q = e.getBoundingClientRect(); return q.width > 1 && q.height > 1 }
        const out = []
        const visti = new Set()
        for (const p of document.querySelectorAll('.main-pills')) {
          if (!vis(p)) continue
          const cls = p.className.replace(/\s+/g, ' ').trim()
          if (visti.has(cls)) continue
          visti.add(cls)
          const cs = getComputedStyle(p)
          const wrap = p.querySelector('.main-pills-wrap')
          const wcs = wrap ? getComputedStyle(wrap) : null
          out.push({ cls: cls.slice(0, 60),
            fondo: cs.backgroundColor, bordo: cs.borderTopWidth + ' ' + cs.borderTopColor,
            ombra: cs.boxShadow === 'none' ? 'none' : cs.boxShadow.slice(0, 30),
            raggio: cs.borderTopLeftRadius,
            w: R(p.getBoundingClientRect().width),
            wrapPad: wcs ? [wcs.paddingTop, wcs.paddingRight, wcs.paddingBottom, wcs.paddingLeft].join('/') : null })
        }
        return out
      })
      for (const x of r) console.log(String(w).padStart(5), et.padEnd(18), JSON.stringify(x))
      await pg.close()
    }
  }
} finally { await b.close(); srv.kill(); for (const f of fatti) { const p = join(KIT, f); if (existsSync(p)) unlinkSync(p) } }
