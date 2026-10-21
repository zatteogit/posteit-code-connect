// Stacchi verticali reali fra campi consecutivi del modulo (prova.html su :8091), alle larghezze delle bande.
//   NODE_PATH=$(npm root -g) node scratchpad/campi-boxati/sonda-stacchi.mjs [url]
// Unità = .form-group-boxed o fieldset di primo livello (non dentro un'altra unità), nelle sezioni del modulo
// (fino a «Consensi e preferenze»). Inchiostro = scatola unita dei discendenti visibili (non il padding del gruppo).
// Per ogni unità si cerca la più vicina SOTTO con sovrapposizione orizzontale nella stessa sezione: stacco = top(b) − bottom(a).
// La coda di a dice che cosa la chiude (box, nota, errore, link…), la testa di b che cosa la apre (box, legenda, domanda).
import { createRequire } from 'node:module'; import { join } from 'node:path'; import { writeFileSync } from 'node:fs'
import { trovaChromium } from '../../tools/gate/chromium.mjs'
const require = createRequire(join(process.env.NODE_PATH || '', 'x')); const { chromium } = require('playwright')
const INDIRIZZO = process.argv[2] || 'http://localhost:8091/prova.html'
const b = await chromium.launch({ executablePath: trovaChromium() }); const out = {}
for (const w of [360, 414, 768, 1024, 1440]) {
  const pg = await b.newPage({ viewport: { width: w, height: 900 } }); await pg.goto(INDIRIZZO, { waitUntil: 'networkidle' })
  out[w] = await pg.evaluate(() => {
    const vis = e => { const r = e.getBoundingClientRect(), s = getComputedStyle(e); return r.height > 0 && r.width > 0 && s.visibility !== 'hidden' && s.display !== 'none' && !e.closest('[hidden]') }
    const sezioni = [...document.querySelectorAll('.main-pills')].filter(s => s.offsetHeight)
    const fine = sezioni.findIndex(s => /Prove da decidere/.test(s.querySelector('h2')?.textContent || ''))
    const res = []
    sezioni.slice(0, fine < 0 ? undefined : fine).forEach(s => {
      const tit = s.querySelector('h2')?.textContent.trim()
      const unita = [...s.querySelectorAll('.form-group-boxed, fieldset')].filter(u => vis(u) && !u.parentElement.closest('.form-group-boxed, fieldset'))
      const info = unita.map(u => {
        const foglie = [...u.querySelectorAll('*')].filter(e => vis(e) && !['svg','use','path','img','span'].includes(e.tagName.toLowerCase()) || e.matches('.help-block, .note'))
        const fv = foglie.filter(vis); const rs = fv.map(e => e.getBoundingClientRect())
        const top = Math.min(...rs.map(r => r.top)), bot = Math.max(...rs.map(r => r.bottom)), r = u.getBoundingClientRect()
        const ultimo = fv.filter(e => Math.abs(e.getBoundingClientRect().bottom - bot) < 0.5).map(e => e.matches('.note') ? 'nota' : e.matches('.help-block') ? 'errore' : e.matches('.form-control, .input-group') ? 'box' : e.tagName.toLowerCase() + '.' + [...e.classList].slice(0, 2).join('.'))
        const primo = u.tagName === 'FIELDSET' ? 'legenda' : 'box'
        const errore = !!u.querySelector('.help-block') && vis(u.querySelector('.help-block'))
        return { id: u.id || u.querySelector('[id]')?.id, top, bot, l: r.left, rr: r.right, coda: [...new Set(ultimo)].join('+'), testa: primo, errore, padBottom: parseFloat(getComputedStyle(u).paddingBottom), mb: parseFloat(getComputedStyle(u).marginBottom) }
      })
      info.forEach(a => {
        const sotto = info.filter(c => c !== a && c.top >= a.bot - 1 && c.l < a.rr - 1 && c.rr > a.l + 1).sort((x, y) => x.top - y.top)[0]
        if (sotto) res.push({ sez: tit, da: a.id, a: sotto.id, coda: a.coda, testa: sotto.testa, stacco: Math.round((sotto.top - a.bot) * 100) / 100 })
      })
    })
    // stacco interno box→nota
    const interni = [...document.querySelectorAll('.form-group-boxed > .note, .form-group-boxed > .help-block')].filter(vis).slice(0, 40).map(n => { const p = n.previousElementSibling; return p && vis(p) ? Math.round((n.getBoundingClientRect().top - p.getBoundingClientRect().bottom) * 100) / 100 : null }).filter(x => x !== null)
    // prima schermata: bottone d'invio, campi sopra la piega
    const altezza = document.querySelector('form') ? document.querySelector('form').getBoundingClientRect().height : null
    return { coppie: res, interni: [...new Set(interni)], altezzaForm: altezza }
  })
  await pg.close()
}
await b.close()
writeFileSync(new URL('./misure-stacchi.json', import.meta.url), JSON.stringify(out, null, 1))
for (const [w, o] of Object.entries(out)) {
  const g = {}; o.coppie.forEach(c => { const k = c.coda + ' → ' + c.testa; (g[k] ||= {}); g[k][c.stacco] = (g[k][c.stacco] || 0) + 1 })
  console.log('\n== ' + w + '  form alto ' + Math.round(o.altezzaForm) + '  box→nota/errore interni ' + o.interni.join(','))
  for (const [k, v] of Object.entries(g)) console.log('  ' + k.padEnd(40) + Object.entries(v).map(([s, n]) => s + '×' + n).join('  '))
}
