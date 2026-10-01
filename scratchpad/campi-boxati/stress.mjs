// STRESS — casi estremi del campo boxed nel kit (etichetta, valore e nota lunghi;
// prefisso, icona in coda, stati), alle larghezze delle bande più 320, che è il
// Reflow di WCAG 1.4.10 (zoom al 400% su 1280).
//
//   python3 tools/ssi_inline.py /pages/posteit-area/form-generic/form-01.shtml __form01.html
//   python3 scratchpad/campi-boxati/costruisci.py      (scrive anche __boxed.css)
//   NODE_PATH=$(npm root -g) node scratchpad/campi-boxati/stress.mjs
//
// Per ogni etichetta misura la larghezza disponibile e quella che servirebbe
// (scrollWidth), e ne ricava quanti caratteri si vedono prima dei puntini.
import { writeFileSync, rmSync, readFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { createRequire } from 'node:module'
import { trovaChromium } from '../../tools/gate/chromium.mjs'

const require = createRequire(join(process.env.NODE_PATH || '', 'x'))
const { chromium } = require('playwright')
const QUI = dirname(new URL(import.meta.url).pathname)
const KIT = join(QUI, '..', '..', 'kit_posteit_current')
const LUNGA = 'Qual è il motivo principale di utilizzo del Libretto Minori che stai richiedendo?'
const MEDIA = 'Comune di nascita del minore'
const CASI = [
  ['nuda-lunga', LUNGA, ''],
  ['nuda-media', MEDIA, ''],
  ['icona-testa-lunga', LUNGA, 'prima'],
  ['coda-lunga', LUNGA, 'dopo'],
  ['select-lunga', LUNGA, 'select'],
  ['riposo-icona-26', 'Indirizzo di residenza fis', 'prima-vuoto'],
  ['riposo-icona-30', 'Indirizzo di residenza fiscale', 'prima-vuoto'],
]
const ICON = '<div class="input-group-addon"><span class="icon"><svg focusable="false"><use href="/assets-da/core/img/iconset/sprite.svg#012a-calendar-month-m"></use></svg></span></div>'

const src = readFileSync(join(KIT, '__form01.html'), 'utf8')
const campo = ([id, lab, tipo]) => {
  if (tipo === 'select')
    return `<div class="form-group form-group-abs form-group-boxed"><div class="select-wrapper" style="position:static"><label for="${id}" class="control-label stable">${lab}</label><select class="form-control" id="${id}"><option>Seleziona</option></select></div></div>`
  const vuoto = tipo === 'prima-vuoto'
  const inp = `<input type="text" class="form-control" id="${id}" placeholder=""${vuoto ? '' : ` value="Un valore anch'esso molto lungo, più largo del campo che lo contiene"`}>`
  const ctl = tipo.startsWith('prima') ? `<div class="input-group">${ICON}${inp}</div>` : tipo === 'dopo' ? `<div class="input-group">${inp}${ICON}</div>` : inp
  return `<div class="form-group form-group-abs form-group-boxed"><label class="control-label" for="${id}">${lab}</label>${ctl}<small class="note">Una nota di supporto lunga, che spiega il formato atteso e va a capo su più righe quando lo spazio non basta.</small></div>`
}
const corpo = `<form id="form-1"><div class="col-sm-12"><div class="main-pills main-pills-xs-basic"><div class="main-pills-wrap"><div class="row">${CASI.map((c) => `<div class="col-sm-6">${campo(c)}</div>`).join('')}</div></div></div></div></form>`
const a = src.indexOf('<form id="form-1"'), b = src.indexOf('</form>', a) + 7
writeFileSync(join(KIT, '__stress-boxed.html'), (src.slice(0, a) + corpo + src.slice(b)).replace('</head>', '<link rel="stylesheet" href="/__boxed.css">\n</head>'))

const browser = await chromium.launch({ executablePath: trovaChromium() })
const esito = {}
try {
  for (const w of [320, 360, 414, 768, 1024, 1440]) {
    const pg = await browser.newPage({ viewport: { width: w, height: 900 } })
    await pg.goto('http://localhost:8077/__stress-boxed.html', { waitUntil: 'networkidle' })
    esito[w] = await pg.evaluate(() => [...document.querySelectorAll('.form-group-boxed')].map((g) => {
      const l = g.querySelector('label'), box = g.querySelector('.input-group, .form-control')
      const testo = l.textContent.trim(), disp = l.clientWidth, serve = l.scrollWidth
      const visti = serve > disp ? Math.floor(testo.length * disp / serve) - 1 : testo.length
      return { id: g.querySelector('.form-control').id, box: Math.round(box.getBoundingClientRect().width), disp, serve, car: testo.length, visti, troncata: serve > disp, gruppo: Math.round(g.getBoundingClientRect().height) }
    }))
    await pg.screenshot({ path: join(QUI, 'scatti', `stress-${w}.png`), fullPage: true })
    await pg.close()
  }
} finally {
  await browser.close()
  rmSync(join(KIT, '__stress-boxed.html'), { force: true })
}
writeFileSync(join(QUI, 'stress-kit.json'), JSON.stringify(esito, null, 1))
for (const [w, r] of Object.entries(esito)) console.log(w, r.map((c) => `${c.id} box${c.box} lab${c.disp}/${c.serve} vede ${c.visti}/${c.car} h${c.gruppo}`).join(' | '))
