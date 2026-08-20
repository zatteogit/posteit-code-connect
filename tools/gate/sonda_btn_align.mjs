// Il contenuto di un `.btn-container` e' allineato a SINISTRA o CENTRATO?
//
// PERCHE' ESISTE. In Figma `button-group/default` dichiara
// `primaryAxisAlignItems: CENTER` sul gruppo e poi mette lo SLOT `Bottoni` a
// `MIN` + `FILL`: lo slot riempie il gruppo, quindi l'allineamento del gruppo
// e' INERTE e ogni bottone rende a sinistra. Il carrier vero e' lo slot, e il
// pannello mostra un valore che non governa niente — la firma peggiore, perche'
// chi legge il componente crede che sia gia' centrato.
//
// Nel kit l'allineamento NON e' del componente: `.btn-container` e' un blocco e
// i `.btn` sono inline-block, quindi seguono il `text-align` EREDITATO. Lo
// decide il consumatore — `.btn-container-center`, oppure un antenato
// `mode-center` / `text-center` / `.main-pills h2` a xs. Quindi la domanda
// «quanti sono centrati» non si risponde leggendo il CSS: si misura il reso,
// confrontando il centro del bottone col centro del suo contenitore.
//
// USO: node tools/gate/sonda_btn_align.mjs [--pagine=a,b] [--json=FILE]
import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { INIT_EAGER, attendiImmagini } from './eager.mjs'
import { trovaChromium } from './chromium.mjs'

const ROOT = new URL('../..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const arg = (k, d) => (process.argv.find(a => a.startsWith(`--${k}=`)) || `=${d}`).split('=').slice(1).join('=')
const PORTA = Number(arg('porta', 8232))
const LARG = [414, 768, 1024, 1334]
const JSONOUT = arg('json', '')

const righe = readFileSync(join(ROOT, 'scratchpad', 'pagine.tsv'), 'utf8').trim().split('\n').map(r => r.split('\t'))
const filtro = arg('pagine', '').split(',').filter(Boolean)
const pagine = filtro.length ? righe.filter(([n]) => filtro.includes(n)) : righe

const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })

const esito = {}
for (const [nome, percorso] of pagine) {
  const slug = `__btna_${nome.replace(/[^a-z0-9]/gi, '_')}.html`
  try { execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), percorso, slug], { cwd: ROOT }) }
  catch (e) { esito[nome] = { errore: String(e).slice(0, 120) }; continue }
  const perBanda = {}
  for (const L of LARG) {
    const pg = await b.newPage({ viewport: { width: L, height: 1000 }, deviceScaleFactor: 1 })
    await pg.addInitScript(INIT_EAGER)
    await pg.goto(`http://127.0.0.1:${PORTA}/${slug}`, { waitUntil: 'load' })
    await attendiImmagini(pg)
    perBanda[L] = await pg.evaluate(() => [...document.querySelectorAll('.btn-container')].map(c => {
      const cr = c.getBoundingClientRect()
      const btns = [...c.querySelectorAll('.btn')].filter(x => getComputedStyle(x).display !== 'none')
      if (!btns.length) return { cls: c.className.trim(), vuoto: true }
      const r0 = btns[0].getBoundingClientRect()
      const rN = btns[btns.length - 1].getBoundingClientRect()
      // il "contenuto" e' l'inviluppo dei bottoni visibili
      const sx = r0.left - (cr.left + parseFloat(getComputedStyle(c).paddingLeft))
      const dx = (cr.right - parseFloat(getComputedStyle(c).paddingRight)) - rN.right
      return {
        cls: c.className.trim(), n: btns.length,
        // scarto a sinistra e a destra dentro il box di contenuto del container
        sx: Math.round(sx * 100) / 100, dx: Math.round(dx * 100) / 100,
        textAlign: getComputedStyle(c).textAlign,
        larghezzaBtn: Math.round(rN.right - r0.left),
      }
    }))
    await pg.close()
  }
  const n = perBanda[414].length
  const coerente = LARG.every(L => perBanda[L].length === n)
  const voci = []
  for (let i = 0; i < n && coerente; i++) {
    const serie = LARG.map(L => perBanda[L][i])
    if (serie[0].vuoto) continue
    // CENTRATO quando lo scarto a sinistra e quello a destra coincidono (±1,5px
    // di arrotondamento del testo); SINISTRA quando lo scarto sinistro e' ~0 e
    // avanza spazio a destra. Tutto il resto e' da guardare.
    const cls = (L) => {
      const v = serie[L]
      if (Math.abs(v.sx - v.dx) <= 1.5) return 'centro'
      if (v.sx <= 1.5) return 'sinistra'
      if (v.dx <= 1.5) return 'destra'
      return 'altro'
    }
    voci.push({ i, cls: serie[0].cls, textAlign: LARG.map((_, j) => serie[j].textAlign),
      allineamento: LARG.map((_, j) => cls(j)), sx: serie.map(v => v.sx), dx: serie.map(v => v.dx) })
  }
  esito[nome] = coerente ? { n, voci } : { n, disallineata: LARG.map(L => perBanda[L].length) }
}
await b.close(); srv.kill()

const tutte = []
for (const [p, d] of Object.entries(esito)) for (const v of (d.voci || [])) tutte.push({ pagina: p, ...v })
const firme = {}
for (const v of tutte) { const k = v.allineamento.join('/'); firme[k] = (firme[k] || 0) + 1 }
console.log(`# .btn-container con almeno un .btn visibile: ${tutte.length} su ${Object.keys(esito).length} pagine`)
console.log('# allineamento del contenuto, per banda xs/sm/md/lg:')
for (const [k, n] of Object.entries(firme).sort((a, b) => b[1] - a[1])) console.log(`  ${k.padEnd(40)} → ${n}`)
const perClasse = {}
for (const v of tutte) {
  const k = (v.cls.includes('btn-container-center') ? 'btn-container-center' : 'btn-container (nudo)') + '  → ' + v.allineamento.join('/')
  perClasse[k] = (perClasse[k] || 0) + 1
}
console.log('# incrociato con la classe:')
for (const [k, n] of Object.entries(perClasse).sort((a, b) => b[1] - a[1])) console.log(`  ${k.padEnd(60)} → ${n}`)
if (JSONOUT) { writeFileSync(JSONOUT, JSON.stringify({ esito, tutte }, null, 1)); console.log('scritto ' + JSONOUT) }
