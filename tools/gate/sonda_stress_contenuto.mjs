// COME REFLUISCE IL KIT QUANDO IL CONTENUTO CRESCE — il gemello DOM dello stress
// test fatto in Figma sulla page «🔬 STRESS CONTENUTI» di `provamatteoVOL`.
//
// LA DOMANDA NON E' «si spacca?» MA «reflue come il kit?». Un componente Figma
// puo' reggere benissimo un testo lungo e reggerlo in un modo che il kit non ha:
// il campo che va a capo dove l'<input> tronca, l'item inline che impila dentro
// se' stesso dove l'inline-block si allarga. Nessun cancello di altezza lo vede,
// perche' a riposo i due lati combaciano: la divergenza esiste solo al variare
// del contenuto, quindi va PROVOCATA sui due lati con LA STESSA stringa.
//
// Misura, per ogni caso: la scatola dell'unita' (il `.form-group`, la
// `.form-relative`) e quella del nodo che porta il testo, PRIMA e DOPO
// l'iniezione. Il numero che conta e' il DELTA, non l'altezza: e' l'unico
// confrontabile con Figma, dove le scatole di partenza sono altre.
//
// USO:  node tools/gate/sonda_stress_contenuto.mjs [--tsv]
//
// Scrive gli `__stress_*.html` nel kit per l'SSI e li RIMUOVE in un `finally`.
import { spawn, execFileSync } from 'node:child_process'
import { unlinkSync, existsSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { trovaChromium } from './chromium.mjs'

const ROOT = '/home/user/posteit-code-connect'
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8741
const TSV = process.argv.includes('--tsv')
const BANDE = [['lg', 1334], ['xs', 414]]

// LE STESSE STRINGHE SCRITTE IN FIGMA — se divergono, il confronto non vale
const L = {
  label:  'Comune o Stato estero di nascita del minore intestatario',
  value:  "Sant'Angelo dei Lombardi in Provincia di Avellino",
  supporting: "Indica il comune di nascita così come riportato sul documento di identità in corso di validità del minore.",
  toggle: "Dichiaro che il minore non è una Persona Esposta Politicamente e che non intrattiene rapporti con soggetti che rivestono cariche pubbliche di rilievo",
  sfval:  'Via Gabriele D’Annunzio 10, 73100 Lecce (LE) — presso il Condominio Le Torri, scala B, interno 14',
  valueBrutale: "Sant'Angelo dei Lombardi in Provincia di Avellino, frazione Santa Maria del Piano, località Ponte Rotto, presso il civico 128 interno 4 scala B piano terzo",
  nomefile: 'Documento_di_identita_del_minore_fronte_e_retro_scansione_alta_risoluzione_2026_rev3.pdf',
  requisito: 'Almeno una lettera maiuscola, una lettera minuscola, un numero e un carattere speciale fra quelli ammessi dalla politica di sicurezza, per una lunghezza minima di dodici caratteri',
  titoloModale: 'Stai uscendo dalla pagina di richiesta del Libretto di risparmio nominativo ordinario per minori',
  messaggio: 'Ti abbiamo inviato un codice di verifica al numero di telefono che hai indicato: inseriscilo qui sotto entro dieci minuti, altrimenti dovrai richiederne uno nuovo.'
}

const CASI = [
  { pagina: 'pages/posteit-area/form-generic/vol-01.shtml', casi: ['label', 'value', 'valoreBrutale', 'nota'] },
  { pagina: 'pages/posteit-area/form-generic/form-privacy.shtml', casi: ['inline'] },
  { pagina: 'pages/posteit-area/form-generic/form-02.shtml', casi: ['statico'] },
  { pagina: 'pages/ui-elements-form.shtml', casi: ['requisito', 'nomefile', 'modale', 'messaggio'] }
]

const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 900))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
const creati = []
const righe = []
try {
  for (const { pagina, casi } of CASI) {
    const slug = `__stress_${pagina.replace(/[^a-z0-9]/gi, '_')}.html`
    execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), pagina, slug], { cwd: ROOT })
    const f = join(KIT, slug)
    creati.push(f)
    // GUARDIA: ssi_inline ha gia' scritto file da 36 byte con dentro «MISSING»
    if (!existsSync(f) || statSync(f).size < 2000) throw new Error('SSI non ha prodotto la pagina: ' + pagina)

    for (const [banda, W] of BANDE) {
      const pg = await b.newPage({ viewport: { width: W, height: 1200 } })
      await pg.addInitScript({ path: join(ROOT, 'tools', 'gate', 'eager.mjs') }).catch(() => {})
      await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 60000 })
      const dati = await pg.evaluate(({ casi, L }) => {
        const out = []
        const R = n => Math.round(n * 100) / 100
        const box = e => { const r = e.getBoundingClientRect(); return { w: R(r.width), h: R(r.height) } }
        const vis = e => e && getComputedStyle(e).display !== 'none' && e.getBoundingClientRect().width > 0
        // LA FOGLIA CHE PORTA IL TESTO, E CHE RENDE.
        // Due errori pagati scrivendo questa sonda, tutti e due gia' in CLAUDE.md:
        // 1) scrivere `textContent` su un elemento che contiene MARKUP ne cancella i figli —
        //    quattro casi su quattro hanno misurato altezze a ZERO, e lo zero sembra un difetto
        //    del kit invece che della sonda;
        // 2) prendere la PRIMA foglia con del testo pesca un `sr-only` da 1x1 o il `<title>`
        //    dentro un SVG: `textContent` non e' il testo reso. Un selettore che trova un nodo
        //    PLAUSIBILE e' peggio di uno che non trova niente.
        // Il predicato che regge: foglia (nessun figlio elemento), con testo, FUORI da un svg,
        // non sr-only, e con una scatola resa; fra i candidati vince quello di area maggiore.
        function foglia(e) {
          if (!e) return null
          const ok = x => {
            if (x.children.length) return false
            if (!x.textContent.trim()) return false
            if (x.closest('svg')) return false
            if (x.classList && x.classList.contains('sr-only')) return false
            const r = x.getBoundingClientRect()
            return r.width > 1 && r.height > 1
          }
          const cand = [...e.querySelectorAll('*')].filter(ok)
          if (cand.length) {
            cand.sort((a, b) => {
              const ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect()
              return rb.width * rb.height - ra.width * ra.height
            })
            return cand[0]
          }
          return e
        }
        // SI AGGIUNGE, NON SI SOSTITUISCE. Sostituire il contenuto puo' ACCORCIARLO — la
        // prima stesura misurava altezze in calo su quattro casi su quattro, e un delta
        // negativo in uno stress test si legge come un difetto del kit invece che come una
        // stringa piu' corta di quella che c'era. Un nodo di testo appeso in coda non tocca
        // gli elementi figli e non puo' che far crescere: e' l'unica forma in cui il DELTA
        // significa quello che dice.
        function scriviTesto(e, testo) {
          if (!e) return null
          // GUARDIA. Una stringa assente arrivava qui come `undefined` e veniva APPESA come
          // i dieci caratteri « undefined»: la sonda misurava, rispondeva un numero plausibile
          // e il delta diceva «non cresce» di un kit a cui non avevo scritto niente. Costo
          // reale: quattro casi su cinque e una misura gia' messa a verbale.
          if (typeof testo !== 'string' || !testo.length) throw new Error('stringa assente nella tabella L')
          e.appendChild(document.createTextNode(' ' + testo))
          return e
        }
        // CHE COSA HO MISURATO: si stampa accanto al numero, altrimenti un numero plausibile
        // non si distingue da un numero giusto.
        function chiSei(e) {
          if (!e) return '—'
          const r = e.getBoundingClientRect()
          return e.tagName.toLowerCase() + (e.className && typeof e.className === 'string' ? '.' + e.className.trim().split(/\s+/).slice(0, 2).join('.') : '')
            + ' ' + R(r.width) + 'x' + R(r.height)
        }
        function misura(nome, unita, bersaglio, applica, extra) {
          if (!unita || !bersaglio) { out.push({ caso: nome, esito: 'NON TROVATO' }); return }
          const p0 = box(unita), t0 = box(bersaglio)
          const car0 = bersaglio.textContent.length
          const cs = getComputedStyle(bersaglio)
          applica()
          // forza il reflow
          void document.body.offsetHeight
          const p1 = box(unita), t1 = box(bersaglio)
          out.push({
            caso: nome, esito: 'ok',
            unita: unita.className.split(/\s+/).slice(0, 3).join('.'),
            uPrima: p0.h, uDopo: p1.h, uD: R(p1.h - p0.h),
            tPrima: t0.w + 'x' + t0.h, tDopo: t1.w + 'x' + t1.h, tDh: R(t1.h - t0.h), tDw: R(t1.w - t0.w),
            car: car0 + '→' + bersaglio.textContent.length,
            whiteSpace: cs.whiteSpace, overflow: cs.overflow, textOverflow: cs.textOverflow,
            display: cs.display, maxWidth: cs.maxWidth,
            extra: extra ? extra() : ''
          })
        }

        if (casi.includes('label')) {
          // il primo campo con label flottante, SENZA nota, per isolare l'effetto
          const g = [...document.querySelectorAll('.form-group.form-group-abs')]
            .find(x => vis(x) && x.querySelector('label.control-label') && x.querySelector('input.form-control') && !x.querySelector('.note'))
          const lab = g && g.querySelector('label.control-label')
          misura('label lungo', g, lab, () => { lab.textContent = L.label })
        }
        if (casi.includes('value')) {
          const g = [...document.querySelectorAll('.form-group.form-group-abs')]
            .find(x => vis(x) && x.querySelector('input.form-control') && !x.querySelector('.note'))
          const inp = g && g.querySelector('input.form-control')
          misura('valore lungo', g, inp, () => { inp.value = L.value })
        }
        if (casi.includes('valoreBrutale')) {
          const g = [...document.querySelectorAll('.form-group.form-group-abs')]
            .find(x => vis(x) && x.querySelector('input.form-control') && !x.querySelector('.note'))
          const inp = g && g.querySelector('input.form-control')
          misura('valore BRUTALE', g, inp, () => {
            if (typeof L.valueBrutale !== 'string') throw new Error('L.valueBrutale assente')
            inp.value = L.valueBrutale }, () => {
            return 'scrollWidth=' + inp.scrollWidth + ' clientWidth=' + inp.clientWidth +
              ' → ' + (inp.scrollWidth > inp.clientWidth + 1 ? 'SCORRE su UNA RIGA (non va a capo)' : 'ci sta')
          })
        }
        if (casi.includes('nota')) {
          const g = [...document.querySelectorAll('.form-group')].find(x => vis(x) && x.querySelector('.note'))
          const n = g && g.querySelector('.note')
          misura('nota lunga', g, n, () => { n.textContent = L.supporting })
        }
        if (casi.includes('inline')) {
          const u = [...document.querySelectorAll('.form-relative.form-inline')].find(vis)
          const grp = u && u.querySelector('.form-group')
          const chk = grp && grp.querySelectorAll('.form-check')
          const lab = chk && chk[0] && chk[0].querySelector('label')
          misura('toggle inline, label lungo', grp, lab, () => { lab.textContent = L.toggle }, () => {
            // dove finiscono i DUE item: stessa riga o impilati?
            const a = chk[0].getBoundingClientRect(), b2 = chk[1].getBoundingClientRect()
            return 'item1=' + R(a.width) + 'x' + R(a.height) + ' item2=' + R(b2.width) + 'x' + R(b2.height) +
              ' ' + (Math.abs(a.top - b2.top) < 2 ? 'STESSA RIGA' : 'IMPILATI (dy ' + R(b2.top - a.top) + ')')
          })
        }
        if (casi.includes('requisito')) {
          // password-requirement: nel kit e' `.box-rack.box-small` (NON una classe col nome del componente Figma)
          const u = [...document.querySelectorAll('.box-rack.box-small')].find(vis)
          const t = u && foglia(u)
          misura('requisito password (.box-rack.box-small)', u, t, () => { scriviTesto(t, L.requisito) }, () => {
            const r = u.getBoundingClientRect(), pr = u.parentElement.getBoundingClientRect()
            return 'foglia=' + chiSei(t) + '  contenitore=' + R(pr.width) + '  item=' + R(r.width) + 'x' + R(r.height) +
              ' → ' + (r.width > pr.width + 1 ? 'SBORDA di ' + R(r.width - pr.width) : 'sta dentro')
          })
        }
        if (casi.includes('nomefile')) {
          const li = [...document.querySelectorAll('.list-file li')].find(vis)
          const a = li && li.querySelector('a')
          const t = foglia(a || li)
          misura('nome file lungo (.list-file li a)', li, t, () => { scriviTesto(t, L.nomefile) }, () => {
            const r = t.getBoundingClientRect(), pr = li.getBoundingClientRect()
            return 'li=' + R(pr.width) + 'x' + R(pr.height) + ' a=' + R(r.width) + 'x' + R(r.height) +
              ' overflow=' + getComputedStyle(li).overflow + ' ws=' + getComputedStyle(t).whiteSpace
          })
        }
        if (casi.includes('modale')) {
          const m = document.querySelector('.modal')
          if (m) { m.style.display = 'block'; m.classList.add('in') }
          const d = m && m.querySelector('.modal-dialog')
          const t = m && m.querySelector('.modal-title')
          const h = m && m.querySelector('.modal-header')
          const tf = foglia(t)
          misura('titolo modale lungo (.modal-title)', h, tf, () => { scriviTesto(tf, L.titoloModale) }, () => {
            const r = tf.getBoundingClientRect()
            return 'foglia=' + chiSei(tf) + '  dialog=' + (d ? R(d.getBoundingClientRect().width) + 'x' + R(d.getBoundingClientRect().height) : '-') +
              '  righe≈' + Math.round(r.height / parseFloat(getComputedStyle(tf).lineHeight))
          })
        }
        if (casi.includes('messaggio')) {
          const u = [...document.querySelectorAll('.box-messages')].find(vis)
          const t = u && foglia(u)
          misura('messaggio lungo (.box-messages)', u, t, () => { scriviTesto(t, L.messaggio) }, () => 'foglia=' + chiSei(t))
        }
        if (casi.includes('statico')) {
          const st = [...document.querySelectorAll('.form-control-static')].find(vis)
          const g = st && st.closest('.form-group')
          misura('valore statico lungo', g || st, st, () => { st.textContent = L.sfval })
        }
        return out
      }, { casi, L })
      for (const d of dati) righe.push({ pagina: pagina.split('/').pop(), banda, ...d })
      await pg.close()
    }
  }
} finally {
  await b.close(); srv.kill()
  for (const f of creati) { try { if (existsSync(f)) unlinkSync(f) } catch {} }
}

