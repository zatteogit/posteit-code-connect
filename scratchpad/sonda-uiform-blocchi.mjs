// I blocchi di primo livello di `ui-elements-form`, alle quattro bande.
//
// Serve anche a ISOLARE un delta di pagina che il totale non sa nominare: su una
// schermata a cui manca una pillola, il residuo per banda
//   kit doc − pillola mancante − il suo margine − Σ residui delle pillole misurate
// e' un controllo indipendente per ognuna delle quattro, e la banda che non torna
// con le sorelle e' il difetto (06/09, giro 17).
// Serve a costruire i quattro frame di pagina: dice quanti blocchi ha `main`,
// quanto e' alto ognuno, e quale header/footer la pagina monta davvero.
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { rmSync, writeFileSync } from 'node:fs'
import { preparaPagina, attendiImmagini } from '../tools/gate/eager.mjs'
import { trovaChromium } from '../tools/gate/chromium.mjs'
const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8198
const slug = '__sonda_uiformb.html'
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), '/pages/ui-elements-form.shtml', slug], { cwd: ROOT })
const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
const esito = {}
try {
for (const L of [414, 768, 1024, 1334]) {
  const pg = await b.newPage({ viewport: { width: L, height: 1000 }, deviceScaleFactor: 1 })
  await preparaPagina(pg)
  await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 60000 })
  const zero = await attendiImmagini(pg)
  if (zero.length) process.stderr.write(`⚠ @${L}: ${zero.length} immagini a 0x0 → ${zero.slice(0,3)}\n`)
  await pg.addStyleTag({ content: '*,*::before,*::after{animation:none!important;transition:none!important}' })
  await pg.waitForTimeout(300)
  esito[L] = await pg.evaluate(() => {
    const r2 = n => Math.round(n * 100) / 100
    const box = e => { const b = e.getBoundingClientRect(); const s = getComputedStyle(e)
      return { cls: e.className || e.tagName.toLowerCase(), id: e.id || null, y: r2(b.y), h: r2(b.height), w: r2(b.width),
               m: [s.marginTop, s.marginBottom].map(v => parseFloat(v) || 0).join('/') } }
    const doc = document.documentElement
    const fondo = Math.max(...[...document.body.children].map(c => c.getBoundingClientRect().bottom))
    return {
      altezza: r2(fondo),
      header: [...document.querySelectorAll('header > *')].map(box),
      headerH: r2(document.querySelector('header').getBoundingClientRect().height),
      main: [...document.querySelectorAll('main > *')].map(box),
      mainH: r2(document.querySelector('main').getBoundingClientRect().height),
      footer: [...document.querySelectorAll('footer > *')].map(box),
      footerH: r2(document.querySelector('footer').getBoundingClientRect().height),
      // ⚠ lo scoping e' `#main >`: `.main-pills` da solo prende anche quelle dentro i
      // drawer, che stanno fuori dal flusso — dodici invece di dieci.
      pillole: [...document.querySelectorAll('#main > .main-pills')].map(e => {
        const h2 = e.querySelector('h2.area-heading')
        return { ...box(e), t: h2 ? h2.textContent.trim() : null } }),
      immagini: document.images.length,
      blocchiContent: document.querySelectorAll('main > .content').length,
    }
  })
  await pg.close()
}
} finally { await b.close(); srv.kill(); try { rmSync(join(KIT, slug)) } catch {} }
for (const L of Object.keys(esito)) {
  const e = esito[L]
  console.log(`\n=== ${L} === doc ${e.altezza} | header ${e.headerH} + main ${e.mainH} + footer ${e.footerH} = ${r(e.headerH+e.mainH+e.footerH)} | img ${e.immagini} | main>.content ${e.blocchiContent}`)
  for (const m of e.main) console.log(`   main> ${String(m.id||m.cls).slice(0,40).padEnd(42)} h=${String(m.h).padStart(9)} m=${m.m}`)
  console.log(`   pillole: ${e.pillole.map(p=>p.h).join(' · ')}`)
}
function r(n){return Math.round(n*100)/100}
writeFileSync(join(ROOT, 'scratchpad', 'uiform-blocchi.json'), JSON.stringify(esito, null, 1))
