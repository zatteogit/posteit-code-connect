// SONDA: gli hover del modulo boxed sono accessibili? (richiesta dell'utente del 02/10: «controlla che gli hover siano
// accessibili»). Pagina dell'artefatto (modulo/prova.html su :8091), 1024 × 900, puntatore fine, chiaro e scuro.
// Per ogni elemento interattivo: riposo → hover col mouse vero → riposo → focus da tastiera, e si misura:
//   a  testo in hover ≥ 4,5:1 sul fondo in hover (fondo composto: dischi e strati semitrasparenti compresi);
//      icone in hover ≥ 3:1
//   b  indicatore: contrasto fra il confine (bordo o fondo) in hover e a riposo, e fra il confine in hover e il fondo
//      intorno; serve ≥ 3:1 solo dove l'hover è l'UNICO segno che l'elemento si tocca (a riposo niente confine ≥ 3:1,
//      niente testo di comando, niente icona ≥ 3:1)
//   c  l'hover non cambia solo il colore del testo o dell'icona (serve fondo, bordo, disco o sottolineatura)
//   d  nessun contenuto che compare solo in hover (conta degli elementi visibili prima e dopo)
//   e  area attiva ≥ 24 × 24 (elementFromPoint su una griglia di 2 px) e coerente con l'area che l'hover dipinge
//   f  il segnale c'è anche al focus da tastiera; e (statico, sul CSSOM) ogni regola :hover dei fogli del modulo sta
//      dentro @media (hover: hover)
// Più: i disabilitati non reagiscono (lo prova sonda-hover-disabilitati.mjs; qui un controllo a campione).
//   NODE_PATH=$(npm root -g) node scratchpad/campi-boxati/sonda-hover-accessibili.mjs
// Scrive scratchpad/campi-boxati/misure-hover-accessibili.json
import { createRequire } from 'module'
import { join, dirname } from 'path'
import { writeFileSync } from 'fs'
import { trovaChromium } from '../../tools/gate/chromium.mjs'
const require = createRequire(join(process.env.NODE_PATH || '', 'x')); const { chromium } = require('playwright')
const QUI = dirname(new URL(import.meta.url).pathname)
const URL_ = 'http://localhost:8091/prova.html'

