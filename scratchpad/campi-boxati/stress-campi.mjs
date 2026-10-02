// STRESS della LARGHEZZA DEL CAMPO (non della finestra): ogni tipo di campo del modulo clonato in contenitori da
// 120 a 560 px, in tre stati (vuoto, pieno con un valore lungo, errore con un messaggio lungo). Controlli: box più
// largo del contenitore, etichetta sopra un'icona, icona sopra il testo del valore, addon fuori dal box, nota o errore
// che escono, etichetta tagliata (con o senza ellissi), valore più stretto di 3 caratteri.
//   (server su :8091 con la cartella modulo)  NODE_PATH=$(npm root -g) OUT=<cartella> node scratchpad/campi-boxati/stress-campi.mjs
import { createRequire } from 'node:module'; import { join } from 'node:path'
import { trovaChromium } from '../../tools/gate/chromium.mjs'
const require = createRequire(join(process.env.NODE_PATH, 'x')); const { chromium } = require('playwright')
const OUT = process.env.OUT || '.'
const CAMPI = { 'testo': 'nome', 'testo con errore del kit': 'codice-fiscale', 'tendina': 'provincia', 'autocomplete con ×': 'comune',
  'email': 'email', 'prefisso + numero': 'cell-numero', 'prefisso fisso': 'telefono-fisso', 'importo con €': 'ricarica',
  'euro + centesimi': 'importo-euro', 'percentuale': 'detrazione', 'IBAN con prefisso': 'iban', 'codice + «Applica»': 'codice-sconto',
  'data di sistema': 'data-ritiro', 'data con calendario': 'appuntamento', 'area di testo': 'note-ritiro', 'caricamento': 'documento',
  'password + «Mostra»': 'password', 'data in tre box': 'nascita-giorno', 'OTP': 'otp-1', 'sola lettura': 'codice-cliente' }
