// Quanto vale il margine di un `.btn-container`, e cambia col breakpoint?
//
// PERCHE' ESISTE. Il `paddingTop` di `button-group/default` in Figma porta una
// SOMMA — 8 del `margin-top` del `.btn` (core.css:9118) piu' l'utility `mt-*`
// che il consumatore scrive sul container — ed e' stato scritto come letterale
// su 685 istanze. Un letterale non puo' esprimere un'utility RESPONSIVE
// (`mt-md-3` = 8·8·24·24), quindi la domanda «cambia col breakpoint?» decide se
// quei letterali sono giusti o se serve una variabile per modo.
//
// Il CSS da solo non risponde: l'utility sta nel MARKUP di ogni include, e la
// stessa famiglia puo' averne una diversa per pagina (sei concept scrivono
// `mt-3`, cinque `mt-md-3`). Si misura il reso.
//
// USO: node tools/gate/sonda_btn_container.mjs [--pagine=a,b,c] [--json=FILE]
import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { INIT_EAGER, attendiImmagini } from './eager.mjs'
import { trovaChromium } from './chromium.mjs'

const ROOT = new URL('../..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const arg = (k, d) => (process.argv.find(a => a.startsWith(`--${k}=`)) || `=${d}`).split('=').slice(1).join('=')
const PORTA = Number(arg('porta', 8231))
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
  const slug = `__btnc_${nome.replace(/[^a-z0-9]/gi, '_')}.html`
  try { execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), percorso, slug], { cwd: ROOT }) }
  catch (e) { esito[nome] = { errore: String(e).slice(0, 120) }; continue }
  const perBanda = {}
  for (const L of LARG) {
    const pg = await b.newPage({ viewport: { width: L, height: 1000 }, deviceScaleFactor: 1 })
    await pg.addInitScript(INIT_EAGER)
    await pg.goto(`http://127.0.0.1:${PORTA}/${slug}`, { waitUntil: 'load' })
    await attendiImmagini(pg)
    perBanda[L] = await pg.evaluate(() => [...document.querySelectorAll('.btn-container')].map(c => {
      const s = getComputedStyle(c)
      const btn = c.querySelector('.btn')
      const sb = btn ? getComputedStyle(btn) : null
      return {
        cls: c.className.trim(),
        mt: parseFloat(s.marginTop), mb: parseFloat(s.marginBottom),
        btnMt: sb ? parseFloat(sb.marginTop) : null,
        btnMb: sb ? parseFloat(sb.marginBottom) : null,
      }
    }))
    await pg.close()
  }
  // stessa posizione nell'elenco = stesso elemento: si confrontano per indice
  const n = perBanda[414].length
  const coerente = LARG.every(L => perBanda[L].length === n)
  const voci = []
  for (let i = 0; i < n && coerente; i++) {
    const serie = LARG.map(L => perBanda[L][i])
    const somma = serie.map(v => v.mt + v.btnMt)          // cio' che Figma mette in paddingTop
    const cambia = new Set(somma).size > 1 || new Set(serie.map(v => v.mb + (v.btnMb || 0))).size > 1
    voci.push({ i, cls: serie[0].cls, mt: serie.map(v => v.mt), btnMt: serie.map(v => v.btnMt),
                paddingTopFigma: somma, mb: serie.map(v => v.mb), btnMb: serie.map(v => v.btnMb), cambia })
  }
  esito[nome] = coerente ? { n, voci } : { n, disallineata: LARG.map(L => perBanda[L].length) }
}
await b.close(); srv.kill()

const conCambio = []
for (const [p, d] of Object.entries(esito)) for (const v of (d.voci || [])) if (v.cambia) conCambio.push({ pagina: p, ...v })
const tot = Object.values(esito).reduce((s, d) => s + (d.voci ? d.voci.length : 0), 0)
console.log(`# .btn-container misurati: ${tot} su ${Object.keys(esito).length} pagine`)
console.log(`# che CAMBIANO col breakpoint: ${conCambio.length}`)
const firme = {}
for (const c of conCambio) { const k = c.paddingTopFigma.join('/') + '  mb=' + c.mb.join('/'); firme[k] = (firme[k] || 0) + 1 }
for (const [k, n] of Object.entries(firme).sort((a, b) => b[1] - a[1])) console.log(`  paddingTop ${k}  → ${n}`)
if (JSONOUT) { writeFileSync(JSONOUT, JSON.stringify({ esito, conCambio }, null, 1)); console.log('scritto ' + JSONOUT) }