// [nome, selettore del bersaglio dell'hover, { ctrl: selettore che prende il focus, prep, famiglia }]
const conValore = async (p, id, v) => { await p.fill(id, v); await p.dispatchEvent(id, 'input'); await p.locator(id).press('Escape') }
const PEZZI = [
  ['campo di testo', '#cognome', { famiglia: 'box' }],
  ['campo con suggerimenti (box con addon)', '.form-group:has(#comune) > .input-group', { ctrl: '#comune', famiglia: 'box' }],
  ['tendina di sistema', '#provincia', { famiglia: 'box' }],
  ['tendina custom', '#pagamento', { famiglia: 'box' }],
  ['data con calendario', '.form-group:has(#appuntamento) > .input-group', { ctrl: '#appuntamento', famiglia: 'box' }],
  ['ora', '.form-group:has(#ora-appuntamento) > .input-group', { ctrl: '#ora-appuntamento', famiglia: 'box' }],
  ['area di testo', '#note-ritiro', { famiglia: 'box' }],
  ['caricamento file', '.form-group:has(#documento) .input-upload > .input-group', { ctrl: '#documento', famiglia: 'box' }],
  ['OTP', '#otp-2', { famiglia: 'box' }],
  ['stepper (box)', '.form-group:has(#quantita-buste) > .input-group', { ctrl: '#quantita-buste', famiglia: 'box' }],
  ['× che svuota', '.form-group:has(#comune) [data-cancella]', { prep: p => conValore(p, '#comune', 'Rieti'), famiglia: 'icona' }],
  ['occhio della password', '[data-mostra-password="password"]', { famiglia: 'icona' }],
  ['«i» d’aiuto', '#prova-i-a ~ .input-group-addon .aiuto-icona', { famiglia: 'icona' }],
  ['× che svuota (prova icona)', '.prova-icona-errore [data-svuota-campo]', { famiglia: 'icona' }],
  ['× del messaggio grande', '.box-messages-large .box-messages-dismiss', { famiglia: 'icona' }],
  ['× del messaggio medio', '.box-messages-medium .box-messages-dismiss', { famiglia: 'icona' }],
  ['+ dello stepper', '.form-group:has(#quantita-buste) [data-stepper-piu]', { famiglia: 'icona', ctrl: null, fNota: 'n/a (− e + fuori dalla sequenza del Tab, come APG: le frecce del campo fanno lo stesso; il focus ring è sul box)' }],
  ['cestino dell’allegato', '.allegato-togli', { famiglia: 'icona', prep: p => p.setInputFiles('#allegati', { name: 'ricevuta.pdf', mimeType: 'application/pdf', buffer: Buffer.from('x') }) }],
  ['ricerca D: lente come comando', '.ricerca-avvia-sola-lente', { famiglia: 'icona' }],
  ['«Applica»', '[data-codice-sconto]', { famiglia: 'testo' }],
  ['«Elenco»', '.btn-addon-elenco', { famiglia: 'testo' }],
  ['«Cerca» (A, nel box)', '[data-ricerca-pagina="ricerche-poste"] .ricerca-avvia:not(.ricerca-avvia-lente)', { famiglia: 'testo' }],
  ['ricerca B: lente + «Cerca»', '.ricerca-avvia-lente', { famiglia: 'testo' }],
  ['link d’aiuto', '.form-group-boxed > .aiuto-campo', { famiglia: 'link' }],
  ['«Azzera filtri»', '.filtri-a-pannello .filtri-azzera', { famiglia: 'link' }],
  ['«Inseriscilo a mano»', '.indirizzo-a-mano', { famiglia: 'link' }],
  ['bottone primario', '.form-ui-boxed button[type=submit].btn-primary', { famiglia: 'bottone' }],
  ['ricerca C: bottone «Cerca»', '.ricerca-bottone', { famiglia: 'bottone' }],
  ['bottone secondario «Scegli i file»', '[data-scegli-file]', { famiglia: 'bottone' }],
  ['«Filtri (n)»', '[data-filtri-apri]', { famiglia: 'bottone' }],
  ['chip non scelta', 'label[for=filtro-carta] .lever', { ctrl: '#filtro-carta', famiglia: 'chip' }],
  ['chip scelta (multipla)', 'label[for=filtro-bonifici] .lever', { ctrl: '#filtro-bonifici', famiglia: 'chip' }],
  ['chip scelta (singola)', 'label[for=filtri-periodo-90] .lever', { ctrl: '#filtri-periodo-90', famiglia: 'chip' }],
  ['segmento non scelto', 'label[for=cliente-azienda] .lever', { ctrl: '#cliente-azienda', famiglia: 'chip' }],
  ['segmento scelto', 'label[for=cliente-privato] .lever', { ctrl: '#cliente-privato', famiglia: 'chip' }],
  ['chip applicata con la ×', '.filtri-a-pannello .filtro-applicato', { famiglia: 'chip' }],
  ['chip della scelta multipla con la ×', '.form-group:has(#sel-m2) .scelta-togli', { famiglia: 'chip' }],
  ['scelta in box non scelta', '.box-rack:has(.form-boxed input[type=radio]:not(:checked))', { ctrl: '.box-rack:has(.form-boxed input[type=radio]:not(:checked)) input', famiglia: 'box' }],
  ['checkbox', '.form-ui-boxed .form-check:not(.form-boxed) input[type=checkbox] + label', { ctrl: '.form-ui-boxed .form-check:not(.form-boxed) input[type=checkbox]', famiglia: 'scelta' }],
  ['radio', '.form-ui-boxed fieldset:not([data-chiudi-risposta]) .form-check:not(.form-boxed) input[type=radio] + label', { ctrl: '.form-ui-boxed fieldset:not([data-chiudi-risposta]) .form-check:not(.form-boxed) input[type=radio]', famiglia: 'scelta' }],
  ['interruttore spento', 'label[for=notifiche-email]', { ctrl: '#notifiche-email', famiglia: 'scelta' }],
  ['interruttore acceso', 'label[for=notifiche-app]', { ctrl: '#notifiche-app', famiglia: 'scelta' }],
  ['cursore', '#rata-cursore', { famiglia: 'scelta' }],
  ['voce dell’elenco (autocomplete)', '.autocomplete-elenco:not([hidden]) [role=option]:nth-child(2)', { prep: async p => { await p.click('#paese-nascita'); await p.click('.form-group:has(#paese-nascita) .btn-addon-elenco') }, famiglia: 'voce', ctrl: null }],
  ['voce della tendina custom', '.tendina-elenco:not([hidden]) [role=option]:nth-child(2)', { prep: async p => { await p.keyboard.press('Escape'); await p.click('#pagamento') }, famiglia: 'voce', ctrl: null }],
  ['giorno del calendario', '.form-group:has(#appuntamento) .calendario-giorno:not([aria-disabled=true]):not(.is-chiusa)', { prep: async p => { await p.keyboard.press('Escape'); await p.click('#appuntamento') }, famiglia: 'voce', ctrl: null }],
  ['mese successivo del calendario', '.form-group:has(#appuntamento) .calendario-nav[data-mese="1"]', { famiglia: 'icona', ctrl: null }],
  ['ora del pannello orari', '.orario-ora:not(.is-chiusa):not([aria-pressed=true])', { prep: async p => { await p.keyboard.press('Escape'); await p.click('#ora-appuntamento') }, famiglia: 'voce', ctrl: null }],
  ['giorno del periodo fuori dalla fascia', '#movimenti td:not(.is-banda):not([aria-selected=true]) .calendario-giorno:not(.is-chiusa)', { prep: async p => { await p.keyboard.press('Escape'); await p.click('#movimenti .form-group:first-child .input-group'); await p.waitForTimeout(150); await p.click('#movimenti [data-mese="-1"]') }, famiglia: 'voce', ctrl: null }],
  ['giorno del periodo nella fascia', '#movimenti td.is-banda .calendario-giorno:not(.is-chiusa)', { prep: async p => { await p.click('#movimenti [data-mese="1"]') }, famiglia: 'voce', ctrl: null }],
  ['link del riepilogo errori', '#riepilogo-errori li > a', { prep: async p => { await p.keyboard.press('Escape'); await p.click('.form-ui-boxed button[type=submit].btn-primary'); await p.waitForTimeout(300) }, famiglia: 'link' }],
]

