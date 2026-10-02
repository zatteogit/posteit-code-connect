// Scatti «KIT HTML attuale» per il confronto di ogni sezione dell'artefatto del modulo di prova.
// FOTOGRAFIA DEL KIT DI OGGI: ogni pezzo è un elemento reso da una pagina vera del kit (assemblata con
// tools/ssi_inline.py), a 1024 di viewport e deviceScaleFactor 1. Niente markup nostro: dove il kit
// un pezzo non ce l'ha, lo dice il testo (confronto-dati.py), non uno scatto.
// Scrive scatti/confronto/kit-pezzi/<sezione>-<k>.png, le misure lette dal DOM in kit-pezzi/misure.json,
// poi compone-kit-vero.py li impila in scatti/confronto/kit-1024-<sezione>.png con la didascalia per pezzo.
//   NODE_PATH=$(npm root -g) node scratchpad/campi-boxati/confronto-kit-vero.mjs [porta=8321]
//   python3 scratchpad/campi-boxati/compone-kit-vero.py
// I file __cfk-*.html scritti in kit_posteit_current/ si cancellano nel finally.
import { createRequire } from 'module'
import { join, dirname } from 'path'
import { spawn, execFileSync } from 'child_process'
import fs from 'fs'
import { trovaChromium } from '../../tools/gate/chromium.mjs'
import { preparaPagina, attendiImmagini } from '../../tools/gate/eager.mjs'
const require = createRequire(join(process.env.NODE_PATH || '', 'x')); const { chromium } = require('playwright')
const QUI = dirname(new URL(import.meta.url).pathname), REPO = join(QUI, '..', '..'), KIT = join(REPO, 'kit_posteit_current')
const PORTA = +(process.argv[2] || 8321), OUT = join(QUI, 'scatti/confronto/kit-pezzi')
fs.mkdirSync(OUT, { recursive: true })
for (const f of fs.readdirSync(OUT)) fs.unlinkSync(join(OUT, f))
const PAGINE = Object.fromEntries(fs.readFileSync(join(REPO, 'scratchpad/pagine.tsv'), 'utf8').trim().split('\n').map(r => r.split('\t')))

