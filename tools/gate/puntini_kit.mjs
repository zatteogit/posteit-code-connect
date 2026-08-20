// LATO KIT del censimento dei PUNTINI di carosello.
//
// PERCHE'. Direttiva dell'utente (20/08): «occhio a mettere anche il giusto
// numero di dot — vale ovunque». Il numero di puntini non e' una decorazione:
// e' **quante slide ha il carosello**, e slick lo calcola dividendo gli
// elementi per `slidesToShow`, che cambia col breakpoint. Su `home` il kit
// rende 3 puntini per 7 card di notizie a lg (3 per schermata) e ne renderebbe
// 7 solo se ne mostrasse una per volta.
//
// ⚠ Il conteggio NON si deduce dal markup: sette `<div class="col-sm-4">` non
// fanno sette puntini. Va misurato dal DOM renderizzato, dopo che slick si e'
// inizializzato, e **per banda** — e' esattamente la classe di dato che il
// kit produce e il file di design deve copiare.
//
// ⚠ Un carosello in autoplay cambia la slide corrente fra una misura e
// l'altra, ma NON il numero di puntini: qui non serve fissarlo. Serve invece
// `attendiImmagini`, perche' un carosello che non ha ancora impaginato le
// immagini puo' riportare un conteggio provvisorio.
//
// USO: node tools/gate/puntini_kit.mjs [--pagine=a,b] [--larghezze=414,768,1024,1334]
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { INIT_EAGER, attendiImmagini } from './eager.mjs'
import { trovaChromium } from './chromium.mjs'

const ROOT = new URL('../..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const arg = (k, d) => (process.argv.find(a => a.startsWith(`--${k}=`)) || `=${d}`).split('=').slice(1).join('=')
const PORTA = Number(arg('porta', 8251))
const LARG = arg('larghezze', '414,768,1024,1334').split(',').map(Number)
const righe = readFileSync(join(ROOT, 'scratchpad', 'pagine.tsv'), 'utf8').trim().split('\n').map(r => r.split('\t'))
const PAGINE = arg('pagine', righe.map(r => r[0]).join(',')).split(',').filter(Boolean)

const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
const esito = {}
const saltate = []

for (const nome of PAGINE) {
  const riga = righe.find(([n]) => n === nome)
  if (!riga) { saltate.push(`${nome}: assente da pagine.tsv`); continue }
  const slug = `__dots_${nome.replace(/[^a-z0-9]/gi, '_')}.html`
  execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), riga[1], slug], { cwd: ROOT })
  esito[nome] = {}
  for (const L of LARG) {
    const pg = await b.newPage({ viewport: { width: L, height: 1000 }, deviceScaleFactor: 1 })
    await pg.addInitScript(INIT_EAGER)
    await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 45000 })
    const zero = await attendiImmagini(pg)
    if (zero.length) saltate.push(`${nome}@${L}: ${zero.length} immagini a 0x0`)
    await pg.waitForTimeout(400)   // slick impagina dopo il load
    esito[nome][L] = await pg.evaluate(() => {
      const r2 = n => Math.round(n * 100) / 100
      const cls = e => String(e.className && e.className.baseVal !== undefined ? e.className.baseVal : e.className || '').trim()
      const out = []
      for (const ul of document.querySelectorAll('.slick-dots')) {
        const b = ul.getBoundingClientRect()
        const reso = b.width > 0 && b.height > 0 && getComputedStyle(ul).display !== 'none'
        // il carosello che li possiede: primo antenato .slick-slider
        let sl = ul.closest('.slick-slider')
        if (!sl) { let p = ul.previousElementSibling; while (p && !p.classList.contains('slick-slider')) p = p.previousElementSibling; sl = p }
        // ancora leggibile: il blocco .content che lo contiene, per indice
        const blocco = ul.closest('main > .content')
        const blocchi = [...document.querySelectorAll('main > .content')]
        out.push({
          blocco: blocco ? blocchi.indexOf(blocco) : null,
          carosello: sl ? cls(sl).slice(0, 70) : null,
          puntini: ul.querySelectorAll('li').length,
          slide: sl ? sl.querySelectorAll('.slick-slide:not(.slick-cloned)').length : null,
          reso, y: reso ? r2(b.top + scrollY) : null,
        })
      }
      return out
    })
    await pg.close()
  }
}
await b.close(); srv.kill()
mkdirSync(join(ROOT, 'scratchpad', 'puntini'), { recursive: true })
writeFileSync(join(ROOT, 'scratchpad', 'puntini', 'kit.json'), JSON.stringify(esito, null, 1))
const tot = Object.values(esito).reduce((a, p) => a + Object.values(p).reduce((x, v) => x + v.length, 0), 0)
console.log(`pagine: ${Object.keys(esito).length}  caroselli con puntini (pagina x banda): ${tot}`)
if (saltate.length) { console.log(`\n⚠ SALTATE / SOSPETTE (${saltate.length}):`); for (const s of saltate) console.log('  ' + s) }
else console.log('nessuna misura saltata')
