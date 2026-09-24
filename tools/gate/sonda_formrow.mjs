// La riga di campi dentro il pannello: larghezza del contenitore e delle due col-sm-6,
// a tutte e quattro le bande. Serve la SOGLIA reale, non una calcolata.
import { spawn, execFileSync } from 'node:child_process'
import { unlinkSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs'
const ROOT = '/home/user/posteit-code-connect'
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8765
const _pw = await import('/home/user/posteit-code-connect/node_modules/playwright-core/index.js')
const chromium = (_pw.default && _pw.default.chromium) || _pw.chromium
const slug = '__fr.html'
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), 'pages/posteit-area/form-generic/form-01.shtml', slug], { cwd: ROOT })
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 900))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
try {
  for (const w of [1334, 1200, 992, 768, 767, 414]) {
    const pg = await b.newPage({ viewport: { width: w, height: 900 } })
    await pg.goto(`http://127.0.0.1:${PORTA}/${slug}`, { waitUntil: 'networkidle' })
    const r = await pg.evaluate(() => {
      const R = n => +n.toFixed(2)
      const vis = e => { const q = e.getBoundingClientRect(); return q.width > 1 && q.height > 1 }
      const col = [...document.querySelectorAll('.main-pills .row > .col-sm-6')].filter(vis)
      if (col.length < 2) return { errore: 'col-sm-6 trovate: ' + col.length }
      const a = col[0].getBoundingClientRect(), bq = col[1].getBoundingClientRect()
      const riga = col[0].parentElement, rq = riga.getBoundingClientRect()
      const pan = col[0].closest('.main-pills'), pq = pan.getBoundingClientRect()
      const pcs = getComputedStyle(pan)
      const cont = pan.closest('.container') || pan.closest('[class*=container]')
      return { col1: { w: R(a.width), x: R(a.left) }, col2: { w: R(bq.width), x: R(bq.left) },
        affiancate: Math.abs(a.top - bq.top) < 1,
        riga: { w: R(rq.width), cls: riga.className },
        panel: { w: R(pq.width), cls: pan.className.slice(0, 60),
                 padX: pcs.paddingLeft + '/' + pcs.paddingRight,
                 contenuto: R(pq.width - parseFloat(pcs.paddingLeft) - parseFloat(pcs.paddingRight)) },
        container: cont ? R(cont.getBoundingClientRect().width) : null }
    })
    console.log(String(w).padStart(5), JSON.stringify(r))
    await pg.close()
  }
} finally { await b.close(); srv.kill(); const f = join(KIT, slug); if (existsSync(f)) unlinkSync(f) }
