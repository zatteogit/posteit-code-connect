// SONDA MOTION · FOTOGRAMMI — che cosa si vede DAVVERO quando si clicca in un campo boxed e si scrive.
// Il browser col foglio di studio (boxed.css) su ui-elements-form: le transizioni CSS si fermano col dominio Animation
// del protocollo di Chrome (playbackRate 0) e si fotografano a tempi fissi, così il fotogramma a 100 ms è davvero a
// 100 ms e non «quando lo screenshot ci è riuscito». Poi si scrive un carattere alla volta, e si esce dal campo.
// Tre campi: testo semplice, prefisso a tendina (+39), importo con l'€ in coda.
//   server del kit su :8077, pagina __uiform-chip.html (python3 tools/ssi_inline.py /pages/ui-elements-form.shtml __uiform-chip.html)
//   NODE_PATH=$(npm root -g) node scratchpad/campi-boxati/sonda-motion-fotogrammi.mjs
import { readFileSync, writeFileSync, copyFileSync, rmSync, mkdirSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { createRequire } from 'node:module'
import { trovaChromium } from '../../tools/gate/chromium.mjs'
const require = createRequire(join(process.env.NODE_PATH || '', 'x'))
const { chromium } = require('playwright')
const QUI = dirname(new URL(import.meta.url).pathname)
const KIT = join(QUI, '..', '..', 'kit_posteit_current')
const OUT = join(QUI, 'scatti', 'motion'); mkdirSync(OUT, { recursive: true })
const src = readFileSync(join(KIT, '__uiform-chip.html'), 'utf8')
copyFileSync(join(QUI, 'boxed.css'), join(KIT, '__boxed.css'))
writeFileSync(join(KIT, '__mf-boxed.html'), src.replace('</head>', '<link rel="stylesheet" href="/__boxed.css">\n</head>')
  .replace(/form-group form-group-abs(?! form-group-boxed)/g, 'form-group form-group-abs form-group-boxed'))
const CAMPI = [
  { nome: 'testo', sel: 'input[type=text]:not([readonly]):not([disabled])', escludi: '.input-group', testo: 'Mario' },
  { nome: 'prefisso', sel: '[id="phone01a"]', testo: '3331234567' },
  { nome: 'importo', sel: '[id="004a"]', testo: '1250' },
]
const TEMPI = [0, 50, 100, 150, 200, 300]
const esito = {}
const browser = await chromium.launch({ executablePath: trovaChromium() })
try {
  for (const c of CAMPI) {
    const pg = await browser.newPage({ viewport: { width: 414, height: 900 }, deviceScaleFactor: 2 })
    const cdp = await pg.context().newCDPSession(pg)
    await pg.goto('http://localhost:8077/__mf-boxed.html', { waitUntil: 'networkidle' })
    // il campo: il primo che risponde al selettore (e, per il testo semplice, che non sta in un input-group)
    const h = await pg.evaluateHandle(({ sel, escludi }) => [...document.querySelectorAll(sel)].find(e => e.closest('.form-group-boxed') && !(escludi && e.closest(escludi)) && e.offsetParent), c)
    const id = await h.evaluate(e => { if (!e.id) e.id = '__mf'; return e.id })
    const grp = pg.locator(`[id="${id}"]`).locator('xpath=ancestor::div[contains(@class,"form-group")][1]')
    await grp.scrollIntoViewIfNeeded(); await pg.waitForTimeout(300)
    const scatti = []
    const scatta = async nome => { const f = `${c.nome}-${nome}.png`; await grp.screenshot({ path: join(OUT, f) }); scatti.push(nome) }
    await scatta('00-riposo')
    // fuoco col mouse: le transizioni partono ferme e si mettono a tempi fissi
    await cdp.send('Animation.enable'); await cdp.send('Animation.setPlaybackRate', { playbackRate: 0 })
    await pg.locator(`[id="${id}"]`).click()
    const durate = await pg.evaluate(() => document.getAnimations().map(a => a.effect.getTiming().duration + 'ms ' + (a.transitionProperty || a.animationName)))
    for (const t of TEMPI) { await pg.evaluate(t => document.getAnimations().forEach(a => { a.currentTime = t }), t); await scatta(`01-fuoco-${String(t).padStart(3, '0')}ms`) }
    await cdp.send('Animation.setPlaybackRate', { playbackRate: 1 })
    // digitazione: un fotogramma dopo il primo carattere, a metà e alla fine
    const passi = [1, Math.ceil(c.testo.length / 2), c.testo.length]
    let scritto = 0
    for (const p of passi) { await pg.keyboard.type(c.testo.slice(scritto, p), { delay: 40 }); scritto = p; await pg.waitForTimeout(350); await scatta(`02-scrive-${String(p).padStart(2, '0')}`) }
    // uscita: si clicca fuori
    await pg.mouse.click(5, 5); await pg.waitForTimeout(400); await scatta('03-compilato')
    esito[c.nome] = { id, scatti, transizioni: durate }
    await pg.close()
  }
} finally { await browser.close(); for (const f of ['__mf-boxed.html', '__boxed.css']) rmSync(join(KIT, f), { force: true }) }
writeFileSync(join(QUI, 'misure-motion-fotogrammi.json'), JSON.stringify(esito, null, 1))
console.log(JSON.stringify(esito, null, 1))
