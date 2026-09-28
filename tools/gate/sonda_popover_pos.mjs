// sonda_popover_pos.mjs — dove si apre ogni popover della pillola `pills-light-popover.html`, rispetto al suo innesco.
//
//   node tools/gate/sonda_popover_pos.mjs [--json=scratchpad/popover-pos.json]
//
// `sonda_popover.mjs` misura le SCATOLE del palloncino; questa misura la POSA: il lato su cui Bootstrap lo apre davvero
// (la classe `.popover.top|bottom|left|right`, che puo' differire da `data-placement` quando lo spazio manca), lo scarto
// del palloncino dal bottone e la posizione della freccia. Serve a comporre in Figma la pillola coi popover aperti.
//
// La pillola e' un taglio dichiarato di `ssi_inline.py` (decisione dell'utente del 05/09): qui la si ri-inietta dal
// server del kit, come fa `sonda_popover.mjs`, e la si mette nel `main` al posto del taglio. Un innesco per volta: nel
// kit ne resta aperto uno solo.
import { writeFileSync, unlinkSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { trovaChromium } from './chromium.mjs'

const ROOT = new URL('../..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const arg = (k, d) => (process.argv.find(a => a.startsWith(`--${k}=`)) || `=${d}`).split('=').slice(1).join('=')
const PORTA = Number(arg('porta', 8274))
const JSONOUT = arg('json', '')
const LARG = [414, 768, 1024, 1440]

const { chromium } = await import('playwright-core')
const slug = '__poppos.html'
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), '/pages/ui-elements-form.shtml', slug], { cwd: ROOT, stdio: 'ignore' })
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 900))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
const esito = {}
try {
  for (const w of LARG) {
    const pg = await b.newPage({ viewport: { width: w, height: 1000 } })
    await pg.goto(`http://127.0.0.1:${PORTA}/${slug}`, { waitUntil: 'networkidle' })
    await pg.waitForTimeout(600)
    const ris = await pg.evaluate(async (url) => {
      const html = await (await fetch(url)).text()
      // al posto del taglio: dopo la pillola della tabella, come nel sorgente della pagina
      const pills = [...document.querySelectorAll('main .main-pills')]
      const dopo = pills.find(p => /GenericForm - Table/.test(p.textContent)) || pills[pills.length - 1]
      const host = document.createElement('div'); host.className = 'main-pills'; host.innerHTML = html
      dopo.after(host)
      window.jQuery('[data-toggle="popover"]', host).popover()
      await new Promise(r => setTimeout(r, 200))
      const R = e => { const r = e.getBoundingClientRect(); return { x: +(r.left).toFixed(2), y: +(r.top + scrollY).toFixed(2), w: +r.width.toFixed(2), h: +r.height.toFixed(2) } }
      const hostR = R(host)
      const bottoni = []; const out = []
      for (const t of host.querySelectorAll('[data-toggle="popover"]')) {
        const tb0 = R(t)
        bottoni.push({ testo: t.textContent.trim(), ...tb0, rx: +(tb0.x - hostR.x).toFixed(2), ry: +(tb0.y - hostR.y).toFixed(2) })
        t.scrollIntoView({ block: 'center' }); await new Promise(r => setTimeout(r, 100))
        window.jQuery(t).popover('show'); await new Promise(r => setTimeout(r, 250))
        const tb = R(t); const p = document.querySelector('.popover')
        const pb = R(p); const a = p.querySelector('.arrow'); const ab = R(a)
        const lato = ['top', 'bottom', 'left', 'right'].find(c => p.classList.contains(c))
        out.push({ testo: t.textContent.trim(), dichiarato: t.getAttribute('data-placement') || '(auto)', lato,
          titolo: (p.querySelector('.popover-title') || {}).textContent || '', popover: pb,
          dx: +(pb.x - tb.x).toFixed(2), dy: +(pb.y - tb.y).toFixed(2),
          frecciaDaPopover: { x: +(ab.x - pb.x).toFixed(2), y: +(ab.y - pb.y).toFixed(2), w: ab.w, h: ab.h },
          esceDalViewport: pb.x < 0 || pb.x + pb.w > innerWidth })
        window.jQuery(t).popover('hide'); await new Promise(r => setTimeout(r, 150))
      }
      return { host: hostR, bottoni, popover: out }
    }, `http://127.0.0.1:${PORTA}/includes-da/object/pills-light-popover.html`)
    esito[w] = ris
    await pg.close()
  }
} finally {
  await b.close(); srv.kill()
  const a = join(KIT, slug); if (existsSync(a)) unlinkSync(a)
}
for (const [w, r] of Object.entries(esito)) {
  console.log(`== ${w}  pillola ${r.host.w}×${r.host.h}`)
  for (const t of r.bottoni) console.log(`   bottone  ${t.testo.padEnd(48)} ${t.rx},${t.ry}  ${t.w}×${t.h}`)
  for (const p of r.popover) console.log(`   popover  ${p.testo.slice(0, 30).padEnd(30)} ${p.dichiarato.padEnd(7)}→ ${String(p.lato).padEnd(6)} ${p.popover.w}×${p.popover.h}  d(${p.dx},${p.dy})  freccia ${p.frecciaDaPopover.x},${p.frecciaDaPopover.y}${p.esceDalViewport ? '  ESCE' : ''}`)
}
if (JSONOUT) writeFileSync(join(ROOT, JSONOUT), JSON.stringify(esito, null, 1))
