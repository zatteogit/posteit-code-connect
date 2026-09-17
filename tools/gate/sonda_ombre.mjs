// CENSIMENTO DELLE OMBRE — quali box-shadow il kit RENDE davvero.
//
// PERCHE' ESISTE (17/09, RESIDUI §92). `Elevation` su Foundations documenta UN
// livello esterno (`flat` + `raised`) e un grep sul CSS ne trova cinque. Ma un
// grep dice cosa e' POSSIBILE, non cosa il kit RENDE, e su questa famiglia la
// differenza e' stata pagata subito: `0px 1px 4px 0px rgba(0,0,0,.05)` compare
// OTTO volte su `.panel-cards` ed e' DENTRO UN COMMENTO (`core.css:9000-9006`),
// con la dichiarazione viva due righe sotto. Sesta occorrenza della classe «CSS
// morto letto come vivo», e stava per diventare una voce di backlog.
//
// E c'e' una seconda ragione, piu' forte: le ombre piu' interessanti sono su
// elementi che di default NON RENDONO. Il popover e il modale sono chiusi
// (`display:none`), il dropdown e' collassato, `.back-to-top` e' `display:none`
// finche' non si scrolla. Una sonda che legge solo lo stato di riposo risponde
// «una sola ombra» ed e' la stessa forma dello zero che non fallisce: il grep
// vede troppo, il DOM a riposo vede troppo poco.
//
// CHE COSA CONTA
//   - ogni elemento con `box-shadow` diverso da `none` e con una scatola;
//   - `inset` e' etichettato e tenuto separato: e' un'altra famiglia (i campi
//     di Bootstrap), non un livello di elevazione;
//   - il valore e' normalizzato (spazi, `rgb`/`rgba`, ordine dei termini cosi'
//     come `getComputedStyle` lo restituisce, che e' stabile).
//
// I QUATTRO PASSAGGI, perche' uno solo non basta
//   1. riposo — quello che la pagina rende appena caricata;
//   2. scroll a fondo pagina — accende `.back-to-top` (`display:none` -> block);
//   3. overlay aperti — `popover('show')`, `modal('show')`, `.open` sui
//      dropdown, per gli elementi che esistono solo da interazione;
//   4. la pillola del popover REINSERITA, perche' `ssi_inline.py` la taglia di
//      proposito (decisione dell'utente, 05/09) e un taglio fatto per il
//      cancello delle altezze non e' valido per una misura di componente.
//
// USO
//   node tools/gate/sonda_ombre.mjs [--larghezze=414,768,1024,1334]
//        [--pagine=home,scheda-default] [--json=FILE]
import { readFileSync, writeFileSync, unlinkSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { preparaPagina, attendiImmagini } from './eager.mjs'
import { trovaChromium } from './chromium.mjs'

const ROOT = new URL('../..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const arg = (k, d) => (process.argv.find(a => a.startsWith(`--${k}=`)) || `=${d}`).split('=').slice(1).join('=')
const PORTA = Number(arg('porta', 8299))
const LARG = arg('larghezze', '414,768,1024,1334').split(',').map(Number)
const JSONOUT = arg('json', join(ROOT, 'scratchpad', 'ombre', 'censimento-kit.json'))
const SOLO = arg('pagine', '').split(',').filter(Boolean)

const pagine = readFileSync(join(ROOT, 'scratchpad', 'pagine.tsv'), 'utf8').trim().split('\n')
  .map(r => r.split('\t')).filter(([n]) => !SOLO.length || SOLO.includes(n))

const RACCOGLI = (fase) => {
  const cls = e => { const c = e.className; return String(c && c.baseVal !== undefined ? c.baseVal : c || '').trim() }
  const sel = e => e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + (cls(e) ? '.' + cls(e).split(/\s+/).slice(0, 3).join('.') : '')
  const out = {}
  for (const e of document.querySelectorAll('*')) {
    const s = getComputedStyle(e)
    if (s.display === 'none' || s.visibility === 'hidden') continue
    const b = e.getBoundingClientRect()
    if (!b.width && !b.height) continue
    const v = (s.boxShadow || '').trim()
    if (!v || v === 'none') continue
    // piu' ombre su un elemento: si contano separatamente, spezzando sulle virgole
    // che NON stanno dentro una parentesi di rgb()/rgba()
    const parti = []
    let liv = 0, cur = ''
    for (const ch of v) {
      if (ch === '(') liv++
      if (ch === ')') liv--
      if (ch === ',' && liv === 0) { parti.push(cur.trim()); cur = '' } else cur += ch
    }
    if (cur.trim()) parti.push(cur.trim())
    for (const p of parti) {
      const key = p.replace(/\s+/g, ' ')
      const d = (out[key] = out[key] || { val: key, inset: /inset/.test(key), n: 0, esempi: [], fasi: {} })
      d.n++
      d.fasi[fase] = (d.fasi[fase] || 0) + 1
      const s2 = sel(e)
      if (d.esempi.length < 8 && !d.esempi.includes(s2)) d.esempi.push(s2)
    }
  }
  return out
}

const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })

