// L'addon di .input-group (prefisso/suffisso testo) misurato sul DOM, per il campo e per il select.
import { spawn, execFileSync } from 'node:child_process'
import { unlinkSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { trovaChromium } from './chromium.mjs'
const ROOT = new URL('../..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current'), PORTA = 8292
const { chromium } = await import('playwright-core')
const slug = '__addon.html'
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), 'pages/ui-elements-form.shtml', slug], { cwd: ROOT, stdio: 'ignore' })
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
try {
  for (const W of [1334, 414]) {
    const pg = await b.newPage({ viewport: { width: W, height: 1000 } })
    await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle' })
    const r = await pg.evaluate(() => {
      const R = n => Math.round(n * 100) / 100
      const vis = e => { const q = e.getBoundingClientRect(); return q.width > 1 && q.height > 1 }
      const out = []
      for (const lab of ['Importo parziale 1', 'Importo parziale 2', 'Telefono fisso', 'Telefono ufficio']) {
        const l = [...document.querySelectorAll('label')].find(x => vis(x) && x.textContent.trim().endsWith(lab))
        if (!l) { out.push({ lab, errore: 'non trovata' }); continue }
        const g = l.closest('.form-group'), ig = g.querySelector('.input-group')
        const ctrl = ig.querySelector(':scope > input, :scope > select, :scope > .form-control')
        const cq = ctrl.getBoundingClientRect(), gq = ig.getBoundingClientRect()
        const add = [...ig.querySelectorAll(':scope > .input-group-addon')].filter(vis).map(a => {
          const s = getComputedStyle(a), q = a.getBoundingClientRect()
          return { testo: a.textContent.trim().slice(0, 6), cls: a.className, dove: q.left < cq.left ? 'prima' : 'dopo',
            x: R(q.left - gq.left), w: R(q.width), h: R(q.height), pad: s.padding, font: s.fontSize + '/' + s.lineHeight + ' ' + s.fontWeight,
            col: s.color, fondo: s.backgroundColor, bordoB: s.borderBottomWidth + ' ' + s.borderBottomColor, bordoL: s.borderLeftWidth }
        })
        const cs = getComputedStyle(ctrl)
        out.push({ lab, tag: ctrl.tagName, gruppo: { w: R(gq.width), h: R(gq.height) },
          controllo: { x: R(cq.left - gq.left), w: R(cq.width), h: R(cq.height), pad: cs.padding, bordoB: cs.borderBottomWidth + ' ' + cs.borderBottomColor }, addon: add })
      }
      return out
    })
    console.log('==== ' + W); for (const x of r) console.log(JSON.stringify(x))
    await pg.close()
  }
} finally { await b.close(); srv.kill(); const f = join(KIT, slug); if (existsSync(f)) unlinkSync(f) }
