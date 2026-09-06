// I tre stati di feedback dei campi (.has-error / .has-warning / .has-success)
// misurati sul RESO: colore della label, colore del placeholder, e dove sta
// l'icona di stato. Serve a decidere quale delle varianti Figma e' sbagliata —
// e il discriminante non e' il valore ma il NODO che lo porta.
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { rmSync, writeFileSync } from 'node:fs'
import { preparaPagina, attendiImmagini } from './../tools/gate/eager.mjs'
import { trovaChromium } from './../tools/gate/chromium.mjs'
const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8295, slug = '__uiform_fb.html'
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), '/pages/ui-elements-form.shtml', slug], { cwd: ROOT })
const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
const out = {}
try {
  for (const W of [414, 1334]) {
    const pg = await b.newPage({ viewport: { width: W, height: 1000 } })
    await preparaPagina(pg)
    await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 60000 })
    await attendiImmagini(pg)
    out[W] = await pg.evaluate(() => {
      const n = x => Math.round(x * 100) / 100
      const res = []
      for (const cl of ['has-error', 'has-warning', 'has-success']) {
        document.querySelectorAll('.form-group.' + cl).forEach(fg => {
          const lab = fg.querySelector('label.control-label, .label-like')
          const inp = fg.querySelector('input.form-control, .form-control')
          const ico = fg.querySelector('.icon img')
          const r = e => { const q = e.getBoundingClientRect(); return { x: n(q.x), y: n(q.y), w: n(q.width), h: n(q.height) } }
          res.push({ cl, testo: lab ? lab.textContent.trim().slice(0, 32) : null,
            stable: lab ? lab.classList.contains('stable') : null,
            labCol: lab ? getComputedStyle(lab).color : null, labBox: lab ? r(lab) : null,
            inpCol: inp ? getComputedStyle(inp).color : null,
            phCol: inp ? getComputedStyle(inp, '::placeholder').color : null,
            inpBox: inp ? r(inp) : null, bordo: inp ? getComputedStyle(inp).borderBottomColor : null,
            icona: ico ? { src: ico.getAttribute('src').split('/').pop(), ...r(ico) } : null })
        })
      }
      return res
    })
    await pg.close()
  }
} finally { await b.close(); srv.kill(); try { rmSync(join(KIT, slug)) } catch {} }
writeFileSync(join(ROOT, 'scratchpad', 'uiform-feedback.json'), JSON.stringify(out, null, 1))
for (const w of [414, 1334]) { console.log('=== ' + w)
  for (const r of out[w]) console.log(' ', r.cl, '| stable', r.stable, '|', JSON.stringify(r.testo),
    '| lab', r.labCol, r.labBox && (r.labBox.x + ',' + r.labBox.y), '| ph', r.phCol, '| bordo', r.bordo,
    '| icona', r.icona ? r.icona.src + ' ' + r.icona.x + ',' + r.icona.y + ' ' + r.icona.w + 'x' + r.icona.h : '—') }