const b = await chromium.launch({ executablePath: trovaChromium() })
const risultato = { pagina: URL_, larghezza: 1024, temi: {}, cssFuoriMedia: [] }
try {
  for (const scuro of [false, true]) {
    const tema = scuro ? 'scuro' : 'chiaro'
    const p = await b.newPage({ viewport: { width: 1024, height: 900 } })
    await p.emulateMedia({ reducedMotion: 'reduce' })
    await p.goto(URL_, { waitUntil: 'networkidle' })
    if (scuro) await p.evaluate(() => document.documentElement.classList.add('tema-scuro'))
    await p.addStyleTag({ content: '*{transition:none!important;animation:none!important} .fascia-prova,.back-to-top{display:none!important}' })
    await p.evaluate(() => {
      const rgb = c => { const m = (c || '').match(/[\d.]+/g); if (!m) return null; const v = m.map(Number); return { r: v[0], g: v[1], b: v[2], a: v.length > 3 ? v[3] : 1 } }
      const lum = c => { const t = [c.r, c.g, c.b].map(x => { x /= 255; return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4 }); return 0.2126 * t[0] + 0.7152 * t[1] + 0.0722 * t[2] }
      const sopra = (f, s) => ({ r: f.r * f.a + s.r * (1 - f.a), g: f.g * f.a + s.g * (1 - f.a), b: f.b * f.a + s.b * (1 - f.a), a: 1 })
      const cr = (x, y) => { const a = lum(x), b = lum(y); return +((Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)).toFixed(2) }
      // fondo composto dietro un nodo: si sale finché non si trova un fondo opaco e si compongono gli strati semitrasparenti
      const fondo = (e, daSe = true) => { const strati = []; for (let x = daSe ? e : e.parentElement; x; x = x.parentElement) { const c = rgb(getComputedStyle(x).backgroundColor); if (c && c.a > 0) { strati.push(c); if (c.a >= 1) break } }
        let f = document.documentElement.classList.contains('tema-scuro') ? { r: 37, g: 38, b: 40, a: 1 } : { r: 255, g: 255, b: 255, a: 1 }
        for (let i = strati.length - 1; i >= 0; i--) f = sopra(strati[i], f); return f }
      const visibile = e => { const r = e.getBoundingClientRect(); const s = getComputedStyle(e); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none' && +s.opacity > 0 }
      const PROPS = ['color', 'backgroundColor', 'borderTopColor', 'borderBottomColor', 'borderTopWidth', 'boxShadow', 'textDecorationLine', 'textDecorationThickness', 'outlineStyle', 'outlineWidth', 'fill', 'opacity']
      window.__ha = {
        rgb, cr, fondo, sopra, visibile,
        ambito: e => e.matches('.calendario-giorno, .calendario-nav, .orario-ora, [role=option], .btn-addon, .aiuto-icona, .box-messages-dismiss, .allegato-togli, .scelta-togli, [data-stepper-meno], [data-stepper-piu]') ? e : e.closest('label.switch, .form-check, .box-rack, .toggles, td, li[role=option], [role=option], .form-group, .filtri-applicati, .filtri-riepilogo, .filtri, .ricerca-pagina, .box-messages, .riepilogo-errori, #riepilogo-errori') || e,   // .filtri-applicati prima di .filtri: la foto prende i primi 80 nodi dell'ambito, e con le tessere del pannello B (02/10) la chip applicata ne restava fuori
        foto: e => { const s = __ha.ambito(e); const nodi = [s, ...s.querySelectorAll('*')].slice(0, 80); return nodi.map((n, i) => { const c = getComputedStyle(n); const o = { i, tag: n.tagName.toLowerCase(), cl: (n.getAttribute('class') || '').slice(0, 40) }; for (const k of PROPS) o[k] = c[k]
          for (const ps of ['::before', '::after']) { const q = getComputedStyle(n, ps); if (q.content && q.content !== 'none' && q.content !== 'normal') { o['borderTopColor' + ps] = q.borderTopColor; o['backgroundColor' + ps] = q.backgroundColor; o['boxShadow' + ps] = q.boxShadow } }
          o.vis = __ha.visibile(n); return o }) },
        nVisibili: () => [...document.body.querySelectorAll('*')].filter(__ha.visibile).length,
        // testi e icone in vista nell'ambito: contrasto col fondo composto
        contrasti: e => { const s = __ha.ambito(e), t = [], ic = []
          for (const n of [s, ...s.querySelectorAll('*')]) { if (!__ha.visibile(n) || n.closest('[aria-disabled=true], :disabled, .is-chiusa, .disabled')) continue   // i comandi spenti non contano (WCAG 1.4.3 e 1.4.11 li escludono)
            const testo = [...n.childNodes].some(x => x.nodeType === 3 && x.textContent.trim()) && !n.closest('.sr-only')
            if (testo) t.push(__ha.cr(rgb(getComputedStyle(n).color), __ha.fondo(n)))
            if (n.tagName.toLowerCase() === 'svg' && !n.closest('svg.bandiera')) { const f = rgb(getComputedStyle(n).fill); if (f && f.a > 0) ic.push(__ha.cr(f, __ha.fondo(n, false))) } }
          return { testo: t.length ? Math.min(...t) : null, icona: ic.length ? Math.min(...ic) : null } },
        // area attiva: punti di una griglia di 2 px intorno al bersaglio che colpiscono il controllo (o ciò che contiene)
        area: (e, ctrl) => { const r = e.getBoundingClientRect(), xs = [], ys = []; const ok = h => h && (h === e || e.contains(h) || (ctrl && (h === ctrl || ctrl.contains(h) || h.control === ctrl || (h.closest('label') && h.closest('label').control === ctrl))) || h.contains(e) && h.closest('button, a, label') === h)
          for (let x = r.left - 30; x <= r.right + 30; x += 2) for (let y = r.top - 30; y <= r.bottom + 30; y += 2) { if (x < 0 || y < 0 || x >= innerWidth || y >= innerHeight) continue; const h = document.elementFromPoint(x, y); if (ok(h)) { xs.push(x); ys.push(y) } }
          return xs.length ? { l: Math.min(...xs), t: Math.min(...ys), w: Math.max(...xs) - Math.min(...xs) + 2, h: Math.max(...ys) - Math.min(...ys) + 2 } : null },
      }
    })
    const righe = []
    for (const [nome, sel, opz = {}] of PEZZI) {
      const riga = { nome, famiglia: opz.famiglia, tema }
      try {
        if (opz.prep) { await opz.prep(p); await p.waitForTimeout(250) }
        const el = p.locator(sel).first()
        if (!(await el.count()) || !(await el.isVisible())) { riga.esito = 'NON TROVATO'; righe.push(riga); continue }
        await el.scrollIntoViewIfNeeded(); await p.mouse.move(2, 2); await p.waitForTimeout(120)
        const fondoFuori = await el.evaluate(e => { const f = __ha.fondo(e, false); return `rgb(${Math.round(f.r)}, ${Math.round(f.g)}, ${Math.round(f.b)})` })
        const a = await el.evaluate(e => __ha.foto(e)), na = await p.evaluate(() => __ha.nVisibili())
        const box = await el.boundingBox()
        await p.mouse.move(box.x + box.width / 2, box.y + box.height / 2); await p.waitForTimeout(150)
        const h = await el.evaluate(e => __ha.foto(e)), nh = await p.evaluate(() => __ha.nVisibili())
        const con = await el.evaluate(e => __ha.contrasti(e))
        const diff = []
        for (let i = 0; i < Math.min(a.length, h.length); i++) for (const k of Object.keys(a[i])) if (!['i', 'tag', 'cl'].includes(k) && a[i][k] !== h[i][k]) diff.push({ nodo: h[i].tag + (h[i].cl ? '.' + h[i].cl.split(' ')[0] : ''), prop: k, da: a[i][k], a: h[i][k] })
        // c: che cosa cambia; un cambio di solo colore del testo o dell'icona non basta
        const forma = diff.filter(d => !['color', 'fill', 'opacity'].includes(d.prop) && !(d.prop === 'borderTopColor' || d.prop === 'borderBottomColor') || ((d.prop === 'borderTopColor' || d.prop === 'borderBottomColor') && h.find(x => x.tag + (x.cl ? '.' + x.cl.split(' ')[0] : '') === d.nodo && parseFloat(x.borderTopWidth) > 0)))
        const perScelta = diff.length === 0 && opz.famiglia === 'scelta'   // checkbox, radio, cursore: nessun hover per scelta (README «Hover»)
        riga.cambia = [...new Set(diff.map(d => d.nodo + ' ' + d.prop + ': ' + d.da + ' → ' + d.a))].slice(0, 6)
        riga.segnale = [...new Set(forma.map(d => ({ 'borderTopColor::before': 'bordo', 'backgroundColor::before': 'fondo', 'boxShadow::before': 'bordo', backgroundColor: 'fondo', boxShadow: 'disco o bordo', textDecorationLine: 'sottolineatura', textDecorationThickness: 'sottolineatura', borderTopColor: 'bordo', borderBottomColor: 'bordo', borderTopWidth: 'bordo', outlineStyle: 'contorno', outlineWidth: 'contorno' }[d.prop] || d.prop)))]
        riga.c = perScelta ? 'ok (nessun hover, per scelta: basta il puntatore)' : diff.length === 0 ? 'nessun cambio' : forma.length ? 'ok' : 'SOLO COLORE'
        // a
        riga.testoHover = con.testo; riga.iconaHover = con.icona
        riga.a = (con.testo === null || con.testo >= 4.5) && (con.icona === null || con.icona >= 3) ? 'ok' : 'NO'
        // b: contrasto dell'indicatore; serve solo se a riposo il pezzo non si riconosce
        const ind = []
        for (const d of forma) if (/^rgb/.test(d.da) && /^rgb/.test(d.a)) {
          const x = await p.evaluate(([u, v, f]) => { const A = __ha.rgb(u), B = __ha.rgb(v), F = __ha.rgb(f); const ba = __ha.sopra(A, F), bb = __ha.sopra(B, F); return [__ha.cr(ba, bb), __ha.cr(bb, F)] }, [d.da, d.a, fondoFuori])
          ind.push({ prop: d.prop, controRiposo: x[0], controFondo: x[1] })
        }
        riga.indicatore = ind.length ? ind.reduce((m, x) => (Math.max(x.controRiposo, x.controFondo) > Math.max(m.controRiposo, m.controFondo) ? x : m)) : null
        const riconoscibile = await el.evaluate((e, ff) => { const s = getComputedStyle(e), F = __ha.rgb(ff)
          const bordo = parseFloat(s.borderTopWidth) > 0 && __ha.cr(__ha.sopra(__ha.rgb(s.borderTopColor), F), F) >= 3
          const fondoP = __ha.rgb(s.backgroundColor); const pieno = fondoP && fondoP.a > 0.5 && __ha.cr(__ha.sopra(fondoP, F), F) >= 3
          const sott = s.textDecorationLine.includes('underline')
          const ic = [...e.querySelectorAll('svg'), ...(e.tagName.toLowerCase() === 'svg' ? [e] : [])].some(x => { const f = __ha.rgb(getComputedStyle(x).fill); return f && f.a > 0 && __ha.cr(__ha.sopra(f, F), F) >= 3 })
          const testoComando = /^(button|a)$/i.test(e.tagName) && e.textContent.trim() && +s.fontWeight >= 600
          const controllo = e.matches('input, select, textarea, label, .lever, [role=option], [role=combobox], .calendario-giorno, .orario-ora') || !!e.querySelector('input, [role=combobox]')
          return bordo || pieno || sott || ic || testoComando || controllo }, fondoFuori)
        riga.unicoSegnale = !riconoscibile
        riga.b = !riconoscibile ? (riga.indicatore && Math.max(riga.indicatore.controRiposo, riga.indicatore.controFondo) >= 3 ? 'ok' : 'NO') : 'ok (non è l’unico segno)'
        // d
        riga.d = nh > na ? 'COMPARE CONTENUTO (+' + (nh - na) + ')' : 'ok'
        // e: area attiva e area dipinta dall'hover
        const area = await p.evaluate(([s, c]) => { const e = document.querySelector(s); const k = c ? document.querySelector(c) : null; return __ha.area(e, k) }, [sel, opz.ctrl === undefined ? null : opz.ctrl])
        const dip = await el.evaluate(e => { const s = getComputedStyle(e), r = e.getBoundingClientRect(); const m = s.boxShadow.match(/0px 0px 0px ([\d.]+)px/); const sp = m && !/inset/.test(s.boxShadow) ? +m[1] : 0; return { w: Math.round(r.width + 2 * sp), h: Math.round(r.height + 2 * sp) } })
        riga.area = area ? Math.round(area.w) + '×' + Math.round(area.h) : null; riga.areaHover = dip.w + '×' + dip.h
        riga.e = area && area.w >= 24 && area.h >= 24 ? (area.w + 8 >= dip.w || dip.w + 8 >= area.w ? 'ok' : 'area e hover diversi') : 'NO'
        // f: focus da tastiera (Tab simulato: keydown prima, così il modulo non lo prende per un clic)
        await p.mouse.move(2, 2); await p.waitForTimeout(80)
        if (opz.ctrl !== null) {
          const ctrlSel = opz.ctrl || sel
          const r0 = await p.evaluate(s => { const e = document.querySelector(s); const c = getComputedStyle(e); return [c.outlineStyle, c.outlineWidth, c.boxShadow] }, ctrlSel)
          const f0 = await el.evaluate(e => __ha.foto(e))
          await p.keyboard.press('Shift'); await p.evaluate(s => { const e = document.querySelector(s); e.classList.remove('focus-mouse'); e.focus({ focusVisible: true }) }, ctrlSel); await p.waitForTimeout(120)
          const f1 = await el.evaluate(e => __ha.foto(e))
          const anello = f0.some((x, i) => f1[i] && (x.outlineStyle !== f1[i].outlineStyle || x.boxShadow !== f1[i].boxShadow || x.outlineWidth !== f1[i].outlineWidth))
          const range = await p.evaluate(s => document.querySelector(s).type === 'range', ctrlSel)
          riga.f = (await p.evaluate(s => document.activeElement === document.querySelector(s), ctrlSel)) ? (anello ? 'ok' : range ? 'ok (anello sul pomello, ::-webkit-slider-thumb: non si legge da getComputedStyle; scatto in audit)' : 'NO (nessun segno al focus)') : 'non focalizzabile da qui'
          await p.evaluate(() => document.activeElement && document.activeElement.blur())
        } else riga.f = opz.fNota || 'n/a (voce: il focus è il cursore attivo dell’elenco o della griglia)'
      } catch (err) { riga.esito = 'ERRORE ' + err.message.slice(0, 120) }
      righe.push(riga)
    }
    // disabilitati: a campione, nessuna reazione
    const dis = []
    for (const s of ['#codice-cliente', '.form-group:has(#copie-ricevuta) [data-stepper-piu]', '#spese-dal']) {
      const e = p.locator(s).first(); if (!(await e.count())) continue
      await e.scrollIntoViewIfNeeded(); await p.mouse.move(2, 2); const a = await e.evaluate(x => JSON.stringify(__ha.foto(x)))
      const bx = await e.boundingBox(); await p.mouse.move(bx.x + bx.width / 2, bx.y + bx.height / 2); await p.waitForTimeout(120)
      dis.push({ sel: s, reagisce: a !== await e.evaluate(x => JSON.stringify(__ha.foto(x))) })
    }
    risultato.temi[tema] = { righe, disabilitati: dis }
    if (!scuro) {
      // f statico: ogni regola :hover dei fogli del modulo (non dentro :not(...)) dentro @media (hover: hover)
      risultato.cssFuoriMedia = await p.evaluate(() => {
        const fuori = []
        const giu = (regole, media, foglio) => { for (const r of regole) {
          if (r.media && r.conditionText !== undefined) giu(r.cssRules, media || /hover:\s*(hover|none)/.test(r.conditionText), foglio)
          else if (r.cssRules && r.cssRules.length && !r.selectorText) giu(r.cssRules, media, foglio)
          else if (r.selectorText) { const s = r.selectorText.replace(/:not\((?:[^()]|\([^()]*\))*\)/g, ''); if (/:hover/.test(s) && !media) fuori.push(foglio + ' · ' + r.selectorText.slice(0, 140) + ' { ' + r.style.cssText.slice(0, 80) + ' }') } } }
        for (const f of document.styleSheets) { const h = f.href || ''; if (!/form-boxed|tema-scuro-proposta|hover-proposta/.test(h)) continue; try { giu(f.cssRules, false, h.split('/').pop()) } catch (e) {} }
        // fuori dal media restano solo le regole che NON aggiungono un hover: annullano un hover del kit che nel kit sta
        // fuori dal media (così sul telefono non resta incollato nemmeno quello) o ripetono la forma a riposo
        const NEUTRE = [[/lever:hover \{ border-radius|switch-segmentato/, 'ripete la forma a riposo (raggio)'], [/dragging-upload-percentage:hover/, 'annulla l’hover del kit'],
          [/^hover-proposta.css · a:hover, a:focus/, 'tiene il colore a riposo (annulla il #4270E4 del kit)'], [/btn-addon-text:hover \{ color/, 'tiene il colore a riposo (annulla il #4270E4 del kit)'],
          [/:scope a:hover|box-messages a:hover|:scope \.form-group-boxed \.btn-addon-text/, 'tema scuro: tiene il colore a riposo contro l’hover del kit'],
          [/:scope \.switch input:not\(:checked\) \+ span\.lever:hover|:scope \.btn-(primary|secondary):hover/, 'tema scuro: annulla l’hover chiaro del kit (che sta fuori dal media)']]
        return fuori.map(r => { const n = NEUTRE.find(([re]) => re.test(r)); return n ? 'neutra (' + n[1] + ') · ' + r : 'AGGIUNGE UN HOVER · ' + r })
      })
    }
    await p.close()
  }
} finally { await b.close() }
writeFileSync(join(QUI, 'misure-hover-accessibili.json'), JSON.stringify(risultato, null, 1))
let tot = 0, no = 0
for (const [t, { righe, disabilitati }] of Object.entries(risultato.temi)) {
  for (const r of righe) { tot++; const male = r.esito || [r.a, r.b, r.c, r.d, r.e, r.f].some(x => x && /^(NO|SOLO|COMPARE|nessun cambio|area)/.test(x)); if (male) no++
    console.log((male ? '✗ ' : '  ') + t + ' · ' + r.nome + (r.esito ? ' · ' + r.esito : ` · segnale ${r.segnale.join('+') || '—'} · testo ${r.testoHover} icona ${r.iconaHover} · a ${r.a} b ${r.b} c ${r.c} d ${r.d} e ${r.e} (${r.area} / ${r.areaHover}) f ${r.f}`)) }
  console.log(t, 'disabilitati che reagiscono:', disabilitati.filter(d => d.reagisce).map(d => d.sel))
}
console.log('regole :hover fuori da @media (hover: hover):', risultato.cssFuoriMedia.length, '· che aggiungono un hover:', risultato.cssFuoriMedia.filter(x => /^AGGIUNGE/.test(x)).length); for (const x of risultato.cssFuoriMedia) console.log('   ' + x)
console.log('provati', tot, 'da guardare', no)