// Apertura dei pannelli che il kit apre al clic («Filtra»): stato reale, non costruito
const apri = id => `document.getElementById('${id}').classList.add('in')`
// pezzo: [didascalia, pagina, selettore, { riga: true → la .row che lo contiene, prep: js }]
const ui = 'ui-elements-form'
const PEZZI = [
  /* 0 Dati personali */ [
    ['Nome e Cognome', 'form-01', '.form-group-abs', { riga: true }],
    ['Errore', 'form-01', '.form-group-abs.has-error'],
    ['Sola lettura', ui, '.form-group-abs:has(.form-control-static)'],
    ['Data con calendario', ui, '.form-group-abs:has(#\\30 06)'],
    ['Tendina', ui, '.form-group-abs:has(#select-010)'],
    ['Radio in linea', 'form-privacy', '.form-group:has(input[type=radio])'],
  ],
  /* 1 Contatti */ [
    ['Email e telefono', 'form-01', '.form-group-abs:has(#\\30 04)', { riga: true }],
    ['Campo valido', ui, '.form-group-abs.has-success'],
    ['Prefisso fisso', ui, '.form-group-abs:has(#\\30 03a)'],
    ['Prefisso a tendina', ui, '.form-group-abs:has(#phone01a)'],
    ['Prefisso a tendina in attenzione', ui, '.form-group-abs:has(#phoneuff01a)'],
  ],
  /* 2 Ricerca e indirizzo (02/10): l'indirizzo nel kit non c'è (lo dice il testo) */ [
    ['Barra di ricerca', 'cerca-mappa', '.form-searchbar'],
    ['Filtri a chip (radio con un nome diverso ciascuna)', 'cerca-mappa', 'fieldset[role=radiogroup] .container-switch'],
    ['Filtri dei movimenti, pannello aperto', 'conti', '#collapseFilter', { prep: apri('collapseFilter') }],
  ],
  /* 3 Pagamento */ [
    ['Importo con l’euro in coda', ui, '.form-group-abs:has(#\\30 04a)'],
    ['Importo con i centesimi', ui, '.form-group-abs:has(#\\30 05a)'],
    ['Campo con la «i»', ui, '.form-group-abs:has(#datex-01-02)'],
    ['Campo con un bottone accanto', ui, '.input-upload', { riga: true }],
    ['Scelte in box', ui, '.form-group:has(.form-boxed)'],
    ['Scelte quadrate', ui, '.row.gx-3:has(.square-control)'],
    ['Tendina', ui, '.form-group-abs:has(#select-010)'],
    ['Checkbox', ui, '.form-group:has(#checkbox1)'],
  ],
  /* 4 Ritiro */ [
    ['Data con calendario', ui, '.form-group-abs:has(#\\30 06)'],
    ['Chip a scelta singola', ui, '.container-switch:has(input[type=radio])'],
    ['Ricerca', 'cerca-spedizioni', '.form-searchbar'],
    ['Localizzami', ui, '.form-group-abs:has(#geoloc-01)'],
    ['Importo con l’unità in coda', ui, '.form-group-abs:has(#\\30 04a)'],
    ['Area di testo', ui, '.form-group-abs:has(#campo-textarea-01)'],
  ],
  /* 5 Quantità e scelte brevi (02/10): stepper e segmentato nel kit non ci sono */ [
    ['Cursore (range slider, vetrina)', ui, '.container-range-slider'],
  ],
  /* 6 Profilo */ [
    ['Chip a scelta singola', ui, '.container-switch:has(input[type=radio])'],
    ['Chip a scelta multipla', ui, '.container-switch:has(input[type=checkbox])'],
    ['Radio in linea', 'form-privacy', '.form-group:has(input[type=radio])'],
    ['Scelte quadrate', ui, '.row.gx-3:has(.square-control)'],
  ],
  /* 7 Movimenti da scaricare */ [
    ['Periodi a chip, filtro aperto', 'conti', '#collapseFilter .container-switch', { prep: apri('collapseFilter') }],
    ['Dal e Al, filtro aperto', 'bacheca', '#collapseExample .row', { prep: apri('collapseExample') }],
  ],
  /* 8 Date: periodo e scadenza (02/10): la scadenza della carta nel kit non c'è */ [
    ['Dal e Al con l’icona del calendario, filtro aperto', 'bacheca', '#collapseExample .row', { prep: apri('collapseExample') }],
  ],
  /* 9 Documenti e accesso */ [
    ['Tendina', ui, '.form-group-abs:has(#select-010)'],
    ['Caricamento file col bottone', ui, '.input-upload', { riga: true }],
    ['File caricati, con «elimina»', ui, '.list-file:has(.box-cyan)'],
    ['Caricamento con trascinamento', ui, '.col-sm-6:has(> .dragging-upload #file-00)'],
    ['Caricamento in corso (54%)', ui, '.col-sm-6:has(> .dragging-upload):not(:has(input[type=file]))'],
    ['Password', 'login', '.form-group-abs:has(input[type=password])'],
    ['Codice usa e getta', ui, '.form-otp'],
    ['Disabilitato', ui, '.form-group-abs.disabled:has(#\\30 07)'],
  ],
  /* 10 Più scelte e codice (02/10): selezione multipla da elenco, reinvio e campo unico nel kit non ci sono */ [
    ['Chip a scelta multipla', ui, '.container-switch:has(input[type=checkbox])'],
    ['Codice usa e getta (vetrina, senza reinvio)', ui, '.form-otp'],
  ],
  /* 11 Consensi e preferenze */ [
    ['Messaggio grande', ui, '.box-messages-large.box-info'],
    ['Messaggio medio', ui, '.box-messages-medium.box-info'],
    ['Messaggio piccolo', ui, '.box-messages-small.box-success'],
    ['Checkbox', 'form-privacy', '.form-group:has(input[type=checkbox])'],
    ['Interruttori', ui, '.container-toggles'],
  ],
  /* 12 Prove da decidere */ [
    ['Campo con la «i»', ui, '.form-group-abs:has(#datex-01-02)'],
    ['Campo con la «i», popover aperto', ui, '.form-group-abs:has(#datex-01-02)', { clic: '#datex-01-02 ~ .input-group-addon button', popover: true }],
  ],
  /* 13 Prova stacco fra i campi */ [
    ['Campi uno sotto l’altro: 24 sotto ogni .form-group', 'form-01', '#form-1', { prep: "document.getElementById('form-1').style.display = 'flow-root'" }],
  ],
  /* 14 Prova icona dell’errore */ [
    ['Campo in errore, attenzione e valido: le pillole d’esito nell’etichetta', ui, '.form-group-abs:has(#\\30 01b)', { riga: true }],
  ],
  /* 15 Prova barra di ricerca */ [
    ['Barra di ricerca', 'cerca-mappa', '.form-searchbar'],
  ],
  /* 16 Prova filtri in pagina o in un pannello */ [
    ['Filtri dei movimenti, pannello aperto', 'conti', '#collapseFilter', { prep: apri('collapseFilter') }],
  ],
  /* 17 Prova calendario del periodo con conferma: nel kit un calendario per il periodo non c'è */ [
    ['Dal e Al con l’icona del calendario, filtro aperto', 'bacheca', '#collapseExample .row', { prep: apri('collapseExample') }],
  ],
  /* 18 Stati dei campi */ [
    ['Campo di testo: vuoto, errore, attenzione, valido, sola lettura', ui, '.form-group-abs:has(#\\30 01b)', { riga: true }],
    ['Disabilitato', ui, '.form-group-abs:has(#\\30 07)'],
    ['Tendina: vuota, disabilitata, errore', ui, '.form-group-abs:has(#select-010)', { riga: true }],
    ['Data disabilitata', ui, '.form-group-abs:has(#\\30 05)'],
    ['Area di testo in errore', ui, '.form-group-abs:has(#campo-textarea-02)'],
    ['Caricamento file col bottone', ui, '.input-upload', { riga: true }],
    ['File caricati, con «elimina»', ui, '.list-file:has(.box-cyan)'],
    ['Codice usa e getta: vuoto, valido', ui, '.form-otp', { riga: true }],
  ],
  /* 19 Campi su fondi diversi: nel kit non c'è un confronto da fotografare (testo solo) */ [],
]

