// Interno delle card del blocco 3 di `cerca-risultati`: la card icona
// (`panel-cards-default-icon`) e la prima detailed (che porta la `.list-check`).
// Serve a decidere COSA costruire, non a confermare un totale.
import { readdirSync, existsSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { INIT_EAGER, attendiImmagini } from '../tools/gate/eager.mjs'

const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const arg = (k, d) => (process.argv.find(a => a.startsWith(`--${k}=`)) || `=${d}`).split('=').slice(1).join('=')
const PORTA = Number(arg('porta', 8298))
const LARG = arg('larghezze', '414,768,1024,1200').split(',').map(Number)

const chrome = () => {
  for (const d of readdirSync('/opt/pw-browsers'))
    for (const c of [join('/opt/pw-browsers', d, 'chrome-linux', 'chrome'),
                     join('/opt/pw-browsers', d, 'chrome-linux', 'headless_shell')])
      if (existsSync(c)) return c
  throw new Error('Chromium non trovato')
}
const righe = readFileSync(join(ROOT, 'scratchpad', 'pagine.tsv'), 'utf8').trim().split('\n').map(r => r.split('\t'))
const riga = righe.find(([n]) => n === 'cerca-risultati')
const slug = '__cc_cerca-risultati.html'
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), riga[1], slug], { cwd: ROOT })

const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: chrome(), args: ['--no-sandbox'] })
const esito = {}
for (const L of LARG) {
  const pg = await b.newPage({ viewport: { width: L, height: 1000 }, deviceScaleFactor: 1 })
  await pg.addInitScript(INIT_EAGER)
  await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 45000 })
  await attendiImmagini(pg)
  esito[L] = await pg.evaluate(() => {
    const r2 = n => Math.round(n * 100) / 100
    const g = e => getComputedStyle(e)
    const m = s => [s.marginTop, s.marginRight, s.marginBottom, s.marginLeft].map(v => parseFloat(v) || 0).join('/')
    const p = s => [s.paddingTop, s.paddingRight, s.paddingBottom, s.paddingLeft].map(v => parseFloat(v) || 0).join('/')
    const d = (e, et) => { if (!e) return null; const s = g(e), r = e.getBoundingClientRect()
      return { et, cls: String(e.className || '').trim().slice(0, 54), w: r2(r.width), h: r2(r.height),
               m: m(s), p: p(s), font: `${parseFloat(s.fontSize)}/${parseFloat(s.lineHeight)} ${s.fontWeight}` } }

    // ⚠ TUTTO va scopato al BLOCCO 3. Il blocco 2 e' `display-pop` e contiene
    // card della stessa classe: un `querySelector` di pagina ne pesca una di
    // la' e restituisce 28/42 dove il blocco 3 rende 24/36 — cioe' il difetto
    // che stiamo misurando, letto sull'oggetto sbagliato.
    const B3 = [...document.querySelectorAll('main > .content')]
      .find(b => /Risultati Correlati/i.test(b.textContent || ''))
    const icona = B3.querySelector('.panel-cards-default-icon')
    const iw = icona.querySelector('.panel-wrap')
    const nodiIcona = [d(icona, 'panel'), d(iw, 'panel-wrap'), d(icona.querySelector('.panel-heading'), 'panel-heading'),
      d(icona.querySelector('.panel-heading h3'), 'h3'), d(icona.querySelector('.panel-body'), 'panel-body'),
      d(icona.querySelector('.cards-content'), 'cards-content'), d(icona.querySelector('.cards-content p'), 'p'),
      d(icona.querySelector('.cards-content .btn'), 'btn')]

    // prima card detailed (quella con la list-check), esclusa la copia dentro `.collapse`
    const det = [...B3.querySelectorAll('.panel-cards-detailed-bg')]
      .find(x => x.querySelector('.list-check') && !x.closest('.collapse'))
    const ul = det.querySelector('.list-check')
    const nodiDet = [d(det, 'panel'), d(det.querySelector('.picture-wrap'), 'picture-wrap'),
      d(det.querySelector('picture img'), 'img'), d(det.querySelector('.panel-wrap'), 'panel-wrap'),
      d(det.querySelector('.panel-body'), 'panel-body'), d(det.querySelector('.cards-text-heading'), 'h3'),
      d(det.querySelector('.cards-content'), 'cards-content'), d(det.querySelector('.advantage-detail'), 'advantage-detail'),
      d(ul, 'ul.list-check'), ...[...ul.children].map((li, i) => d(li, 'li' + (i + 1))),
      d(det.querySelector('.btn-container'), 'btn-container'), d(det.querySelector('.btn'), 'btn1')]

    // terza card: senza picture-wrap
    const senzaImg = [...B3.querySelectorAll('.panel-cards-detailed-bg')]
      .find(x => !x.querySelector('.picture-wrap') && !x.closest('.collapse'))
    // card 2: quella col paragrafo E l'immagine
    const par = [...B3.querySelectorAll('.panel-cards-detailed-bg')]
      .find(x => x.querySelector('.box-editable-area') && x.querySelector('.picture-wrap') && !x.closest('.collapse'))
    const nodiPar = [d(par, 'panel'), d(par.querySelector('.panel-wrap'), 'panel-wrap'),
      d(par.querySelector('.panel-body'), 'panel-body'), d(par.querySelector('.cards-text-heading'), 'h3'),
      d(par.querySelector('.cards-content'), 'cards-content'),
      d(par.querySelector('.cards-content > .row'), 'row'),
      d(par.querySelector('.box-editable-area'), 'box-editable-area'),
      d(par.querySelector('.box-editable-area').parentElement, 'col del testo'),
      d(par.querySelector('.btn-container'), 'btn-container')]
    return { par: nodiPar, senzaImg: [d(senzaImg, 'panel'), d(senzaImg.querySelector('.panel-wrap'), 'panel-wrap')] }
  })
  await pg.close()
}
await b.close(); srv.kill()
writeFileSync(join(ROOT, 'scratchpad', 'card-cerca-risultati.json'), JSON.stringify(esito, null, 1))
for (const L of LARG) {
  console.log(`\n=== ${L} ===`)
  for (const [k, v] of Object.entries(esito[L])) {
    console.log(' ' + k)
    for (const n of v) if (n) console.log(`   ${n.et.padEnd(17)} ${String(n.w).padStart(7)}×${String(n.h).padEnd(7)} m=${n.m} p=${n.p} ${n.font}`)
  }
}
