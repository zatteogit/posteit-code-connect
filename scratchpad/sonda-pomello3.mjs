// Il pomello e' ::-webkit-slider-thumb: nel DOM non ha scatola. Il CSS lo DICHIARA
// (width/height 1.5rem = 24, core.css:6389) e la pista `.form-range-track` e' alta
// 0.4rem = 6,4: quindi il predicato che li separa NON e' il colore (sono tutti e due
// #0047bb) ne' una riga indovinata, e' l'ALTEZZA della corsa di blu per colonna.
// Si tiene la corsa di colonne alta piu' di 12 → e' il pomello, a qualunque valore.
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { rmSync } from 'node:fs'
import { preparaPagina, attendiImmagini } from '/home/user/posteit-code-connect/tools/gate/eager.mjs'
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs'
const ROOT = '/home/user/posteit-code-connect/'
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8337, slug = '__pom3.html'
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), '/pages/ui-elements-form.shtml', slug], { cwd: ROOT })
const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const DSF = 4
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
const lettore = await b.newPage()
async function colonne(buf) {
  return lettore.evaluate(async (b64) => {
    const img = new Image(); img.src = 'data:image/png;base64,' + b64
    await img.decode()
    const c = document.createElement('canvas'); c.width = img.width; c.height = img.height
    const g = c.getContext('2d'); g.drawImage(img, 0, 0)
    const d = g.getImageData(0, 0, c.width, c.height).data
    const h = []                       // altezza della corsa di blu, colonna per colonna
    for (let x = 0; x < c.width; x++) {
      let n = 0
      for (let y = 0; y < c.height; y++) {
        const i = (y * c.width + x) * 4
        if (d[i] < 60 && d[i+1] > 45 && d[i+1] < 100 && d[i+2] > 150) n++
      }
      h.push(n)
    }
    return { h, W: c.width, H: c.height }
  }, buf.toString('base64'))
}
const out = []
try {
  for (const W of [414, 768, 1024, 1334]) {
    const pg = await b.newPage({ viewport: { width: W, height: 1000 }, deviceScaleFactor: DSF })
    await preparaPagina(pg)
    await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 60000 })
    await attendiImmagini(pg)
    await pg.waitForTimeout(900)
    const els = await pg.$$('.container-range-slider .form-range')
    for (let i = 0; i < els.length; i++) {
      const m = await els[i].evaluate(e => {
        const inp = e.querySelector('input[type=range]'); const tr = e.querySelector('.form-range-track')
        const r = e.getBoundingClientRect(); const rt = tr.getBoundingClientRect()
        const cs = getComputedStyle(inp)
        return { v: Number(inp.value), W: r.width, inpW: inp.getBoundingClientRect().width,
                 trackW: rt.width, trackX: rt.x - r.x, trackH: rt.height, disabled: inp.disabled }
      })
      if (m.disabled) continue
      const shot = await els[i].screenshot()
      const { h, W: cw } = await colonne(shot)
      // soglia in PIXEL DI SCATTO: la pista e' 6,4 css → 25,6 a dsf 4; il pomello 24 → 96
      const soglia = 12 * DSF
      let a = -1, z = -1
      for (let x = 0; x < cw; x++) { if (h[x] > soglia) { if (a < 0) a = x; z = x } }
      const T = a < 0 ? null : (z + 1 - a) / DSF
      const centro = a < 0 ? null : ((a + z + 1) / 2) / DSF
      // T atteso dal posizionamento WebKit: centro = (W - T)*v/100 + T/2
      const Tpos = centro === null || m.v === 50 ? null : (centro - m.W * m.v / 100) / (0.5 - m.v / 100)
      const rec = { W, v: m.v, compW: +m.W.toFixed(2),
        trackW: +m.trackW.toFixed(2), trackAtteso: +((m.W - 16) * m.v / 100).toFixed(2),
        trackX: +m.trackX.toFixed(2), trackH: +m.trackH.toFixed(2),
        pomelloInk: T, pomelloCentro: centro === null ? null : +centro.toFixed(2),
        pomelloSx: a < 0 ? null : +(a / DSF).toFixed(2),
        Tdaposizione: Tpos === null ? null : +Tpos.toFixed(3) }
      out.push(rec); console.log(JSON.stringify(rec))
    }
    await pg.close()
  }
} finally { await b.close(); srv.kill(); try { rmSync(join(KIT, slug)) } catch {} }
