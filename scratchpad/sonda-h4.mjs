// QUANTI ELEMENTI RENDONO LA RAMPA h4 (20/28) E QUANTI LA RAMPA h3 (20/30).
//
// PERCHE'. Nella scala del kit `h3` e `h4` hanno LO STESSO corpo (1.25rem = 20) e la
// stessa spaziatura (0): differiscono per la sola INTERLINEA, 30 contro 28
// (core.css:311-322). E' l'unico gradino della scala che non cambia corpo, e cambia
// l'interlinea nel verso sbagliato (piu' stretta su un livello piu' piccolo).
// Prima di decidere se e' un refuso da collassare o una rampa da tenere, serve il
// numero: quanti elementi RENDONO 28 e quanti 30, sulle pagine di produzione.
//
// Il markup non basta: `<h4 class="area-heading">` sembra vestito e `.area-heading`
// porta solo `margin-top: 24` (core.css:346), quindi rende la rampa base; mentre
// `<h4 class="h5">` e `<h4 class="fs-medium">` NON la rendono. Si misura il reso.
import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { preparaPagina, attendiImmagini } from '../tools/gate/eager.mjs'
import { trovaChromium } from '../tools/gate/chromium.mjs'

const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8231
const LARG = [414, 768, 1024, 1334]

const RACCOGLI = () => {
  const r2 = n => Math.round(n * 100) / 100
  const out = []
  for (const e of document.querySelectorAll('h1,h2,h3,h4,h5,h6,.h1,.h2,.h3,.h4,.h5,.h6,.title-small,.title-medium,.title-extrasmall')) {
    const s = getComputedStyle(e)
    if (s.display === 'none' || s.visibility === 'hidden') continue
    const b = e.getBoundingClientRect()
    if (!b.width || !b.height) continue
    const fs = r2(parseFloat(s.fontSize)), lh = r2(parseFloat(s.lineHeight))
    if (fs !== 20) continue                       // solo il gradino contestato
    out.push({ tag: e.tagName.toLowerCase(), cls: String(e.className || '').trim(),
      fs, lh, ls: s.letterSpacing, w: s.fontWeight,
      testo: (e.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 44),
      x: r2(b.x), y: r2(b.y + window.scrollY), h: r2(b.height) })
  }
  return out
}

const pagine = readFileSync(join(ROOT, 'scratchpad', 'pagine.tsv'), 'utf8').trim().split('\n').map(r => r.split('\t'))
const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
const righe = [], saltate = []
for (const [nome, path] of pagine) {
  const slug = `__h4_${nome.replace(/[^a-z0-9]/gi, '_')}.html`
  try { execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), path, slug], { cwd: ROOT }) }
  catch (e) { saltate.push(`${nome}: ssi`); continue }
  for (const L of LARG) {
    const pg = await b.newPage({ viewport: { width: L, height: 1000 }, deviceScaleFactor: 1 })
    try {
      await preparaPagina(pg)
      await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 45000 })
      await attendiImmagini(pg)
      for (const r of await pg.evaluate(RACCOGLI)) righe.push({ pagina: nome, larghezza: L, ...r })
    } catch (e) { saltate.push(`${nome}@${L}: ${e.message.slice(0, 60)}`) }
    await pg.close()
  }
}
await b.close(); srv.kill()
writeFileSync(join(ROOT, 'scratchpad', 'h4-kit.json'), JSON.stringify({ righe, saltate }, null, 1))
const per = {}
for (const r of righe) { const k = `lh=${r.lh} w=${r.w}`; (per[k] = per[k] || { n: 0, pag: new Set(), tag: new Set(), es: [] })
  per[k].n++; per[k].pag.add(r.pagina); per[k].tag.add(r.tag + (r.cls ? '.' + r.cls.split(/\s+/)[0] : ''))
  if (per[k].es.length < 5) per[k].es.push(`${r.pagina} «${r.testo}»`) }
console.log(`${righe.length} elementi a corpo 20 resi, su ${pagine.length} pagine x ${LARG.length} larghezze`)
if (saltate.length) console.log(`⚠ saltate ${saltate.length}: ${saltate.slice(0,4).join(' · ')}`)
for (const [k, v] of Object.entries(per).sort((a, c) => c[1].n - a[1].n)) {
  console.log(`\n${String(v.n).padStart(5)}  ${k}   ${v.pag.size} pagine`)
  console.log(`       tag: ${[...v.tag].slice(0, 8).join(', ')}`)
  for (const e of v.es) console.log(`       ${e}`)
}
