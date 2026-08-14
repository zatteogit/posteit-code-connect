// LATO KIT del censimento degli sfondi: le FASCE DIPINTE A TUTTA BANDA.
//
// PERCHE' QUESTO INVARIANTE. La richiesta dell'utente non e' sui *valori* dei
// fondi — quel giro e' gia' passato, e i due difetti trovati il 13/08 c'erano
// lo stesso — ma su **estensione e pila**: chi dipinge, fin dove, e sopra o
// sotto a cosa. Un censimento fatto solo lato Figma non puo' trovare il primo
// dei due (una fascia ASSENTE non ha un nodo da interrogare), e un confronto
// nodo-per-elemento fra i due lati non esiste.
//
// L'invariante che si confronta senza join e' la lista delle fasce dipinte
// **a tutta larghezza**: header, fedbar, blocchi hero, fasce concept, piede.
// Per ogni banda si ottiene una firma 1-D (y0, y1, colore) che dice
// esattamente «fin dove dipinge chi dipinge», e che i due lati producono con
// definizioni indipendenti.
//
// COSA NON VEDE, dichiarato: gli sfondi NON a tutta banda (card, pillole) —
// quelli hanno gia' il loro cancello nella ricetta della superficie; e la pila
// fra due fasce che non si sovrappongono, che non e' osservabile.
//
// USO: node tools/gate/fasce_kit.mjs [--pagine=a,b] [--larghezze=414,768,1024,1334]
import { readdirSync, existsSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { INIT_EAGER, attendiImmagini } from './eager.mjs'

const ROOT = new URL('../..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const arg = (k, d) => (process.argv.find(a => a.startsWith(`--${k}=`)) || `=${d}`).split('=').slice(1).join('=')
const PORTA = Number(arg('porta', 8244))
const LARG = arg('larghezze', '414,768,1024,1334').split(',').map(Number)
const righe = readFileSync(join(ROOT, 'scratchpad', 'pagine.tsv'), 'utf8').trim().split('\n').map(r => r.split('\t'))
const PAGINE = arg('pagine', righe.map(r => r[0]).join(',')).split(',').filter(Boolean)

const chrome = () => {
  for (const d of readdirSync('/opt/pw-browsers'))
    for (const c of [join('/opt/pw-browsers', d, 'chrome-linux', 'chrome'),
                     join('/opt/pw-browsers', d, 'chrome-linux', 'headless_shell')])
      if (existsSync(c)) return c
  throw new Error('Chromium non trovato')
}

const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: chrome(), args: ['--no-sandbox'] })
const esito = {}
let saltate = []

for (const nome of PAGINE) {
  const riga = righe.find(([n]) => n === nome)
  if (!riga) { saltate.push(`${nome}: assente da pagine.tsv`); continue }
  const slug = `__fasce_${nome.replace(/[^a-z0-9]/gi, '_')}.html`
  execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), riga[1], slug], { cwd: ROOT })
  esito[nome] = {}
  for (const L of LARG) {
    const pg = await b.newPage({ viewport: { width: L, height: 1000 }, deviceScaleFactor: 1 })
    await pg.addInitScript(INIT_EAGER)
    await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 45000 })
    const zero = await attendiImmagini(pg)
    if (zero.length) saltate.push(`${nome}@${L}: ${zero.length} immagini a 0x0`)
    await pg.addStyleTag({ content: '*,*::before,*::after{animation:none!important;transition:none!important}' })
    await pg.waitForTimeout(200)
    esito[nome][L] = await pg.evaluate(W => {
      const r2 = n => Math.round(n * 100) / 100
      const fasce = []
      for (const e of document.querySelectorAll('*')) {
        const s = getComputedStyle(e)
        if (s.visibility === 'hidden' || s.display === 'none' || parseFloat(s.opacity) === 0) continue
        const bg = s.backgroundColor, img = s.backgroundImage
        const tinta = bg && !/rgba\(0, 0, 0, 0\)|transparent/.test(bg)
        const imm = img && img !== 'none'
        if (!tinta && !imm) continue
        const b = e.getBoundingClientRect()
        if (b.width <= 0 || b.height <= 0) continue
        // a tutta banda: tocca entrambi i bordi del viewport
        if (!(b.left <= 0.5 && b.right >= W - 0.5)) continue
        fasce.push({ tag: e.tagName.toLowerCase(),
          cls: String(e.className && e.className.baseVal !== undefined ? e.className.baseVal : e.className || '').trim().slice(0, 60),
          y0: r2(b.top + scrollY), y1: r2(b.bottom + scrollY), colore: tinta ? bg : null, immagine: imm ? 'si' : null })
      }
      fasce.sort((a, b2) => a.y0 - b2.y0 || a.y1 - b2.y1)
      return { larghezza: W, documento: r2(Math.max(...[...document.body.children].map(c => c.getBoundingClientRect().bottom + scrollY))), fasce }
    }, L)
    await pg.close()
  }
}
await b.close(); srv.kill()
mkdirSync(join(ROOT, 'scratchpad', 'fasce'), { recursive: true })
writeFileSync(join(ROOT, 'scratchpad', 'fasce', 'kit.json'), JSON.stringify(esito, null, 1))
const tot = Object.values(esito).reduce((a, p) => a + Object.values(p).reduce((x, v) => x + v.fasce.length, 0), 0)
console.log(`pagine: ${Object.keys(esito).length}  fasce totali: ${tot}`)
if (saltate.length) { console.log(`\n⚠ SALTATE / SOSPETTE (${saltate.length}):`); for (const s of saltate) console.log('  ' + s) }
else console.log('nessuna misura saltata')
