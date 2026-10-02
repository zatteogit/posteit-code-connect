// Su quali FONDI il kit mette i campi di modulo? Per ogni campo visibile (input, select, textarea, non nascosti) cerca il
// primo antenato che dipinge (colore di fondo non trasparente o immagine di fondo) e conta le firme fondo × pagina.
//   NODE_PATH=$(npm root -g) node tools/gate/sonda_fondi_campi.mjs [--larghezza=1024]
import { readFileSync, writeFileSync, unlinkSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { createRequire } from 'node:module'
import { preparaPagina, attendiImmagini } from './eager.mjs'
import { trovaChromium } from './chromium.mjs'
const require = createRequire(join(process.env.NODE_PATH || '', 'x')); const { chromium } = require('playwright')
const ROOT = new URL('../..', import.meta.url).pathname, KIT = join(ROOT, 'kit_posteit_current')
const L = Number((process.argv.find(a => a.startsWith('--larghezza=')) || '=1024').split('=')[1]), PORTA = 8311
const pagine = readFileSync(join(ROOT, 'scratchpad', 'pagine.tsv'), 'utf8').trim().split('\n').map(r => r.split('\t'))
const RACCOGLI = () => {
  const out = []
  for (const e of document.querySelectorAll('input:not([type=hidden]), select, textarea')) {
    const s = getComputedStyle(e), r = e.getBoundingClientRect()
    if (s.display === 'none' || s.visibility === 'hidden' || r.width < 4 || r.height < 4) continue
    if (e.closest('.sr-only')) continue
    let n = e.parentElement, fondo = null
    while (n) {
      const t = getComputedStyle(n)
      if (t.backgroundImage && t.backgroundImage !== 'none') { fondo = 'immagine'; break }
      const m = /rgba?\(([^)]+)\)/.exec(t.backgroundColor); if (m) { const p = m[1].split(',').map(parseFloat); if ((p.length > 3 ? p[3] : 1) > 0) { fondo = '#' + p.slice(0, 3).map(v => Math.round(v).toString(16).padStart(2, '0')).join('').toUpperCase(); break } }
      n = n.parentElement
    }
    const dove = n ? n.tagName.toLowerCase() + '.' + String(n.className || '').trim().split(/\s+/).slice(0, 3).join('.') : 'pagina'
    out.push({ fondo: fondo || 'nessuno', dove, tipo: e.tagName.toLowerCase() + (e.type ? ':' + e.type : '') })
  }
  return out
}
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' }); await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: trovaChromium() })
const tot = {}, saltate = [], art = []
try {
  for (const [nome, path] of pagine) {
    const slug = `__fc_${nome.replace(/[^a-z0-9]/gi, '_')}.html`
    try { execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), path, slug], { cwd: ROOT }) } catch (e) { saltate.push(nome); continue }
    art.push(join(KIT, slug))
    const pg = await b.newPage({ viewport: { width: L, height: 1000 } })
    try {
      await preparaPagina(pg); await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 45000 }); await attendiImmagini(pg)
      for (const c of await pg.evaluate(RACCOGLI)) { const k = c.fondo + ' | ' + c.dove; const d = (tot[k] = tot[k] || { n: 0, pagine: new Set(), tipi: new Set() }); d.n++; d.pagine.add(nome); d.tipi.add(c.tipo) }
    } catch (e) { saltate.push(nome + ': ' + e.message) }
    await pg.close()
  }
} finally { await b.close(); srv.kill(); for (const f of art) try { unlinkSync(f) } catch (e) {} }
const righe = Object.entries(tot).map(([k, d]) => ({ firma: k, n: d.n, pagine: [...d.pagine], tipi: [...d.tipi] })).sort((a, c) => c.n - a.n)
mkdirSync(join(ROOT, 'scratchpad', 'campi-boxati'), { recursive: true })
writeFileSync(join(ROOT, 'scratchpad', 'campi-boxati', 'fondi-campi-kit.json'), JSON.stringify({ larghezza: L, pagine: pagine.length, saltate, righe }, null, 1))
for (const r of righe) console.log(String(r.n).padStart(4), r.firma, '·', r.pagine.length, 'pag ·', r.pagine.slice(0, 4).join(','), '·', r.tipi.join(','))
console.log('pagine', pagine.length, 'saltate', saltate.length)
