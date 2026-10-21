// SONDA ZOOM REALE — che cosa vede DAVVERO una persona che ingrandisce, su una pagina di produzione (form-01),
// col campo a filetto del kit e col boxed. Scatti a finestra intera, non provini di campo:
//   zoom interfaccia — finestra 1280×800 al 100 · 200 · 400% (dentro: 1280 · 640 · 320 px CSS, WCAG 1.4.10)
//   testo ingrandito — telefono 414×896:
//     «android»: ridimensionamento testo di Chrome Android al 200%, che moltiplica ogni corpo e interlinea (px compresi)
//                e lascia le larghezze (emulato scrivendo inline font-size e line-height ×2 su ogni elemento);
//     «browser»: dimensione caratteri del browser a 32 px, che cambia solo il rem — sul kit oggi non fa niente perché
//                core.css:133 fissa html, body a 16px (difetto del kit, WCAG 1.4.4).
//   python3 tools/ssi_inline.py /pages/posteit-area/form-generic/form-01.shtml __form01.html
//   server del kit su :8077 · NODE_PATH=$(npm root -g) node scratchpad/campi-boxati/sonda-zoom-reale.mjs
import { writeFileSync, readFileSync, mkdirSync, copyFileSync, rmSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { createRequire } from 'node:module'
import { trovaChromium } from '../../tools/gate/chromium.mjs'
import { preparaPagina, attendiImmagini } from '../../tools/gate/eager.mjs'
const require = createRequire(join(process.env.NODE_PATH || '', 'x'))
const { chromium } = require('playwright')
const QUI = dirname(new URL(import.meta.url).pathname)
const KIT = join(QUI, '..', '..', 'kit_posteit_current')
const OUT = join(QUI, 'scatti', 'reale'); mkdirSync(OUT, { recursive: true })
const src = readFileSync(join(KIT, '__form01.html'), 'utf8')
copyFileSync(join(QUI, 'boxed.css'), join(KIT, '__boxed.css'))
writeFileSync(join(KIT, '__zr-filetto.html'), src)
writeFileSync(join(KIT, '__zr-boxed.html'), src.replace('</head>', '<link rel="stylesheet" href="/__boxed.css">\n</head>')
  .replace(/form-group form-group-abs(?! form-group-boxed)/g, 'form-group form-group-abs form-group-boxed')
  .replaceAll('form-inline form-otp', 'form-inline form-otp form-otp-boxed'))
const SCENARI = [
  { nome: 'finestra-1280-zoom100', vw: 1280, vh: 800, dsf: 1 },
  { nome: 'finestra-1280-zoom200', vw: 640, vh: 400, dsf: 2 },
  { nome: 'finestra-1280-zoom400', vw: 320, vh: 200, dsf: 4 },
  { nome: 'telefono-414', vw: 414, vh: 896, dsf: 1 },
  { nome: 'telefono-414-testo200-android', vw: 414, vh: 896, dsf: 1, android: 2 },
  { nome: 'telefono-414-testo200-browser', vw: 414, vh: 896, dsf: 1, browser: 32 },
]
const browser = await chromium.launch({ executablePath: trovaChromium() })
const esito = {}
try {
  for (const s of SCENARI) for (const tipo of ['filetto', 'boxed']) {
    const ctx = await browser.newContext({ viewport: { width: s.vw, height: s.vh }, deviceScaleFactor: s.dsf })
    const pg = await ctx.newPage()
    await preparaPagina(pg)
    await pg.goto(`http://localhost:8077/__zr-${tipo}.html`, { waitUntil: 'networkidle' })
    await attendiImmagini(pg)
    if (s.browser) await pg.addStyleTag({ content: `:root { font-size: ${s.browser}px }` })   // il default del browser: perde contro html{font-size:16px} del kit
    if (s.android) await pg.evaluate((k) => {
      const els = [...document.body.querySelectorAll('*')]
      const misure = els.map(e => { const c = getComputedStyle(e); return [parseFloat(c.fontSize), c.lineHeight] })
      els.forEach((e, i) => { const [fs, lh] = misure[i]; e.style.setProperty('font-size', fs * k + 'px', 'important'); if (lh !== 'normal') e.style.setProperty('line-height', parseFloat(lh) * k + 'px', 'important') })
    }, s.android)
    await pg.waitForTimeout(300)
    // il primo campo del modulo in cima alla finestra, con 16 px CSS di aria sopra l'etichetta
    const info = await pg.evaluate(() => {
      const g = document.querySelector('.form-group-abs'); const l = g.querySelector('label')
      const top = Math.min(g.getBoundingClientRect().top, l.getBoundingClientRect().top) + window.scrollY
      window.scrollTo(0, Math.max(0, top - 16))
      const c = g.querySelector('.form-control'); const rb = (g.querySelector('.input-group') || c).getBoundingClientRect(), rl = l.getBoundingClientRect()
      const campi = [...document.querySelectorAll('.form-group-abs')].filter(x => { const r = x.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight }).length
      return { root: getComputedStyle(document.documentElement).fontSize, etichetta: getComputedStyle(l).fontSize, valore: getComputedStyle(c).fontSize, scatola: [Math.round(rb.width), Math.round(rb.height)],
        etichettaTagliata: l.scrollWidth > l.clientWidth + 1, campiVisibili: campi, larghezzaCSS: innerWidth, orizzontale: document.documentElement.scrollWidth > innerWidth + 1 }
    })
    // il «torna su» del kit (.back-to-top) compare scorrendo e sparisce dopo 2 s fermi (poste-it.js:79-112):
    // si scatta a pagina ferma, quando è sparito, o si fotografa una dissolvenza a metà
    await pg.waitForTimeout(3500)
    await pg.screenshot({ path: join(OUT, `${s.nome}-${tipo}.png`) })
    esito[`${s.nome}-${tipo}`] = info
    await ctx.close()
  }
} finally { await browser.close(); for (const f of ['__zr-filetto.html', '__zr-boxed.html', '__boxed.css']) rmSync(join(KIT, f), { force: true }) }
writeFileSync(join(QUI, 'misure-zoom-reale.json'), JSON.stringify(esito, null, 1))
console.log(JSON.stringify(esito, null, 1))
