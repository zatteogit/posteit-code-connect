// Sonda del tema scuro (PROPOSTA, tema-scuro-proposta.css) sulla pagina costruita del modulo.
//   python3 scratchpad/campi-boxati/costruisci-modulo.py && python3 -m http.server 8092 -d scratchpad/campi-boxati/modulo &
//   NODE_PATH=$(npm root -g) AXE=<axe.min.js> node scratchpad/campi-boxati/sonda-tema-scuro.mjs [larghezze=414,1024] [--chiaro]
// Per ogni testo visibile (nodo di testo figlio diretto non bianco) calcola il contrasto col fondo EFFETTIVO, letto con
// elementsFromPoint al centro del testo (le etichette dei box stanno sopra il box, non dentro: l'antenato DOM mentirebbe),
// componendo i fondi semitrasparenti. Per i bordi dei controlli (box, chip, caselle, radio, interruttori, scelte in box)
// confronta il colore del bordo col fondo su cui il controllo sta. Soglie WCAG 2.2: testo 4,5 (3 se ≥ 24px o ≥ 18,66 bold),
// elementi grafici 3. Esclusi: i testi trasparenti, i disabilitati (WCAG 1.4.3 li esenta), la fascia della pagina di prova, gli sr-only.
import { createRequire } from 'node:module'
import { join } from 'node:path'
import { readFileSync } from 'node:fs'
import { trovaChromium } from '../../tools/gate/chromium.mjs'
const require = createRequire(join(process.env.NODE_PATH || '', 'x')); const { chromium } = require('playwright')
const args = process.argv.slice(2), chiaro = args.includes('--chiaro')
const larg = (args.find(a => /^\d/.test(a)) || '414,1024').split(',').map(Number)
const AXE = process.env.AXE ? readFileSync(process.env.AXE, 'utf8') : null
const b = await chromium.launch({ executablePath: trovaChromium() })
let tot = 0
try {
  for (const w of larg) {
    const pg = await b.newPage({ viewport: { width: w, height: 900 } }); const err = []
    pg.on('pageerror', e => err.push(e.message))
    await pg.goto('http://localhost:8092/prova.html', { waitUntil: 'networkidle' })
    if (!chiaro) await pg.evaluate(() => { document.documentElement.classList.add('tema-scuro') })
    await pg.waitForTimeout(400)
    const r = await pg.evaluate(async () => {
      const lum = c => { const f = v => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4 }; return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]) }
      const cr = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05) }
      const parse = s => { const m = s.match(/rgba?\(([^)]+)\)/); if (!m) return null; const p = m[1].split(/[\s,\/]+/).filter(Boolean).map(Number); return [p[0], p[1], p[2], p.length > 3 ? p[3] : 1] }
      const mix = (top, bot) => [0, 1, 2].map(i => top[i] * top[3] + bot[i] * (1 - top[3])).concat(1)
      const hex = c => '#' + c.slice(0, 3).map(v => Math.round(v).toString(16).padStart(2, '0')).join('')
      // fondo effettivo in un punto: gli strati sotto, dall'alto, finché uno è opaco
      const fondo = (x, y, salta) => {
        const strati = []
        for (const e of document.elementsFromPoint(x, y)) {
          if (salta && salta(e)) continue
          const cs = getComputedStyle(e), c = parse(cs.backgroundColor)
          if (cs.backgroundImage !== 'none' && !/gradient/.test(cs.backgroundImage) && e.tagName !== 'SELECT') strati.push({ img: true, e })
          if (c && c[3] > 0) { strati.push({ c, e }); if (c[3] >= 1) break }
        }
        let col = [255, 255, 255, 1]; const img = strati.some(s => s.img)
        for (const s of strati.filter(s => s.c).reverse()) col = mix(s.c, col)
        return { col, img }
      }
      const nome = e => { let s = e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + (e.classList.length ? '.' + [...e.classList].slice(0, 3).join('.') : ''); const p = e.closest('.main-pills h2') || e.closest('.main-pills')?.querySelector('h2'); return (p ? '[' + p.textContent.trim().slice(0, 24) + '] ' : '') + s }
      const vis = e => { const r = e.getBoundingClientRect(); if (r.width < 2 || r.height < 2) return false; const cs = getComputedStyle(e); return cs.visibility !== 'hidden' && +cs.opacity > 0.1 && !e.closest('.sr-only, [aria-hidden=true] .sr-only') }
      const dis = e => e.closest('.disabled, [disabled], :disabled, .toggles-disabled, [aria-disabled=true]') || e.matches?.('.is-chiusa, .is-chiusa *')
      const testi = [], bordi = []
      const zone = [document.querySelector('main'), document.querySelector('header'), document.querySelector('footer')].filter(Boolean)
      for (const z of zone) {
        const tw = document.createTreeWalker(z, NodeFilter.SHOW_TEXT)
        const visti = new Set()
        for (let n; (n = tw.nextNode());) {
          if (!n.textContent.trim()) continue
          const e = n.parentElement; if (visti.has(e) || !vis(e) || dis(e)) continue
          if (e.closest('.confronto-sez, .fascia-prova, script, style, option, .sr-only')) continue
          visti.add(e)
          const rg = document.createRange(); rg.selectNodeContents(n); const rr = rg.getBoundingClientRect(); if (rr.width < 1) continue
          window.scrollTo(0, Math.max(0, rr.top + scrollY - 300)); await new Promise(q => requestAnimationFrame(q))
          const r2 = rg.getBoundingClientRect(), cx = r2.left + Math.min(r2.width / 2, 6), cy = r2.top + r2.height / 2
          const cs = getComputedStyle(e); let fg = parse(cs.color); if (fg[3] === 0) continue   // testo trasparente di proposito (la scritta dentro la .progress-bar del kit)
          const { col, img } = fondo(cx, cy)
          if (fg[3] < 1) fg = mix(fg, col)
          const big = parseFloat(cs.fontSize) >= 24 || (parseFloat(cs.fontSize) >= 18.66 && +cs.fontWeight >= 700)
          const c = cr(fg, col), soglia = big ? 3 : 4.5
          testi.push({ el: nome(e), t: n.textContent.trim().slice(0, 30), fg: hex(fg), bg: hex(col), c: +c.toFixed(2), ok: c >= soglia, img })
        }
      }
      // bordi dei controlli: il colore del bordo contro il fondo FUORI dal controllo (un punto appena a sinistra del bordo)
      const ctrl = [
        ['.form-group-boxed > .form-control, .form-group-boxed > .select-wrapper > .form-control, .form-group-boxed > .input-group, .form-group-boxed > .input-upload > .input-group, .input-group-otp > .form-control, .dragging-upload-percentage', null],
        ['.switch input + .lever', null], ['.box-rack .box-wrap', '::before'],
        ['.form-check input[type=checkbox] + label', '::after'], ['.form-check input[type=radio] + label', '::before'],
        ['.container-toggles .toggles input + .lever', null], ['.lista-allegati .allegato', null]]
      for (const [sel, ps] of ctrl) for (const e of document.querySelectorAll('main ' + sel.split(', ').join(', main '))) {
        if (!vis(e) || dis(e) || e.closest('.confronto-sez')) continue
        const host = e.matches('label, .box-wrap') ? e : e
        const cs = getComputedStyle(e, ps), r = e.getBoundingClientRect()
        let bc = parse(cs.borderLeftColor), bw = parseFloat(cs.borderLeftWidth); const sh = cs.boxShadow
        if ((!bw || !bc || bc[3] === 0) && sh && sh !== 'none') { bc = parse(sh); bw = 1 }   // il bordo disegnato con l'ombra interna
        if (!bc || bc[3] === 0) {   // nessun bordo: conta il fondo del controllo contro quello fuori
          bc = parse(cs.backgroundColor); if (!bc || bc[3] === 0) continue
        }
        window.scrollTo(0, Math.max(0, r.top + scrollY - 300)); await new Promise(q => requestAnimationFrame(q))
        const r2 = e.getBoundingClientRect()
        const { col } = fondo(Math.max(0, r2.left - 3), r2.top + r2.height / 2, x => x === e || e.contains(x))
        if (bc[3] < 1) bc = mix(bc, col)
        const c = cr(bc, col)
        bordi.push({ el: nome(e) + (ps || ''), fg: hex(bc), bg: hex(col), c: +c.toFixed(2), ok: c >= 3 })
      }
      return { testi, bordi }
    })
    const ko = [...r.testi.filter(x => !x.ok), ...r.bordi.filter(x => !x.ok)]
    const agg = {}; for (const k of ko) { const key = k.el.replace(/^\[[^\]]*\] /, '') + ' ' + k.fg + '/' + k.bg + ' ' + k.c; agg[key] = (agg[key] || 0) + 1 }
    console.log(`\n== ${w}px ${chiaro ? 'chiaro' : 'scuro'}: testi ${r.testi.length} (sotto soglia ${r.testi.filter(x => !x.ok).length}), bordi ${r.bordi.length} (sotto soglia ${r.bordi.filter(x => !x.ok).length}); errori JS: ${err.length ? err.join(' | ') : 'nessuno'}`)
    for (const [k, n] of Object.entries(agg)) console.log('  ', n, '×', k)
    const conImg = r.testi.filter(x => x.img).length; if (conImg) console.log('   testi su un fondo con immagine (contrasto calcolato sul colore):', conImg)
    const min = a => a.reduce((m, x) => Math.min(m, x.c), 99)
    console.log('   minimo testi', min(r.testi), '· minimo bordi', min(r.bordi))
    tot += ko.length
    if (AXE) {
      await pg.addScriptTag({ content: AXE })
      const ax = await pg.evaluate(async () => { const r = await axe.run(document, { resultTypes: ['violations'] }); return r.violations.map(v => ({ id: v.id, n: v.nodes.length, nodi: v.nodes.slice(0, 6).map(n => n.target.join(' ') + (n.any[0]?.data?.contrastRatio ? ' ' + n.any[0].data.contrastRatio + ' ' + n.any[0].data.fgColor + '/' + n.any[0].data.bgColor : '')) })) })
      console.log('   axe:', ax.length ? '' : 'zero violazioni'); for (const v of ax) console.log('    ', v.id, v.n, JSON.stringify(v.nodi))
    }
    await pg.close()
  }
} finally { await b.close() }
console.log('\nsotto soglia, totale:', tot)
