// Coda 1: la LINE BOX resa di `a.callnumber-elem`, che e' un elemento INLINE.
// Il CSS dichiara 20/28 (core.css:9456) ma l'altezza della riga la decide la line box
// del blocco che lo contiene: si misura, non si legge.
import { spawn, execFileSync } from 'node:child_process'
import { unlinkSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs'
const ROOT = '/home/user/posteit-code-connect'
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8763
const PAG = 'pages/posteit-area/assistenza/assistenza-chiamaci.shtml'
const _pw = await import('/home/user/posteit-code-connect/node_modules/playwright-core/index.js')
const chromium = (_pw.default && _pw.default.chromium) || _pw.chromium
const slug = '__cn.html'
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), PAG, slug], { cwd: ROOT })
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 900))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
try {
  for (const w of [1334, 1200, 992, 768, 414]) {
    const pg = await b.newPage({ viewport: { width: w, height: 900 } })
    await pg.goto(`http://127.0.0.1:${PORTA}/${slug}`, { waitUntil: 'networkidle' })
    const r = await pg.evaluate(() => {
      const R = n => +n.toFixed(4)
      const a = [...document.querySelectorAll('.panel-cards-default-call .callnumber-elem')]
        .find(e => { const q = e.getBoundingClientRect(); return q.width > 1 && q.height > 1 })
      if (!a) return { errore: 'nessun callnumber visibile' }
      const cs = getComputedStyle(a)
      const box = a.getBoundingClientRect()
      // l'INCHIOSTRO del solo nodo di testo (esclude l'icona)
      const tn = [...a.childNodes].find(n => n.nodeType === 3 && n.textContent.trim())
      let ink = null
      if (tn) { const rg = document.createRange(); rg.selectNodeContents(tn)
        const q = rg.getBoundingClientRect(); ink = { w: R(q.width), h: R(q.height), y: R(q.top) } }
      const par = a.parentElement                       // .cards-content
      const pcs = getComputedStyle(par), pb = par.getBoundingClientRect()
      const ic = a.querySelector('.icon'), icb = ic && ic.getBoundingClientRect()
      return { testo: tn ? tn.textContent.trim() : null,
        a: { display: cs.display, fs: cs.fontSize, lh: cs.lineHeight, fw: cs.fontWeight,
             ff: cs.fontFamily.split(',')[0], h: R(box.height), w: R(box.width), y: R(box.top) },
        ink,
        icona: icb ? { h: R(icb.height), w: R(icb.width), y: R(icb.top), d: getComputedStyle(ic).display } : null,
        genitore: { cls: par.className, h: R(pb.height), w: R(pb.width), lh: pcs.lineHeight,
                    fs: pcs.fontSize, padY: pcs.paddingTop + '/' + pcs.paddingBottom } }
    })
    console.log(w, JSON.stringify(r))
    await pg.close()
  }
} finally { await b.close(); srv.kill(); const f = join(KIT, slug); if (existsSync(f)) unlinkSync(f) }