const slug = new Set(PEZZI.flat().map(p => p[1]))
const scritti = []
let server
const b = await chromium.launch({ executablePath: trovaChromium() })
try {
  for (const s of slug) {
    const f = `__cfk-${s}.html`; scritti.push(join(KIT, f))
    execFileSync('python3', [join(REPO, 'tools/ssi_inline.py'), PAGINE[s], f], { cwd: REPO, stdio: 'ignore' })
  }
  server = spawn('python3', ['-m', 'http.server', String(PORTA), '-d', KIT], { stdio: 'ignore' })
  await new Promise(r => setTimeout(r, 800))
  const misure = {}
  for (let i = 0; i < PEZZI.length; i++) for (let k = 0; k < PEZZI[i].length; k++) {
    const [did, s, sel, opz = {}] = PEZZI[i][k]
    const pg = await b.newPage({ viewport: { width: 1024, height: 900 }, deviceScaleFactor: 1 })
    await preparaPagina(pg)
    await pg.goto(`http://localhost:${PORTA}/__cfk-${s}.html`, { waitUntil: 'networkidle' })
    const vuote = await attendiImmagini(pg)
    await pg.addStyleTag({ content: '*{animation:none!important;transition:none!important} .back-to-top{display:none!important}' })
    if (opz.prep) await pg.evaluate(opz.prep)
    await pg.waitForTimeout(300)
    let el = pg.locator(sel).filter({ visible: true }).first()
    if (!(await el.count())) throw new Error(`pezzo ${i}-${k} «${did}»: ${sel} non trovato su ${s}`)
    if (opz.riga) el = el.locator('xpath=ancestor::div[contains(concat(" ",normalize-space(@class)," ")," row ")][1]')
    await el.evaluate(e => e.scrollIntoView({ block: 'center' }))
    if (opz.clic) { await pg.locator(opz.clic).first().click(); await pg.waitForTimeout(400) }
    // la scatola dello scatto: l'elemento più tutto ciò che dipinge fuori (etichetta alzata nella banda da 28,
    // popover aperto), più 8 di margine; coordinate della finestra (l'elemento è al centro: uno scatto a pagina intera
    // ridimensiona la finestra e il kit chiude il popover)
    const { clip, mis } = await el.evaluate((e, popover) => {
      const vis = n => { const r = n.getBoundingClientRect(), cs = getComputedStyle(n); return r.width > 0 && r.height > 0 && r.right > 0 && r.left < innerWidth && cs.visibility !== 'hidden' && cs.display !== 'none' }
      // solo le foglie che dipingono (testo, controlli, immagini, icone): il padding di coda del contenitore
      // (24 sotto ogni .form-group) e il testo che lo segue restano fuori
      const foglia = n => !n.children.length || n.matches('input, select, textarea, img, svg, button, .form-control, .lever, .input-group-addon, .box-messages, .toggles, .square-control-button, .form-boxed, .box-rack')
      const dentroFoglia = n => { for (let p = n.parentElement; p && p !== e; p = p.parentElement) if (foglia(p) && p.children.length) return true; return false }
      let nodi = [...e.querySelectorAll('*')].filter(n => vis(n) && foglia(n) && !dentroFoglia(n))
      if (!nodi.length) nodi = [e]
      if (popover) nodi.push(...[...document.querySelectorAll('.popover')].filter(vis))
      const rs = nodi.map(n => n.getBoundingClientRect())
      const x0 = Math.min(...rs.map(r => r.left)), y0 = Math.min(...rs.map(r => r.top)), x1 = Math.max(...rs.map(r => r.right)), y1 = Math.max(...rs.map(r => r.bottom))
      const P = 8, clip = { x: Math.max(0, x0 - P), y: Math.max(0, y0 - P), width: Math.min(document.documentElement.clientWidth, x1 + P) - Math.max(0, x0 - P), height: y1 - y0 + 2 * P }
      // misure dichiarabili: campi, etichette, note, chip, interruttori, box
      const cs = (n, ...p) => n ? Object.fromEntries(p.map(k => [k, getComputedStyle(n)[k]])) : null
      const R = n => { const r = n.getBoundingClientRect(); return [+r.width.toFixed(1), +r.height.toFixed(1)] }
      const mis = {
        campi: [...e.querySelectorAll('.form-control')].filter(vis).slice(0, 4).map(n => ({ tag: n.tagName, wh: R(n), ...cs(n, 'borderTopWidth', 'borderBottom', 'borderRadius', 'backgroundColor', 'fontSize', 'color', 'borderBottomStyle') })),
        etichette: [...e.querySelectorAll('.control-label, legend, .label-like')].filter(vis).slice(0, 3).map(n => ({ t: n.textContent.trim().replace(/\s+/g, ' ').slice(0, 30), ...cs(n, 'fontSize', 'lineHeight', 'fontWeight', 'color') })),
        note: [...e.querySelectorAll('.note, small')].filter(vis).slice(0, 2).map(n => ({ t: n.textContent.trim().slice(0, 30), ...cs(n, 'fontSize', 'fontStyle', 'color') })),
        chip: [...e.querySelectorAll('.lever, .link-lever')].filter(vis).slice(0, 2).map(n => ({ t: n.textContent.trim().slice(0, 20), wh: R(n), ...cs(n, 'borderRadius', 'backgroundColor', 'color', 'fontSize', 'borderTopColor') })),
        box: [...e.querySelectorAll('.form-boxed, .toggles, .box-messages')].concat(e.matches('.box-messages') ? [e] : []).filter(vis).slice(0, 3).map(n => ({ c: n.className, wh: R(n), ...cs(n, 'borderTopWidth', 'borderTopColor', 'borderRadius', 'backgroundColor') })),
        intero: R(e),
      }
      return { clip, mis }
    }, !!opz.popover)
    if (!(clip.width > 0 && clip.height > 0)) throw new Error(`pezzo ${i}-${k}: scatola vuota ${JSON.stringify(clip)}`)
    const file = `${i}-${k}.png`
    try { await pg.screenshot({ path: join(OUT, file), clip }) } catch (x) { throw new Error(`pezzo ${i}-${k}: ${JSON.stringify(clip)} pagina ${JSON.stringify(await pg.evaluate(() => [scrollX, scrollY, document.documentElement.scrollWidth, document.documentElement.scrollHeight]))}`) }
    misure[`${i}-${k}`] = { didascalia: did, pagina: s, selettore: sel, opz, file, immaginiVuote: vuote, ...mis }
    console.log(i, k, did, '—', s, clip.width + '×' + Math.round(clip.height))
    await pg.close()
  }
  fs.writeFileSync(join(OUT, 'misure.json'), JSON.stringify(misure, null, 1))
} finally {
  await b.close(); if (server) server.kill()
  for (const f of scritti) { try { fs.unlinkSync(f) } catch {} }
}
