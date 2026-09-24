// Domanda dell'utente: due colonne di una riga di form, con controlli DIVERSI,
// nel kit sono allineate? Si misura la y del controllo e quella della sua base.
import { spawn, execFileSync } from 'node:child_process'
import { unlinkSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs'
const ROOT = '/home/user/posteit-code-connect'
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8766
const _pw = await import('/home/user/posteit-code-connect/node_modules/playwright-core/index.js')
const chromium = (_pw.default && _pw.default.chromium) || _pw.chromium
const slug = '__al.html'
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), 'pages/ui-elements-form.shtml', slug], { cwd: ROOT })
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 900))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
try {
  const pg = await b.newPage({ viewport: { width: 1334, height: 900 } })
  await pg.goto(`http://127.0.0.1:${PORTA}/${slug}`, { waitUntil: 'networkidle' })
  const r = await pg.evaluate(() => {
    const R = n => +n.toFixed(2)
    const vis = e => { const q = e.getBoundingClientRect(); return q.width > 1 && q.height > 1 }
    const out = []
    for (const riga of document.querySelectorAll('.row')) {
      const col = [...riga.children].filter(c => /col-sm-6|col-md-6/.test(c.className) && vis(c))
      if (col.length !== 2) continue
      const info = col.map(c => {
        const ctrl = [...c.querySelectorAll('.form-control, select, textarea')].filter(vis)[0]
        const lab = [...c.querySelectorAll('label, legend')].filter(e => vis(e) && !/sr-only/.test(e.className))[0]
        const gruppo = c.querySelector('.form-group')
        if (!ctrl) return null
        const q = ctrl.getBoundingClientRect(), cq = c.getBoundingClientRect()
        return { tipo: (c.querySelector('.form-otp') ? 'otp' : ctrl.tagName.toLowerCase()),
          cls: (gruppo ? gruppo.className : '').slice(0, 34),
          labY: lab ? R(lab.getBoundingClientRect().top - cq.top) : null,
          ctrlY: R(q.top - cq.top), base: R(q.bottom - cq.top), h: R(q.height) }
      })
      if (info.some(x => !x)) continue
      const [a, b2] = info
      if (a.tipo === b2.tipo && a.cls === b2.cls) continue      // colonne gemelle: niente da dire
      out.push({ sinistra: a, destra: b2,
        dLabel: a.labY !== null && b2.labY !== null ? R(a.labY - b2.labY) : null,
        dControllo: R(a.ctrlY - b2.ctrlY), dBase: R(a.base - b2.base) })
    }
    // e le due OTP gemelle, per riferimento
    const otp = [...document.querySelectorAll('.form-otp')].filter(vis).slice(0, 2).map(e => {
      const c = e.closest('[class*=col-]'), cq = c.getBoundingClientRect()
      const i = [...e.querySelectorAll('input')].filter(vis)[0]
      return { colY: R(cq.top), inputY: R(i.getBoundingClientRect().top - cq.top), base: R(i.getBoundingClientRect().bottom - cq.top) } })
    return { righeMiste: out.length, out: out.slice(0, 8), otpGemelle: otp }
  })
  console.log(JSON.stringify(r, null, 1))
  await pg.close()
} finally { await b.close(); srv.kill(); const f = join(KIT, slug); if (existsSync(f)) unlinkSync(f) }
