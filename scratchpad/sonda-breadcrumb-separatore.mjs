// IL SEPARATORE DEL BREADCRUMB: quanto vale, e dove cade l'etichetta.
//
// PERCHE' ESISTE. Nel kit il separatore non e' un elemento: e' un ::before del li
// che SEGUE, e fra due li c'e' anche il whitespace inline di due inline-block.
// Le due quantita' vanno misurate INSIEME, perche' in Figma le porta un nodo solo
// (il frame `wrap` dentro .atom/breadcrumbs-item): confrontare il solo ::before
// con la larghezza del wrap fa sembrare Figma piu' largo di 4,5 su ogni voce.
//
//   .breadcrumb > li + li::before             content ' / '  padding 0 .125rem   core.css:8910
//   .breadcrumb > li + li:last-child::before  content '->'   padding 0 .25rem 0 .125rem  :8916
//
// USO   node scratchpad/sonda-breadcrumb-separatore.mjs
//       -> scratchpad/breadcrumb-separatore-kit.json
import { readFileSync, writeFileSync, readdirSync } from 'node:fs'
import { execFileSync, spawn } from 'node:child_process'
import { preparaPagina, attendiImmagini } from '/home/user/posteit-code-connect/tools/gate/eager.mjs'
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs'
const ROOT = '/home/user/posteit-code-connect/'
// La larghezza lg NON e' la stessa su tutte le pagine (dieci sono a 1200, non a
// 1334): si legge dalla base del ciclo, che e' l'unico posto dove sta scritta.
const SLUG = { 'bpol/carte': 'carte', 'bpol/conti': 'conti', 'index': 'myposte-index' }
const PARTI = ROOT + 'scratchpad/ciclo-schermate/grezzo/parti/'
const LG = {}
for (const f of readdirSync(PARTI).filter(x => /^p\d+\.txt$/.test(x)))
  for (const r of readFileSync(PARTI + f, 'utf8').trim().split('\n')) {
    const c = r.split('\t')
    if (c[1] === 'lg') { const s = c[0].split(' \u00b7 ')[0]; LG[SLUG[s] || s] = Number(c[2]) }
  }
const pagine = readFileSync(ROOT + 'scratchpad/pagine.tsv', 'utf8').trim().split('\n').map(r => r.split('\t'))
const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', '8244'], { cwd: ROOT + 'kit_posteit_current', stdio: 'ignore' })
await new Promise(r => setTimeout(r, 900))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
const out = {}
for (const [nome, path] of pagine) {
  const L = LG[nome]; if (!L) continue
  const slug = `__bc_${nome.replace(/[^a-z0-9]/gi, '_')}.html`
  try { execFileSync('python3', [ROOT + 'tools/ssi_inline.py', path, slug], { cwd: ROOT }) } catch { continue }
  const pg = await b.newPage({ viewport: { width: L, height: 1000 }, deviceScaleFactor: 1 })
  try {
    await preparaPagina(pg)
    await pg.goto(`http://127.0.0.1:8244/${slug}`, { waitUntil: 'networkidle', timeout: 45000 })
    await attendiImmagini(pg)
    const r = await pg.evaluate(() => {
      const r2 = n => Math.round(n * 100) / 100
      const ol = document.querySelector('.breadcrumb')
      if (!ol) return null
      const ob = ol.getBoundingClientRect()
      if (!ob.width || !ob.height) return { reso: false }
      const voci = [...ol.querySelectorAll('li')].map(li => {
        const lb = li.getBoundingClientRect()
        // il separatore e' un ::before del li: la sua larghezza e' lo scarto
        // fra il bordo sinistro del li e il primo nodo di testo/elemento reso
        const bf = getComputedStyle(li, '::before')
        const inner = li.firstElementChild ? li.firstElementChild.getBoundingClientRect() : null
        // il testo puro: usa un Range sul primo nodo di testo non vuoto
        let tx = null
        for (const n of li.childNodes) {
          if (n.nodeType === 3 && n.textContent.trim()) { const rg = document.createRange(); rg.selectNode(n); const rb = rg.getBoundingClientRect(); if (rb.width) { tx = r2(rb.x); break } }
          if (n.nodeType === 1) { const rb = n.getBoundingClientRect(); if (rb.width) { tx = r2(rb.x); break } }
        }
        return { x: r2(lb.x), w: r2(lb.width), etichetta: tx, sepW: tx === null ? null : r2(tx - lb.x),
                 testo: li.textContent.replace(/\s+/g, ' ').trim().slice(0, 24),
                 bfContent: bf.content }
      })
      const gap = []
      for (let i = 1; i < voci.length; i++) gap.push(r2(voci[i].x - (voci[i - 1].x + voci[i - 1].w)))
      return { reso: true, olX: r2(ob.x), olW: r2(ob.width), olH: r2(ob.height), voci, gap }
    })
    if (r) out[nome] = { larghezza: L, ...r }
  } catch (e) { out[nome] = { errore: e.message } }
  await pg.close()
}
await b.close(); srv.kill()
writeFileSync(ROOT + 'scratchpad/breadcrumb-separatore-kit.json', JSON.stringify(out, null, 1))
const n = Object.entries(out).filter(([, v]) => v.reso)
console.log(`${n.length} pagine con breadcrumb resa (su ${Object.keys(out).length} misurate)`)
for (const [k, v] of n) console.log(`${k.padEnd(34)} voci=${v.voci.length} sep=[${v.voci.map(x => x.sepW).join(', ')}] gap=[${v.gap.join(', ')}] ult.etichetta=${v.voci[v.voci.length - 1].etichetta}`)
