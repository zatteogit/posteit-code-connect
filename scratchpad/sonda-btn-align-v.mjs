// SONDA — allineamento VERTICALE di due .btn adiacenti dentro un .btn-container (07/09).
// Domanda: quando i due bottoni hanno altezza diversa, il kit li centra o li allinea in alto?
import { join } from 'node:path'
import { rmSync, readFileSync } from 'node:fs'
import { execFileSync, spawn } from 'node:child_process'
import { preparaPagina, attendiImmagini } from '../tools/gate/eager.mjs'
import { trovaChromium } from '../tools/gate/chromium.mjs'

const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const arg = (k, d) => (process.argv.find(a => a.startsWith(`--${k}=`)) || `=${d}`).split('=').slice(1).join('=')
const PORTA = Number(arg('porta', 8383))
const LARG = arg('larghezze', '414,768,1024,1334').split(',').map(Number)

const pagine = readFileSync(join(ROOT, 'scratchpad', 'pagine.tsv'), 'utf8')
  .trim().split('\n').map(r => r.split('\t')).filter(r => r.length >= 2 && r[1].startsWith('/'))

const RACCOGLI = () => {
  const r2 = n => Math.round(n * 100) / 100
  const out = []
  for (const c of document.querySelectorAll('.btn-container')) {
    const btn = [...c.children].flatMap(ch => ch.matches('.btn') ? [ch] : [...ch.querySelectorAll(':scope > .btn')])
      .filter(b => b.getBoundingClientRect().height > 0)
    if (btn.length < 2) continue
    const r = btn.map(b => { const x = b.getBoundingClientRect(); return { cls: b.className, h: r2(x.height), y: r2(x.y), cy: r2(x.y + x.height / 2), w: r2(x.width) } })
    const hs = new Set(r.map(b => b.h))
    if (hs.size < 2) continue                       // altezze uguali: non discrimina
    // stessa linea? (si sovrappongono in verticale)
    const linea = r.every(b => b.y < r[0].y + r[0].h && b.y + b.h > r[0].y)
    if (!linea) continue
    const cys = r.map(b => b.cy), ys = r.map(b => b.y)
    out.push({ cls: c.className, n: r.length, btn: r,
      dCentri: r2(Math.max(...cys) - Math.min(...cys)),
      dCime: r2(Math.max(...ys) - Math.min(...ys)),
      va: btn.map(b => getComputedStyle(b).verticalAlign) })
  }
  return out
}

const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 900))
const br = await chromium.launch({ executablePath: trovaChromium() })
const fuori = {}
try {
  for (const [slug, percorso] of pagine) {
    const f = `__alv_${slug.replace(/[^a-z0-9]/gi, '')}.html`
    try { execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), percorso, f], { cwd: ROOT, stdio: ['ignore','ignore','ignore'] }) } catch { continue }
    for (const w of LARG) {
      const ctx = await br.newContext({ viewport: { width: w, height: 1000 } })
      const pg = await ctx.newPage()
      await preparaPagina(pg)
      try {
        await pg.goto(`http://localhost:${PORTA}/${f}`, { waitUntil: 'networkidle', timeout: 60000 })
        await attendiImmagini(pg)
        const r = await pg.evaluate(RACCOGLI)
        if (r.length) fuori[`${slug} @${w}`] = r
      } catch (e) { fuori[`${slug} @${w}`] = [{ errore: String(e).slice(0, 80) }] }
      await ctx.close()
    }
    try { rmSync(join(KIT, f)) } catch {}
  }
} finally { await br.close(); srv.kill() }
console.log(JSON.stringify(fuori, null, 1))
