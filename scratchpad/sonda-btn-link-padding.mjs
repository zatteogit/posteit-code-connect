// SONDA — censimento di TUTTI i `.btn.btn-link` resi dal kit (08/09).
// Domanda: il kit da' un padding orizzontale al link, e cambia col fratello adiacente?
// Predicato del fratello: elemento precedente nel DOM che porta `.btn` (regola CSS `.btn + ...`).
import { join } from 'node:path'
import { rmSync, readFileSync } from 'node:fs'
import { execFileSync, spawn } from 'node:child_process'
import { preparaPagina, attendiImmagini } from '../tools/gate/eager.mjs'
import { trovaChromium } from '../tools/gate/chromium.mjs'
const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8397

const RACCOGLI = () => {
  const r2 = n => Math.round(n * 100) / 100
  const out = []
  for (const a of document.querySelectorAll('.btn.btn-link')) {
    const r = a.getBoundingClientRect()
    if (r.width === 0 && r.height === 0) continue          // non reso
    const s = getComputedStyle(a)
    const prev = a.previousElementSibling
    out.push({
      tag: a.tagName,
      cls: a.className,
      w: r2(r.width), h: r2(r.height),
      padL: r2(parseFloat(s.paddingLeft)), padR: r2(parseFloat(s.paddingRight)),
      padT: r2(parseFloat(s.paddingTop)), padB: r2(parseFloat(s.paddingBottom)),
      fratelloBtn: !!(prev && prev.classList && prev.classList.contains('btn')),
      testo: (a.textContent || '').trim().slice(0, 30),
    })
  }
  return out
}

const pagine = readFileSync(join(ROOT, 'scratchpad', 'pagine.tsv'), 'utf8')
  .trim().split('\n').slice(1)
  .map(r => r.split('\t')).filter(c => c.length >= 2)

const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 900))
const br = await chromium.launch({ executablePath: trovaChromium() })
const risultati = []
const creati = []
try {
  for (const [slug, percorso] of pagine) {
    const file = `__bl_${slug.replace(/[^a-z0-9]/gi, '_')}.html`
    try {
      execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), percorso, file], { cwd: ROOT, stdio: ['ignore','ignore','ignore'] })
      creati.push(file)
    } catch { continue }
    for (const w of [414, 1334]) {
      const ctx = await br.newContext({ viewport: { width: w, height: 1000 } })
      const pg = await ctx.newPage(); await preparaPagina(pg)
      try {
        await pg.goto(`http://localhost:${PORTA}/${file}`, { waitUntil: 'networkidle', timeout: 60000 })
        await attendiImmagini(pg)
        for (const v of await pg.evaluate(RACCOGLI)) risultati.push({ slug, banda: w, ...v })
      } catch (e) { risultati.push({ slug, banda: w, errore: String(e).slice(0, 80) }) }
      await ctx.close()
    }
  }
} finally {
  await br.close(); srv.kill()
  for (const f of creati) { try { rmSync(join(KIT, f)) } catch {} }
}
console.log(JSON.stringify(risultati))
