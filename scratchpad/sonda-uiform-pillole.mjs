// CENSIMENTO DELLE PILLOLE DI `ui-elements-form`, dal DOM RENDERIZZATO.
//
// PERCHE' ESISTE. `RESIDUI.md` §14-ter dice «tredici pillole di vetrina» e che
// il lavoro e' «comporre istanze» perche' la famiglia Input in Figma esiste
// gia'. Sono due affermazioni con un numero dentro, e la regola di questo
// progetto e' che una voce di backlog con un numero dentro va RI-MISURATA
// prima di eseguirla. Il markup dice tredici include; il DOM dice quante
// pillole RENDONO, e quali elementi ci sono dentro.
//
// USO: node scratchpad/sonda-uiform-pillole.mjs [--larghezza=1334]
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { writeFileSync } from 'node:fs'
import { preparaPagina, attendiImmagini } from '../tools/gate/eager.mjs'
import { trovaChromium } from '../tools/gate/chromium.mjs'

const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const arg = (k, d) => (process.argv.find(a => a.startsWith(`--${k}=`)) || `=${d}`).split('=').slice(1).join('=')
const L = Number(arg('larghezza', 1334))
const PORTA = 8197

const slug = '__sonda_uiform.html'
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), '/pages/ui-elements-form.shtml', slug], { cwd: ROOT })

const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
const pg = await b.newPage({ viewport: { width: L, height: 1000 }, deviceScaleFactor: 1 })
await preparaPagina(pg)
await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 60000 })
const zero = await attendiImmagini(pg)
if (zero.length) process.stderr.write(`⚠ ${zero.length} immagini a 0x0\n`)
await pg.addStyleTag({ content: '*,*::before,*::after{animation:none!important;transition:none!important}' })
await pg.waitForTimeout(300)

const esito = await pg.evaluate(() => {
  const r2 = n => Math.round(n * 100) / 100
  const rende = e => { const b = e.getBoundingClientRect(); return b.width > 0 && b.height > 0 }
  const main = document.querySelector('#main')
  const pillole = [...main.children].map((p, i) => {
    const b = p.getBoundingClientRect()
    // il titolo della pillola: la prima h2/h3 che rende
    const t = [...p.querySelectorAll('h2,h3')].find(rende)
    // classi distinte degli elementi che rendono, con quante volte
    const conta = {}
    for (const e of p.querySelectorAll('*')) {
      if (!rende(e)) continue
      const c = String(e.className && e.className.baseVal !== undefined ? e.className.baseVal : e.className || '').trim()
      if (!c) continue
      conta[c] = (conta[c] || 0) + 1
    }
    return { i, cls: p.className, titolo: t ? t.textContent.trim().slice(0, 60) : null,
             y: r2(b.y), h: r2(b.height), rende: rende(p),
             nFigli: p.querySelectorAll('*').length, classi: conta }
  })
  // il testo nudo dentro #main (un include commentato male renderebbe testo)
  const testoNudo = [...main.childNodes].filter(n => n.nodeType === 3 && n.textContent.trim())
    .map(n => n.textContent.trim().slice(0, 120))
  return { pillole, testoNudo, altezzaDoc: r2(document.documentElement.scrollHeight) }
})

console.log(`larghezza ${L} — pillole in #main: ${esito.pillole.length}, che rendono: ${esito.pillole.filter(p => p.rende).length}`)
if (esito.testoNudo.length) console.log(`⚠ TESTO NUDO in #main: ${JSON.stringify(esito.testoNudo)}`)
for (const p of esito.pillole) {
  console.log(`\n[${p.i}] ${p.cls} — h ${p.h} @ y ${p.y} — ${p.nFigli} nodi${p.rende ? '' : '  ⚠ NON RENDE'}`)
  console.log(`     titolo: ${p.titolo}`)
}
writeFileSync(join(ROOT, 'scratchpad', `uiform-pillole-${L}.json`), JSON.stringify(esito, null, 1))
await b.close(); srv.kill()
