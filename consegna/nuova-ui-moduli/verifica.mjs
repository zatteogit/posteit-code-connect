// VERIFICA del pacchetto nel kit vero, senza toccare file tracciati: copia CSS, JS, include e pagina
// nel kit come file temporanei «__*» (ignorati da git), risolve gli SSI, misura e cancella tutto.
//   (server del kit su :8077)  NODE_PATH=$(npm root -g) AXE=<percorso axe.min.js> node consegna/nuova-ui-moduli/verifica.mjs
import { readFileSync, writeFileSync, rmSync, mkdirSync, existsSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { execFileSync } from 'node:child_process'
import { createRequire } from 'node:module'
import { trovaChromium } from '../../tools/gate/chromium.mjs'
import { preparaPagina } from '../../tools/gate/eager.mjs'
const require = createRequire(join(process.env.NODE_PATH || '', 'x')); const { chromium } = require('playwright')
const QUI = dirname(new URL(import.meta.url).pathname), REPO = join(QUI, '..', '..'), KIT = join(REPO, 'kit_posteit_current')
const OUT = join(QUI, 'scatti'); mkdirSync(OUT, { recursive: true })
const tmp = ['__focus-ring-proposta.css', '__hover-proposta.css', '__fondi-proposta.css', '__tema-scuro-proposta.css', '__form-boxed.css', '__form-boxed.js', '__genericform-boxed.html', '__form-boxed.shtml', '__form-boxed.html']
const pag = readFileSync(join(QUI, 'pages/posteit-area/form-generic/form-boxed.shtml'), 'utf8')
  .replace('/assets-da/core/css/form-boxed.css', '/__form-boxed.css').replace('/assets-da/core/css/focus-ring-proposta.css', '/__focus-ring-proposta.css').replace('/assets-da/core/css/hover-proposta.css', '/__hover-proposta.css').replace('/assets-da/core/css/fondi-proposta.css', '/__fondi-proposta.css').replace('/assets-da/core/css/tema-scuro-proposta.css', '/__tema-scuro-proposta.css').replace('/assets-da/core/js/form-boxed.js', '/__form-boxed.js')
  .replace('/includes-da/object/pills-light-genericform-boxed.html', '/__genericform-boxed.html')
writeFileSync(join(KIT, '__form-boxed.css'), readFileSync(join(QUI, 'assets-da/core/css/form-boxed.css')))
for (const p of ['focus-ring-proposta', 'hover-proposta', 'fondi-proposta', 'tema-scuro-proposta']) writeFileSync(join(KIT, '__' + p + '.css'), readFileSync(join(QUI, 'assets-da/core/css/' + p + '.css')))
writeFileSync(join(KIT, '__form-boxed.js'), readFileSync(join(QUI, 'assets-da/core/js/form-boxed.js')))
writeFileSync(join(KIT, '__genericform-boxed.html'), readFileSync(join(QUI, 'includes-da/object/pills-light-genericform-boxed.html')))
writeFileSync(join(KIT, '__form-boxed.shtml'), pag)
const esito = {}
const browser = await chromium.launch({ executablePath: trovaChromium() })
try {
  execFileSync('python3', [join(REPO, 'tools/ssi_inline.py'), '/__form-boxed.shtml', '__form-boxed.html'], { cwd: REPO, stdio: 'inherit' })
  for (const w of [360, 414, 768, 1024, 1440]) {
    const pg = await browser.newPage({ viewport: { width: w, height: 900 } })
    await preparaPagina(pg)
    await pg.goto('http://localhost:8077/__form-boxed.html', { waitUntil: 'networkidle' })
    const r = await pg.evaluate(() => {
      const prob = [], vis = e => e && e.getClientRects().length && getComputedStyle(e).visibility !== 'hidden'
      const R = e => e.getBoundingClientRect(), ov = (a, b) => a.left < b.right - 0.5 && b.left < a.right - 0.5 && a.top < b.bottom - 0.5 && b.top < a.bottom - 0.5
      if (document.documentElement.scrollWidth > innerWidth) prob.push('scroll orizzontale ' + document.documentElement.scrollWidth)
      let n = 0
      for (const g of document.querySelectorAll('#form-1 .form-group-boxed')) {
        n++; const id = (g.querySelector('[id]') || {}).id
        const lab = g.querySelector(':scope > label.control-label, :scope > .select-wrapper > label, :scope > .input-upload > label')
        const box = g.querySelector(':scope > .input-group, :scope > .form-control, :scope > .select-wrapper > .form-control, :scope > .input-upload > .input-group')
        if (!box || !box.getClientRects().length) continue   // campo nascosto (indirizzo chiuso, «Altro periodo», campo del segmentato): non si misura
        const b = R(box)
        if (!g.querySelector('textarea') && Math.abs(b.height - 66) > 0.6) prob.push(id + ' box alto ' + b.height.toFixed(1))
        // il valore e gli addon non escono dal box
        for (const c of box.querySelectorAll('.input-group-addon, .form-control')) { const r = R(c); if (vis(c) && (r.right > b.right + 0.5 || r.bottom > b.bottom + 0.5)) prob.push(id + ' esce: ' + c.className) }
        if (lab && vis(lab)) {
          const l = R(lab); if (l.right > b.right - 15) prob.push(id + ' etichetta tocca il bordo destro')
          const inp = box.matches('.form-control') ? box : box.querySelector('input.form-control:not([tabindex="-1"]), select')
          if (inp && inp.value) { const t = document.createRange(); /* riga del valore: 33..57 */ if (l.bottom > b.top + 33 + 0.5) prob.push(id + ' etichetta sulla riga del valore') }
          for (const a of box.querySelectorAll('.input-group-addon')) { if (!vis(a)) continue; const rg = document.createRange(); rg.selectNodeContents(a); for (const r of rg.getClientRects()) if (r.width && ov(l, r)) prob.push(id + ' etichetta sopra il contenuto di un addon') }
        }
      }
      // l'interruttore e la checkbox: testo alla stessa x
      const tx = s => { const lab = document.querySelector(s); const t = [...lab.childNodes].find(x => x.nodeType === 3 && x.textContent.trim()); const rg = document.createRange(); rg.selectNodeContents(t); return rg.getBoundingClientRect().left }
      const allin = { switch: tx('label[for="notifiche-app"]'), checkbox: tx('label[for="consenso-condizioni"]') }
      return { campi: n, prob, allin, h: document.querySelector('#main').getBoundingClientRect().height }
    })
    esito[w] = r
    await pg.locator('#main').screenshot({ path: join(OUT, `form-${w}.png`) })
    await pg.close()
  }
  // focus ring: clic contro tastiera, e axe
  const pg = await browser.newPage({ viewport: { width: 1024, height: 900 } })
  await pg.goto('http://localhost:8077/__form-boxed.html', { waitUntil: 'networkidle' })
  const anello = async () => pg.evaluate(() => { const a = document.activeElement, box = a.closest('.input-group') || a; const s = getComputedStyle(box), s2 = getComputedStyle(a); return a.id + ' ' + (s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) && s.outlineColor !== 'rgba(0, 0, 0, 0)' ? 'focus ring box' : s2.outlineStyle !== 'none' && parseFloat(s2.outlineWidth) && s2.outlineColor !== 'rgba(0, 0, 0, 0)' ? 'focus ring campo' : 'nessun focus ring') })
  const fuoco = []
  for (const id of ['nome', 'telefono-fisso', 'ricarica', 'cell-numero']) { await pg.click('#' + id); fuoco.push('clic ' + await anello()) }
  await pg.focus('#nome'); await pg.keyboard.press('Tab'); fuoco.push('tab ' + await anello())
  await pg.focus('#cognome'); for (let i = 0; i < 3; i++) await pg.keyboard.press('Tab'); fuoco.push('tab ' + await anello())
  await pg.focus('#iban'); await pg.keyboard.press('Shift+Tab'); fuoco.push('tab ' + await anello())
  esito.fuoco = fuoco
  // JS facoltativo
  await pg.fill('#bollettino', '21'); await pg.focus('#nome'); await pg.click('[data-mostra-password]')
  esito.js = await pg.evaluate(() => [document.getElementById('bollettino').value, document.getElementById('password').type, document.querySelector('[data-mostra-password]').getAttribute('aria-pressed')])
  if (process.env.AXE && existsSync(process.env.AXE)) {
    await pg.addScriptTag({ path: process.env.AXE })
    esito.axe = await pg.evaluate(async () => { const r = await axe.run('#form-1', { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] }); return r.violations.map(v => v.id + ' (' + v.impact + ') ×' + v.nodes.length + ': ' + v.nodes.slice(0, 3).map(n => n.target.join(' ') + ' — ' + n.html.slice(0, 90) + ' — ' + (n.any[0] || {}).message).join(' | ')) })
  }
  await pg.locator('.container-toggles.toggles-boxed').evaluate(e => e.closest('fieldset').parentElement.scrollIntoView())
  const pz = await browser.newPage({ viewport: { width: 414, height: 900 }, deviceScaleFactor: 4 })
  await pz.goto('http://localhost:8077/__form-boxed.html', { waitUntil: 'networkidle' })
  await pz.evaluate(() => { const f = document.querySelectorAll('fieldset.form-choices'); const z = f[f.length - 2].parentElement; z.style.background = '#fff' })
  await pz.locator('fieldset.form-choices >> nth=-2').screenshot({ path: join(OUT, 'consensi-x4.png') })
  await pz.locator('fieldset.form-choices >> nth=-1').screenshot({ path: join(OUT, 'notifiche-x4.png') })
} finally { await browser.close(); for (const f of tmp) rmSync(join(KIT, f), { force: true }) }
writeFileSync(join(QUI, 'verifica.json'), JSON.stringify(esito, null, 1))
console.log(JSON.stringify(esito, null, 1))