const LARG = [120, 160, 200, 240, 280, 320, 400, 560]
const b = await chromium.launch({ executablePath: trovaChromium() })
const pg = await (await b.newContext({ viewport: { width: 3400, height: 900 }, deviceScaleFactor: 1 })).newPage()
await pg.goto('http://localhost:8091/prova.html', { waitUntil: 'load' }); await pg.waitForTimeout(600)
const tutti = []
for (const stato of ['vuoto', 'pieno', 'errore']) {
  const r = await pg.evaluate(({ CAMPI, LARG, stato }) => {
    document.getElementById('stress-campi')?.remove()
    const area = document.createElement('form'); area.id = 'stress-campi'; area.className = 'form-ui-boxed'; area.noValidate = true
    area.style.cssText = 'padding:24px;background:#fdfdfd;width:max-content;position:absolute;left:0;top:0;z-index:999'; document.body.appendChild(area)
    let n = 0; const out = []
    for (const [nome, id] of Object.entries(CAMPI)) {
      const sorg = document.getElementById(id); if (!sorg) { out.push('manca ' + id); continue }
      const g = sorg.closest('.form-otp-boxed') || sorg.closest('.form-fieldset-boxed') || sorg.closest('.form-group-boxed')
      const riga = document.createElement('div'); riga.style.cssText = 'display:flex;gap:24px;align-items:flex-start;margin-bottom:8px'
      const t = document.createElement('div'); t.textContent = nome; t.style.cssText = 'flex:0 0 150px;font:14px/20px sans-serif;color:#5d5e61;padding-top:20px'; riga.appendChild(t)
      for (const w of LARG) {
        const c = document.createElement('div'); c.className = 'stress-cella'; c.dataset.nome = nome; c.dataset.w = w; c.style.cssText = 'flex:0 0 ' + w + 'px;width:' + w + 'px;outline:1px dashed #c6c6c9'
        const k = g.cloneNode(true); n++
        k.querySelectorAll('[id]').forEach(e => e.id = e.id + '-s' + n)
        k.querySelectorAll('[for]').forEach(e => e.htmlFor = e.htmlFor + '-s' + n)
        k.querySelectorAll('[aria-describedby]').forEach(e => e.setAttribute('aria-describedby', e.getAttribute('aria-describedby').split(' ').map(x => x + '-s' + n).join(' ')))
        k.querySelectorAll('.calendario').forEach(e => e.remove())
        k.querySelectorAll('input:not([type=file]):not([type=date]), textarea').forEach(i => {
          if (stato === 'vuoto') { i.value = ''; return }
          if (i.closest('[data-otp]') || (i.maxLength > 0 && i.maxLength < 6)) { i.value = '8'.repeat(Math.max(1, i.maxLength > 0 ? i.maxLength : 1)); return }
          i.value = i.type === 'email' ? 'nome.cognome.lungo@dominio.example.it' : 'Valore molto lungo che non ci sta'
        })
        k.querySelectorAll('label.control-label').forEach(l => { l.classList.toggle('active', stato !== 'vuoto'); if (stato === 'vuoto' && !l.classList.contains('stable')) l.classList.remove('active') })
        if (stato === 'errore') {
          const bersaglio = k.matches('.form-group-boxed') ? k : k
          bersaglio.classList.add('has-error')
          let h = bersaglio.querySelector(':scope > .help-block'); if (!h) { h = document.createElement('span'); h.className = 'help-block'; bersaglio.appendChild(h) }
          h.textContent = 'Messaggio d’errore lungo: controlla il valore e riprova'
        }
        c.appendChild(k); riga.appendChild(c)
      }
      area.appendChild(riga)
    }
    // controlli
    const R = e => e.getBoundingClientRect(), vis = e => e && e.getClientRects().length && getComputedStyle(e).visibility !== 'hidden'
    const sopra = (a, b) => a.left < b.right - 0.5 && b.left < a.right - 0.5 && a.top < b.bottom - 0.5 && b.top < a.bottom - 0.5
    for (const c of area.querySelectorAll('.stress-cella')) {
      const tag = c.dataset.nome + ' @' + c.dataset.w, rc = R(c), p = []
      c.querySelectorAll('*').forEach(e => { if (vis(e) && R(e).width && R(e).right > rc.right + 0.5 && !e.closest('.sr-only')) p.push('esce dal contenitore: ' + (e.className || e.tagName).toString().split(' ')[0] + ' +' + (R(e).right - rc.right).toFixed(0)) })
      c.querySelectorAll('.form-group-boxed').forEach(g => {
        const lab = g.querySelector(':scope > label.control-label, :scope > .select-wrapper > label.control-label, :scope > .input-upload > label.control-label')
        const icone = [...g.querySelectorAll('.input-group-addon .icon, .input-group-addon button, .input-group-addon svg, .input-group-addon .btn')].filter(vis)
        if (vis(lab)) {
          icone.forEach(i => { if (sopra(R(lab), R(i))) p.push('etichetta sopra un’icona') })
          if (lab.scrollWidth > lab.clientWidth + 1) p.push(getComputedStyle(lab).textOverflow === 'ellipsis' ? 'etichetta con ellissi' : 'etichetta tagliata')
        }
        const v = g.querySelector('input.form-control, select.form-control')
        if (vis(v) && v.type !== 'file') {
          const cs = getComputedStyle(v), r = R(v), dentro = { left: r.left + parseFloat(cs.paddingLeft), right: r.right - parseFloat(cs.paddingRight), top: r.top, bottom: r.bottom }
          icone.forEach(i => { if (sopra(dentro, R(i))) p.push('icona sopra il valore') })
          if (dentro.right - dentro.left < 28) p.push('valore stretto ' + (dentro.right - dentro.left).toFixed(0) + ' px')
        }
      })
      for (const x of new Set(p)) out.push(tag + ' — ' + x)
    }
    return out
  }, { CAMPI, LARG, stato })
  await pg.waitForTimeout(200)
  const el = await pg.$('#stress-campi'); await el.screenshot({ path: join(OUT, 'stress-campi-' + stato + '.png') })
  for (const x of r) tutti.push(stato + ' · ' + x)
}
console.log(tutti.length ? tutti.join('\n') : 'nessun problema')
await b.close()