if (TSV) {
  console.log(['pagina','banda','caso','unitaDelta','testoPrima','testoDopo','dh','dw','whiteSpace','textOverflow','display','extra'].join('\t'))
  for (const r of righe) console.log([r.pagina,r.banda,r.caso,r.uD,r.tPrima,r.tDopo,r.tDh,r.tDw,r.whiteSpace,r.textOverflow,r.display,r.extra].join('\t'))
} else {
  for (const r of righe) {
    if (r.esito !== 'ok') { console.log(`${r.banda}  ${r.caso}  → ${r.esito}`); continue }
    console.log(`${r.banda}  ${r.caso}`)
    console.log(`     unita' ${r.unita}: ${r.uPrima} → ${r.uDopo}   Δ ${r.uD >= 0 ? '+' : ''}${r.uD}`)
    console.log(`     testo: ${r.tPrima} → ${r.tDopo}   Δh ${r.tDh >= 0 ? '+' : ''}${r.tDh}  Δw ${r.tDw >= 0 ? '+' : ''}${r.tDw}`)
    console.log(`     caratteri ${r.car}  ·  white-space=${r.whiteSpace} text-overflow=${r.textOverflow} display=${r.display} max-width=${r.maxWidth}`)
    if (r.extra) console.log(`     ${r.extra}`)
  }
}