const tot = {}
const fondi = (src, pagina, larghezza, fase) => {
  for (const [k, v] of Object.entries(src)) {
    const d = (tot[k] = tot[k] || { val: v.val, inset: v.inset, n: 0, pagine: {}, esempi: [], fasi: {}, larghezze: {} })
    d.n += v.n
    d.pagine[pagina] = (d.pagine[pagina] || 0) + v.n
    d.larghezze[larghezza] = (d.larghezze[larghezza] || 0) + v.n
    for (const [fk, fv] of Object.entries(v.fasi)) d.fasi[fk] = (d.fasi[fk] || 0) + fv
    for (const e of v.esempi) if (d.esempi.length < 10 && !d.esempi.includes(e)) d.esempi.push(e)
  }
}
const saltate = []
const artefatti = []
// ⚠ Il correttivo che vale per tutti: si stampa l'elenco di CIO' CHE SI E' VISITATO
// accanto al risultato. Un overlay che non si e' aperto e una pagina saltata danno
// lo stesso zero, e solo questa lista li distingue.
const copertura = []
try {
  for (const [nome, path] of pagine) {
    const slug = `__ombre_${nome.replace(/[^a-z0-9]/gi, '_')}.html`
    try { execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), path, slug], { cwd: ROOT }); artefatti.push(slug) }
    catch (e) { saltate.push(`${nome}: ssi ${e.message}`); continue }
    for (const L of LARG) {
      const pg = await b.newPage({ viewport: { width: L, height: 1000 }, deviceScaleFactor: 1 })
      try {
        await preparaPagina(pg)
        await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 45000 })
        await attendiImmagini(pg)
        await pg.addStyleTag({ content: '*,*::before,*::after{animation:none!important;transition:none!important}' })
        await pg.waitForTimeout(150)
        fondi(await pg.evaluate(RACCOGLI, 'riposo'), nome, L, 'riposo')

        // 2 · lo scroll accende `.back-to-top`
        await pg.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
        await pg.waitForTimeout(250)
        fondi(await pg.evaluate(RACCOGLI, 'scrolled'), nome, L, 'scrolled')

        // 3 · gli overlay che esistono solo da interazione
        const aperti = await pg.evaluate(() => {
          const r = { popover: 0, modal: 0, dropdown: 0 }
          const $ = window.jQuery
          try { if ($) { const t = $('[data-toggle="popover"]'); t.popover(); t.popover('show'); r.popover = t.length } } catch (e) {}
          try { if ($) { const m = $('.modal').first(); if (m.length) { m.modal('show'); r.modal = 1 } } } catch (e) {}
          try { for (const d of document.querySelectorAll('.dropdown, .btn-group')) { d.classList.add('open'); r.dropdown++ } } catch (e) {}
          return r
        })
        await pg.waitForTimeout(350)
        fondi(await pg.evaluate(RACCOGLI, 'overlay'), nome, L, 'overlay')

        // 4 · le due pillole TAGLIATE, reinserite — popover E modale.
        // ⚠ `ssi_inline.py` taglia entrambe di proposito (decisione dell'utente, 05/09:
        // nella vetrina si mostrano i BOTTONI, non l'overlay aperto), e un taglio fatto
        // per il cancello delle altezze non e' valido per una misura di componente.
        // Senza il reinserimento del MODALE la sonda risponde «il kit non rende ombre di
        // dialogo» su tutte e 50 le pagine: e' uno zero che non fallisce.
        const rein = { popover: 0, modal: 0 }
        if (!aperti.popover) {
          rein.popover = await pg.evaluate(async (url) => {
            try {
              const r = await fetch(url); if (!r.ok) return 0
              const host = document.createElement('div')
              host.className = 'main-pills'
              host.setAttribute('data-sonda', 'ombre-reinserito')
              host.innerHTML = await r.text()
              ;(document.querySelector('main') || document.body).appendChild(host)
              const t = window.jQuery('[data-toggle="popover"]', host)
              t.popover(); t.popover('show')
              return t.length
            } catch (e) { return 0 }
          }, `http://127.0.0.1:${PORTA}/includes-da/object/pills-light-popover.html`)
        }
        if (!aperti.modal) {
          rein.modal = await pg.evaluate(async (url) => {
            try {
              const r = await fetch(url); if (!r.ok) return 0
              const host = document.createElement('div')
              host.className = 'main-pills'
              host.setAttribute('data-sonda', 'ombre-reinserito-modal')
              host.innerHTML = await r.text()
              ;(document.querySelector('main') || document.body).appendChild(host)
              const m = window.jQuery('.modal', host)
              if (!m.length) return 0
              m.first().modal('show')
              return m.length
            } catch (e) { return 0 }
          }, `http://127.0.0.1:${PORTA}/includes-da/object/pills-light-genericform-modal.html`)
        }
        if (rein.popover || rein.modal) { await pg.waitForTimeout(400); fondi(await pg.evaluate(RACCOGLI, 'reinserito'), nome, L, 'reinserito') }
        copertura.push(`${nome}@${L} aperti:${JSON.stringify(aperti)} reinseriti:${JSON.stringify(rein)}`)
      } catch (e) { saltate.push(`${nome}@${L}: ${e.message}`) }
      await pg.close()
    }
    process.stderr.write(`· ${nome}\n`)
  }
} finally {
  await b.close(); srv.kill()
  // Gli artefatti `__*.html` restano nel kit e gonfiano ogni conteggio sul markup: si tolgono sempre.
  for (const a of artefatti) { try { unlinkSync(join(KIT, a)) } catch (e) {} }
}

