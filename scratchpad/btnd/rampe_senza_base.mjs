// Le rampe che il kit dichiara SENZA valore base (`mt-sm-0`, `p-md-1`, …) non
// sono una notazione a parte: sono una variabile per modo di `Responsive` in cui
// il valore a xs e' quello che l'elemento ha DI SUO. Non si deduce, si misura —
// e allora la rampa diventa una quadrupla come tutte le altre.
//
// USO: node scratchpad/btnd/rampe_senza_base.mjs
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { preparaPagina, attendiImmagini } from '../../tools/gate/eager.mjs'
import { trovaChromium } from '../../tools/gate/chromium.mjs'

const ROOT = new URL('../..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8241
const PAG = [...new Map(readFileSync(join(ROOT, 'scratchpad', 'pagine.tsv'), 'utf8')
  .trim().split('\n').map(r => r.split('\t')).map(([a, b]) => [a, b])).entries()]
const LARG = [414, 768, 1024, 1334]

const LEGGI = () => {
  // prop -> [lati CSS da leggere]
  const LATI = {
    m: ['marginTop', 'marginRight', 'marginBottom', 'marginLeft'],
    mt: ['marginTop'], mb: ['marginBottom'], ms: ['marginLeft'], me: ['marginRight'],
    mx: ['marginLeft', 'marginRight'], my: ['marginTop', 'marginBottom'],
    p: ['paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft'],
    pt: ['paddingTop'], pb: ['paddingBottom'], ps: ['paddingLeft'], pe: ['paddingRight'],
    px: ['paddingLeft', 'paddingRight'], py: ['paddingTop', 'paddingBottom'],
    gap: ['rowGap'],
  }
  const RE = /\b([mp][txybles]?|gap)-(?:(xs|sm|md|lg)-)?(n?\d+)\b/g
  const out = []
  for (const el of document.querySelectorAll('[class]')) {
    const cl = el.className && el.className.baseVal !== undefined ? el.className.baseVal : el.className
    if (typeof cl !== 'string') continue
    const per = {}
    let m
    RE.lastIndex = 0
    while ((m = RE.exec(cl))) {
      const [, prop, banda, val] = m
      per[prop] = per[prop] || {}
      per[prop][banda || 'base'] = val
    }
    for (const [prop, decl] of Object.entries(per)) {
      if ('base' in decl) continue                     // il base c'e': non e' il nostro caso
      const lati = LATI[prop]; if (!lati) continue
      const s = getComputedStyle(el)
      const v = lati.map(l => Math.round(parseFloat(s[l]) * 100) / 100)
      const uniforme = v.every(x => x === v[0])
      const pezzi = []
      for (const b of ['xs', 'sm', 'md', 'lg']) if (b in decl) pezzi.push(b + '-' + decl[b])
      out.push({ rampa: pezzi.join('-'), prop, val: uniforme ? v[0] : v.join(','),
        sel: el.tagName.toLowerCase() + '.' + cl.trim().split(/\s+/).slice(0, 4).join('.') })
    }
  }
  return out
}

const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
// chiave: rampa|prop|selettore -> { xs, sm, md, lg, n }
const acc = new Map()
try {
  for (const [slug, path] of PAG) {
    const f = `__rb_${slug.replace(/[^a-z0-9]/gi, '_')}.html`
    execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), path, f], { cwd: ROOT })
    for (let i = 0; i < LARG.length; i++) {
      const ctx = await b.newContext({ viewport: { width: LARG[i], height: 1000 } })
      const pg = await ctx.newPage()
      await preparaPagina(pg)
      await pg.goto(`http://127.0.0.1:${PORTA}/${f}`, { waitUntil: 'networkidle' })
      await attendiImmagini(pg)
      for (const r of await pg.evaluate(LEGGI)) {
        const k = r.rampa + '|' + r.prop + '|' + r.sel
        if (!acc.has(k)) acc.set(k, { rampa: r.rampa, prop: r.prop, sel: r.sel, v: [null, null, null, null], pagine: new Set() })
        acc.get(k).v[i] = r.val
        acc.get(k).pagine.add(slug)
      }
      await ctx.close()
    }
  }
} finally { await b.close(); srv.kill() }

// raggruppa per (rampa, quadrupla misurata)
const per = new Map()
for (const a of acc.values()) {
  const q = a.v.join('/')
  const k = a.rampa + ' => ' + q
  if (!per.has(k)) per.set(k, { rampa: a.rampa, quadrupla: q, n: 0, sel: [], pagine: new Set() })
  const e = per.get(k)
  e.n++
  if (e.sel.length < 3) e.sel.push(a.prop + ' ' + a.sel.slice(0, 60))
  for (const p of a.pagine) e.pagine.add(p)
}
const out = [...per.values()].sort((a, b2) => b2.n - a.n)
  .map(e => ({ ...e, pagine: e.pagine.size }))
console.log(JSON.stringify(out, null, 1))
