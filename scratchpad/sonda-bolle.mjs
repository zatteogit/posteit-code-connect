// Il FOTOGRAMMA DICHIARATO delle bolle `.animation-objgroup` (decisione dell'utente).
//
// PERCHE' NON BASTA `animation-delay` NEGATIVO: ogni span ha la SUA durata
// (25, 12, 20, 18, 12, 15 s) e il SUO ritardo, quindi non esiste un «mezzo
// ciclo» comune. Un fotogramma dichiarato e' un tempo di orologio t: ogni
// animazione va portata a `currentTime = t` sulla propria linea temporale, che
// e' esattamente cio' che fa la Web Animations API — e che tiene conto del
// ritardo da sola.
//
// Si misura la SCATOLA RESA e lo stile calcolato, non i keyframe: le forme non
// sono tutte dischi (lo span 4 e' un TRIANGOLO fatto coi border, gli span 3 e 5
// sono ANELLI con border 4px) e il raggio e' animato.
//
// USO: node scratchpad/sonda-bolle.mjs [--t=12.5] [--pagine=b01,...] [--larghezze=...]
import { readdirSync, existsSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { INIT_EAGER, attendiImmagini } from '../tools/gate/eager.mjs'

const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const arg = (k, d) => (process.argv.find(a => a.startsWith(`--${k}=`)) || `=${d}`).split('=').slice(1).join('=')
const PORTA = Number(arg('porta', 8277))
const T = Number(arg('t', 12.5))
const LARG = arg('larghezze', '414,768,1024,1334').split(',').map(Number)
const PAGINE = arg('pagine', 'b01,b02,b03,b04,b05,menu').split(',')

const chrome = () => {
  for (const d of readdirSync('/opt/pw-browsers'))
    for (const c of [join('/opt/pw-browsers', d, 'chrome-linux', 'chrome'),
                     join('/opt/pw-browsers', d, 'chrome-linux', 'headless_shell')])
      if (existsSync(c)) return c
  throw new Error('Chromium non trovato')
}
const righe = readFileSync(join(ROOT, 'scratchpad', 'pagine.tsv'), 'utf8').trim().split('\n').map(r => r.split('\t'))
const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: chrome(), args: ['--no-sandbox'] })
const esito = { t: T, pagine: {} }
const avvisi = []

for (const nome of PAGINE) {
  const riga = righe.find(([n]) => n === nome)
  if (!riga) { avvisi.push(`${nome}: assente da pagine.tsv`); continue }
  const slug = `__bolle_${nome.replace(/[^a-z0-9]/gi, '_')}.html`
  execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), riga[1], slug], { cwd: ROOT })
  esito.pagine[nome] = {}
  for (const L of LARG) {
    const pg = await b.newPage({ viewport: { width: L, height: 1000 }, deviceScaleFactor: 1 })
    await pg.addInitScript(INIT_EAGER)
    await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 45000 })
    await attendiImmagini(pg)
    const r = await pg.evaluate(T => {
      const r2 = n => Math.round(n * 100) / 100
      // fotogramma: ogni animazione alla propria currentTime = T (il ritardo e' gia' dentro)
      const anims = document.getAnimations()
      let mosse = 0
      for (const a of anims) {
        const n = a.animationName || (a.effect && a.effect.getKeyframes ? '' : '')
        if (!/animate-(move|opacity|radius|DownUp)/.test(a.animationName || '')) continue
        a.pause(); a.currentTime = T * 1000; mosse++
      }
      const cls = e => String(e.className || '').trim()
      const out = []
      for (const g of document.querySelectorAll('.animation-objgroup')) {
        const bg = g.getBoundingClientRect()
        const gruppo = { classi: cls(g), x: r2(bg.x), y: r2(bg.y + scrollY), w: r2(bg.width), h: r2(bg.height), span: [] }
        ;[...g.children].forEach((s, i) => {
          const bs = s.getBoundingClientRect(), cs = getComputedStyle(s)
          // la scatola di getBoundingClientRect e' quella del rettangolo RUOTATO: per
          // costruire serve la forma prima della trasformata, piu' angolo e traslazione.
          const m = /matrix\(([^)]+)\)/.exec(cs.transform)
          let rot = 0, tx = 0, ty = 0
          if (m) { const [a, b2, , , e, f] = m[1].split(',').map(Number)
            rot = r2(Math.atan2(b2, a) * 180 / Math.PI); tx = r2(e); ty = r2(f) }
          const bw = parseFloat(cs.borderTopWidth) || 0
          const cssW = parseFloat(cs.width) || 0, cssH = parseFloat(cs.height) || 0
          // scatola di bordo prima della trasformata (il border-box e' contenuto+bordi)
          const boxW = cssW + bw + (parseFloat(cs.borderRightWidth) || 0)
          const boxH = cssH + bw + (parseFloat(cs.borderBottomWidth) || 0)
          gruppo.span.push({ i: i + 1,
            bboxX: r2(bs.x - bg.x), bboxY: r2(bs.y - bg.y), bboxW: r2(bs.width), bboxH: r2(bs.height),
            cssW: r2(cssW), cssH: r2(cssH), boxW: r2(boxW), boxH: r2(boxH),
            rot, tx, ty,
            left: cs.left, bottom: cs.bottom,
            bg: cs.backgroundColor, radius: cs.borderRadius, opacity: r2(parseFloat(cs.opacity)),
            bordo: [cs.borderTopWidth, cs.borderRightWidth, cs.borderBottomWidth, cs.borderLeftWidth].join('/'),
            bordoColore: cs.borderBottomColor,
            transform: cs.transform })
        })
        out.push(gruppo)
      }
      return { animazioniFermate: mosse, gruppi: out,
        modeDark: !!document.querySelector('.mode-dark') }
    }, T)
    if (!r.animazioniFermate) avvisi.push(`${nome}@${L}: nessuna animazione fermata — il fotogramma non e' garantito`)
    if (!r.gruppi.length) avvisi.push(`${nome}@${L}: nessun .animation-objgroup`)
    esito.pagine[nome][L] = r
    await pg.close()
  }
}
await b.close(); srv.kill()
writeFileSync(join(ROOT, 'scratchpad', 'bolle-kit.json'), JSON.stringify(esito, null, 1))
console.log(`t = ${T}s — pagine: ${Object.keys(esito.pagine).length}`)
if (avvisi.length) { console.log(`\n⚠ AVVISI (${avvisi.length}):`); for (const a of avvisi) console.log('  ' + a) }
else console.log('nessun avviso')
