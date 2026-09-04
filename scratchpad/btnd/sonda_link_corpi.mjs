// Censisce TUTTI i corpi di link resi dal kit, raggruppati per (size, lh, weight).
// Serve a decidere se `component/link/{small,large,large-hover}` — zero consumatori,
// zero ancore dichiarate — abbiano un'ancora nel kit oppure siano modellazione
// speculativa. Un'assenza vale come prova solo se la ricerca ha un positivo di
// controllo: qui e' il 16/24 peso 600, che deve comparire.
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { preparaPagina, attendiImmagini } from '../../tools/gate/eager.mjs'
import { trovaChromium } from '../../tools/gate/chromium.mjs'

const ROOT = new URL('../..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8233
const PAG = readFileSync(join(ROOT, 'scratchpad', 'pagine.tsv'), 'utf8').trim().split('\n').map(r => r.split('\t'))

const SLUG = ['home', 'brand', 'gamma', 'scheda-default', 'profilo', 'myposte-index',
  'cerca-spedizioni', 'assistenza-home', 'glossario', 'documentale', 'bacheca', 'form-01']

const LEGGI = () => {
  const gruppi = {}
  for (const a of document.querySelectorAll('a')) {
    const r = a.getBoundingClientRect()
    if (r.width < 1 && r.height < 1) continue
    const s = getComputedStyle(a)
    const k = `${parseFloat(s.fontSize)}/${parseFloat(s.lineHeight)} w${s.fontWeight}`
    if (!gruppi[k]) gruppi[k] = { n: 0, esempi: [] }
    gruppi[k].n++
    if (gruppi[k].esempi.length < 3)
      gruppi[k].esempi.push((a.className || a.tagName) + ' | ' + (a.textContent || '').trim().slice(0, 22))
  }
  return gruppi
}

const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
const tot = {}
try {
  for (const slug of SLUG) {
    const riga = PAG.find(([n]) => n === slug)
    if (!riga) { console.error('salto', slug); continue }
    const f = `__lk_${slug.replace(/[^a-z0-9]/gi, '_')}.html`
    execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), riga[1], f], { cwd: ROOT })
    for (const w of [414, 1334]) {
      const ctx = await b.newContext({ viewport: { width: w, height: 1000 } })
      const pg = await ctx.newPage()
      await preparaPagina(pg)
      await pg.goto(`http://127.0.0.1:${PORTA}/${f}`, { waitUntil: 'networkidle' })
      await attendiImmagini(pg)
      const g = await pg.evaluate(LEGGI)
      for (const [k, v] of Object.entries(g)) {
        if (!tot[k]) tot[k] = { n: 0, esempi: [], pagine: new Set() }
        tot[k].n += v.n
        tot[k].pagine.add(slug)
        for (const e of v.esempi) if (tot[k].esempi.length < 4 && !tot[k].esempi.includes(e)) tot[k].esempi.push(e)
      }
      await ctx.close()
    }
  }
} finally { await b.close(); srv.kill() }
const out = Object.entries(tot).sort((a, b2) => b2[1].n - a[1].n)
  .map(([k, v]) => ({ metriche: k, n: v.n, pagine: v.pagine.size, esempi: v.esempi }))
console.log(JSON.stringify(out, null, 1))
