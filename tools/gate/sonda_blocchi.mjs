// Altezze dei blocchi di primo livello (header, figli di <main>, footer) di una pagina a più larghezze.
// Serve a localizzare uno scarto d'altezza fra due larghezze della stessa banda.
//   node tools/gate/sonda_blocchi.mjs <percorso .shtml> [--larghezze=360,414]
//   node tools/gate/sonda_blocchi.mjs --tutte [--larghezze=360,414]   → scratchpad/blocchi/<larghezze>.json
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { unlinkSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { preparaPagina, attendiImmagini } from './eager.mjs'
import { trovaChromium } from './chromium.mjs'
const ROOT = new URL('../..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current'), slug = '__blocchi.html'
const arg = (k, d) => (process.argv.find(a => a.startsWith(`--${k}=`)) || `=${d}`).split('=').slice(1).join('=')
const LARG = arg('larghezze', '360,414').split(',').map(Number)
const TUTTE = process.argv.includes('--tutte')
const pagine = TUTTE ? readFileSync(join(ROOT, 'scratchpad', 'pagine.tsv'), 'utf8').trim().split('\n').map(r => r.split('\t')) : [['una', process.argv[2]]]
const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', '8332'], { cwd: KIT, stdio: 'ignore' }); await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
const tutto = {}, saltate = []
try {
 for (const [nomePag, percorso] of pagine) {
  const ris = {}
  try { execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), percorso, slug], { cwd: ROOT, stdio: 'ignore' }) } catch (e) { saltate.push(nomePag); continue }
  for (const W of LARG) {
    const pg = await b.newPage({ viewport: { width: W, height: 900 } })
    await preparaPagina(pg); await pg.goto(`http://localhost:8332/${slug}`, { waitUntil: 'networkidle' }); await attendiImmagini(pg)
    ris[W] = await pg.evaluate(() => {
      const h = e => Math.round(e.getBoundingClientRect().height * 100) / 100
      const nome = e => e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + (e.className && typeof e.className === 'string' ? '.' + e.className.trim().split(/\s+/).slice(0, 2).join('.') : '')
      const out = []
      for (const e of document.body.children) {
        if (getComputedStyle(e).display === 'none' || !h(e)) continue
        if (e.querySelector('main') && e.tagName !== 'MAIN') { for (const c of e.children) if (h(c)) out.push([nome(c), h(c)]) } else out.push([nome(e), h(e)])
        const m = e.tagName === 'MAIN' ? e : null
        if (m) for (const c of m.children) if (h(c)) out.push(['  ' + nome(c), h(c)])
      }
      return out
    })
    await pg.close()
  }
  tutto[nomePag] = ris
 }
} finally { await b.close(); srv.kill(); try { unlinkSync(join(KIT, slug)) } catch (e) {} }
if (TUTTE) { const d = join(ROOT, 'scratchpad', 'blocchi'); mkdirSync(d, { recursive: true }); writeFileSync(join(d, LARG.join('-') + '.json'), JSON.stringify({ LARG, saltate, tutto }, null, 1)); console.log('pagine', Object.keys(tutto).length, 'saltate', saltate.join(',') || 0); process.exit(0) }
const ris = tutto.una, [a, c] = LARG
ris[a].forEach((r, i) => { const o = ris[c][i]; console.log(r[0].padEnd(60), r[1], o ? o[1] : '-', o ? Math.round((r[1] - o[1]) * 100) / 100 : '') })
