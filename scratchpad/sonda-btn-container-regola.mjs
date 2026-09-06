// Che cosa determina l'altezza di un `.btn-container` e la distanza fra due
// sue linee. Apre la voce 35 di RESIDUI.md, che porta due numeri incompatibili
// (68 «a ogni banda» contro i 52 misurati sulla pillola Message del 05/09).
//
// Misura, per ogni `.btn-container` reso: la sua scatola e i suoi margini, e
// per ogni `.btn` dentro: altezza, margini, float, display e la riga (y) su cui
// cade — cosi' la distanza fra due linee si calcola invece di dedurla.
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { rmSync, writeFileSync, readFileSync } from 'node:fs'
import { preparaPagina, attendiImmagini } from '../tools/gate/eager.mjs'
import { trovaChromium } from '../tools/gate/chromium.mjs'

const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8244
const LARG = [414, 768, 1024, 1334]

const pagine = readFileSync(join(ROOT, 'scratchpad/pagine.tsv'), 'utf8')
  .trim().split('\n').slice(1)
  .map(r => r.split('\t')).map(([slug, path]) => ({ slug, path }))

const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
const out = []
const temporanei = []
try {
  for (const { slug, path } of pagine) {
    const tmp = `__btnc_${slug.replace(/[^a-z0-9]/gi, '_')}.html`
    try { execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), path, tmp], { cwd: ROOT }) }
    catch { continue }
    temporanei.push(tmp)
    for (const W of LARG) {
      const pg = await b.newPage({ viewport: { width: W, height: 1000 } })
      await preparaPagina(pg)
      try {
        await pg.goto(`http://localhost:${PORTA}/${tmp}`, { waitUntil: 'networkidle', timeout: 60000 })
        await attendiImmagini(pg)
      } catch { await pg.close(); continue }
      const r = await pg.evaluate(() => {
        const n = x => Math.round(x * 100) / 100
        const res = []
        document.querySelectorAll('.btn-container').forEach(c => {
          const rc = c.getBoundingClientRect()
          if (rc.height === 0) return
          const cs = getComputedStyle(c)
          const btn = [...c.querySelectorAll(':scope > .btn, :scope > * > .btn')].map(x => {
            const rb = x.getBoundingClientRect(); const bs = getComputedStyle(x)
            const wrap = x.parentElement === c ? null : x.parentElement.className
            return { h: n(rb.height), y: n(rb.top), cls: x.className,
              mt: bs.marginTop, mb: bs.marginBottom, fl: bs.float, di: bs.display,
              wrap, wrapDi: wrap === null ? null : getComputedStyle(x.parentElement).display,
              wrapFl: wrap === null ? null : getComputedStyle(x.parentElement).float,
              wrapMt: wrap === null ? null : getComputedStyle(x.parentElement).marginTop,
              wrapMb: wrap === null ? null : getComputedStyle(x.parentElement).marginBottom }
          })
          if (!btn.length) return
          const righe = [...new Set(btn.map(x => x.y))].sort((a, z) => a - z)
          res.push({ cls: c.className, h: n(rc.height),
            mt: cs.marginTop, mb: cs.marginBottom, pt: cs.paddingTop, pb: cs.paddingBottom,
            di: cs.display, nRighe: righe.length,
            gap: righe.length > 1 ? n(righe[1] - (btn.filter(x => x.y === righe[0])
              .reduce((m, x) => Math.max(m, x.y + x.h), 0))) : null,
            btn })
        })
        return res
      })
      r.forEach(x => out.push({ slug, W, ...x }))
      await pg.close()
    }
  }
} finally {
  await b.close(); srv.kill()
  for (const t of temporanei) { try { rmSync(join(KIT, t)) } catch {} }
}
writeFileSync(join(ROOT, 'scratchpad/btn-container-regola.json'), JSON.stringify(out))
console.log('contenitori resi:', out.length)
