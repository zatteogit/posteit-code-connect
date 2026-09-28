// Dentro un blocco del kit, quali elementi cambiano altezza fra due larghezze (i più profondi che spiegano il delta).
//   node tools/gate/sonda_delta.mjs <percorso .shtml> '<selettore del blocco>' [indice] [--larghezze=360,414]
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { unlinkSync } from 'node:fs'
import { preparaPagina, attendiImmagini } from './eager.mjs'
import { trovaChromium } from './chromium.mjs'
const ROOT = new URL('../..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current'), slug = '__delta.html'
const arg = (k, d) => (process.argv.find(a => a.startsWith(`--${k}=`)) || `=${d}`).split('=').slice(1).join('=')
const [W1, W2] = arg('larghezze', '360,414').split(',').map(Number)
const SEL = process.argv[3], IDX = Number(process.argv[4] || 0)
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), process.argv[2], slug], { cwd: ROOT, stdio: 'ignore' })
const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', '8333'], { cwd: KIT, stdio: 'ignore' }); await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
const mis = {}
try {
  for (const W of [W1, W2]) {
    const pg = await b.newPage({ viewport: { width: W, height: 900 } })
    await preparaPagina(pg); await pg.goto(`http://localhost:8333/${slug}`, { waitUntil: 'networkidle' }); await attendiImmagini(pg)
    mis[W] = await pg.evaluate(([s, i]) => {
      const root = document.querySelectorAll(s)[i]; const out = []
      const walk = (e, path) => { const r = e.getBoundingClientRect(); if (!r.height) return
        const nm = e.tagName.toLowerCase() + (e.className && typeof e.className === 'string' ? '.' + e.className.trim().split(/\s+/).slice(0, 3).join('.') : '')
        out.push([path + '/' + nm, Math.round(r.height * 100) / 100, Math.round(r.width), e.children.length ? '' : e.textContent.trim().slice(0, 40)])
        let k = 0; for (const c of e.children) walk(c, path + '/' + (k++)) }
      walk(root, ''); return out }, [SEL, IDX])
    await pg.close()
  }
} finally { await b.close(); srv.kill(); try { unlinkSync(join(KIT, slug)) } catch (e) {} }
const m2 = new Map(mis[W2].map(r => [r[0], r]))
for (const r of mis[W1]) { const o = m2.get(r[0]); if (!o) continue; const d = Math.round((r[1] - o[1]) * 100) / 100
  if (Math.abs(d) > 0.5) console.log(String(d).padStart(8), (r[0].split('/').length - 2 + ' ').padStart(3), r[0].split('/').pop().slice(0, 60).padEnd(60), r[2], o[2], JSON.stringify(r[3])) }