// ⚠ I QUATTRO PASSAGGI RICONTANO GLI STESSI NODI, e `n` e' la loro SOMMA: un
// pannello che rende l'ombra a riposo la rende anche dopo lo scroll e con gli
// overlay aperti, quindi compare tre volte. Il numero che descrive la
// popolazione e' il MASSIMO per fase, non il totale — e la fase in cui il
// massimo cade dice se quell'ombra esiste a riposo o solo da interazione.
// Senza questa distinzione `n=102` si legge come 102 elementi e sono 34.
const righe = Object.values(tot).sort((a, b2) => (a.inset - b2.inset) || b2.n - a.n)
  .map(r => ({ ...r, nPagine: Object.keys(r.pagine).length, pagineElenco: Object.keys(r.pagine).slice(0, 8),
    elementi: Math.max(...Object.values(r.fasi)), soloDaInterazione: !r.fasi.riposo }))
writeFileSync(JSONOUT, JSON.stringify({ larghezze: LARG, pagine: pagine.length, saltate, copertura, valori: righe }, null, 1))
console.log(righe.map(r => `${r.inset ? 'inset ' : 'OUTER '} elementi=${String(r.elementi).padStart(5)} pag=${String(r.nPagine).padStart(2)} ${r.soloDaInterazione ? 'SOLO-DA-INTERAZIONE' : 'a riposo          '} bande=${Object.keys(r.larghezze).join('/')}  ${r.val}\n        ${r.esempi.slice(0, 4).join('  ')}`).join('\n'))
console.log('\nCOPERTURA: ' + copertura.length + ' passaggi; overlay aperti su ' + copertura.filter(c => /aperti:\{"popover":[1-9]|"modal":1|"dropdown":[1-9]/.test(c)).length + ', reinseriti su ' + copertura.filter(c => /reinseriti:\{"popover":[1-9]|"modal":[1-9]/.test(c)).length)
if (saltate.length) console.log('\n⚠ SALTATE: ' + saltate.length + '\n' + saltate.slice(0, 8).join('\n'))
