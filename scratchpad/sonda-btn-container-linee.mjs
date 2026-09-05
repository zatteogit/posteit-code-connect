// Quanti `.btn-container` del kit hanno due `.btn` su LINEE DIVERSE, e a che distanza?
// Serve a decidere se il `counterAxisSpacing` dello slot di `.button-group` (8 in Figma)
// sia un difetto di famiglia o un caso isolato. In CSS i margini verticali di due
// inline-block su due line box NON collassano: la distanza attesa e' mb + mt.
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { readFileSync, rmSync } from 'node:fs'
import { preparaPagina, attendiImmagini } from "../tools/gate/eager.mjs"
import { trovaChromium } from "../tools/gate/chromium.mjs"

const ROOT = new URL("..", import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8207
const LARGHEZZE = [414, 768, 1024, 1334]
const pagine = readFileSync(join(ROOT, 'scratchpad', 'pagine.tsv'), 'utf8').trim().split('\n')
  .map(r => r.split('\t')).filter(c => c.length >= 2)

const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
const casi = []
const slugs = []
try {
  for (const [slug, percorso] of pagine) {
    const f = `__cnt_${slug.replace(/[\/]/g, '_')}.html`
    try { execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), percorso, f], { cwd: ROOT }) } catch { continue }
    slugs.push(f)
    for (const L of LARGHEZZE) {
      const pg = await b.newPage({ viewport: { width: L, height: 1000 }, deviceScaleFactor: 1 })
      await preparaPagina(pg)
      await pg.goto(`http://localhost:${PORTA}/${f}`, { waitUntil: 'networkidle', timeout: 60000 })
      await attendiImmagini(pg)
      const r = await pg.evaluate(() => {
        const out = []
        for (const c of document.querySelectorAll('.btn-container')) {
          const btn = [...c.querySelectorAll(':scope > .btn, :scope > span > .btn, :scope > a.btn, :scope > button.btn')]
          if (btn.length < 2) continue
          const box = btn.map(e => { const r = e.getBoundingClientRect(); return { y: r.y, b: r.bottom, x: r.x } })
          const linee = [...new Set(box.map(v => Math.round(v.y)))]
          if (linee.length < 2) continue
          linee.sort((a, z) => a - z)
          const dist = []
          for (let i = 1; i < linee.length; i++) {
            const fondoPrec = Math.max(...box.filter(v => Math.round(v.y) === linee[i - 1]).map(v => v.b))
            dist.push(Math.round((linee[i] - fondoPrec) * 100) / 100)
          }
          out.push({ cls: c.className, n: btn.length, linee: linee.length, dist })
        }
        return out
      })
      for (const x of r) casi.push({ slug, L, ...x })
      await pg.close()
    }
  }
} finally {
  await b.close(); srv.kill()
  for (const f of slugs) { try { rmSync(join(KIT, f)) } catch {} }
}
const perDist = {}
for (const c of casi) for (const d of c.dist) perDist[d] = (perDist[d] || 0) + 1
console.log(JSON.stringify({ nCasi: casi.length, perDistanza: perDist,
  esempi: casi.slice(0, 14).map(c => `${c.slug}@${c.L} ${c.cls} n=${c.n} linee=${c.linee} dist=${c.dist}`) }, null, 1))
