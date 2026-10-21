// STRESS SULLA VETRINA — il boxed applicato a TUTTI i campi di ui-elements-form.
//
// Invece di scegliere i casi, si prende la vetrina del kit (che include
// pills-light-genericform.html con ogni casistica: prefissi a tendina,
// centesimi, bottoni addon, text area, disabilitati, sola lettura, stati) e si
// aggiunge .form-group-boxed a ogni .form-group-abs (.form-otp-boxed a ogni
// .form-otp). Poi si misura, campo per campo, quello che può rompersi.
//
//   python3 tools/ssi_inline.py /pages/ui-elements-form.shtml __uiform.html
//   python3 scratchpad/campi-boxati/costruisci.py     (scrive __boxed.css)
//   NODE_PATH=$(npm root -g) node scratchpad/campi-boxati/stress-vetrina.mjs
//
// Controlli per campo (stampa CHE COSA ha misurato: id, classi, scatole):
//   label∩valore   l'etichetta si sovrappone al testo del controllo
//   label∩addon    l'etichetta si sovrappone a un addon (icona, prefisso, centesimi)
//   esce           un figlio esce dal box a destra o in basso
//   altezza        il box non è 66 (text area esclusa: lì è atteso)
import { writeFileSync, readFileSync, rmSync, mkdirSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { createRequire } from 'node:module'
import { trovaChromium } from '../../tools/gate/chromium.mjs'
import { preparaPagina, attendiImmagini } from '../../tools/gate/eager.mjs'

const require = createRequire(join(process.env.NODE_PATH || '', 'x'))
const { chromium } = require('playwright')
const QUI = dirname(new URL(import.meta.url).pathname)
const KIT = join(QUI, '..', '..', 'kit_posteit_current')
const OUT = join(QUI, 'scatti', ((process.env.SRC || '').includes('combo') ? 'combo' : 'vetrina') + (process.env.ZOOM ? '-zoom' : '') + (process.env.TESTO ? '-testo' + process.env.TESTO : '')); mkdirSync(OUT, { recursive: true })

const SRC = process.env.SRC || '__uiform.html'      // SRC=__combo.html per la matrice di combinazioni.py
const SEL = SRC === '__uiform.html' ? '.form-group-boxed' : '#form-combo .form-group-boxed'
const src = readFileSync(join(KIT, SRC), 'utf8')
const pag = src.replace('</head>', '<link rel="stylesheet" href="/__boxed.css">\n</head>')
  .replace(/form-group form-group-abs(?! form-group-boxed)/g, 'form-group form-group-abs form-group-boxed')
  .replaceAll('form-inline form-otp', 'form-inline form-otp form-otp-boxed')
writeFileSync(join(KIT, '__uiform-boxed.html'), pag)

const browser = await chromium.launch({ executablePath: trovaChromium() })
const esito = {}
try {
  for (const w of (process.env.W || '320,414,640,1440').split(',').map(Number)) {
    // ZOOM=1 emula lo zoom PAGINA di un 1280×1024: 640×512 a ×2 (200%), 320×256 a ×4 (400%)
    const zoom = process.env.ZOOM ? 1280 / w : 1
    const pg = await browser.newPage({ viewport: { width: w, height: process.env.ZOOM ? Math.round(1024 / zoom) : 900 }, deviceScaleFactor: zoom })
    await preparaPagina(pg)
    await pg.goto('http://localhost:8077/__uiform-boxed.html', { waitUntil: 'networkidle' })
    await attendiImmagini(pg)
    if (process.env.TESTO) await pg.addStyleTag({ content: `html, body { font-size: ${16 * Number(process.env.TESTO)}px !important }` })   // TESTO=2: root a 32px (ipotesi: il kit lo fissa a 16px, core.css:133)
    await pg.addStyleTag({ content: '*,*::before,*::after{animation:none!important;transition:none!important} .back-to-top,#back-to-top,[class*="back-top"],[class*="backtotop"]{display:none!important}' })
    const r = await pg.evaluate((sel) => {
      const R = (e) => e.getBoundingClientRect()
      const inter = (a, b) => !(a.right <= b.left + 0.5 || b.right <= a.left + 0.5 || a.bottom <= b.top + 0.5 || b.bottom <= a.top + 0.5)
      // l'INCHIOSTRO di un addon: i nodi di testo, le icone, i controlli dentro — non la sua scatola
      const inchiostro = (a) => {
        const out = []
        const w = document.createTreeWalker(a, NodeFilter.SHOW_TEXT)
        for (let t; (t = w.nextNode());) if (t.textContent.trim() && !t.parentElement.closest('svg, title')) { const rg = document.createRange(); rg.selectNodeContents(t); const b = rg.getBoundingClientRect(); if (b.width) out.push(b) }
        for (const e of a.querySelectorAll('.icon, select, input')) { const b = R(e); if (b.width && getComputedStyle(e).display !== 'none') out.push(e.tagName === 'SELECT' || e.tagName === 'INPUT' ? { left: b.left + parseFloat(getComputedStyle(e).paddingLeft), right: b.right - parseFloat(getComputedStyle(e).paddingRight), top: b.top + parseFloat(getComputedStyle(e).paddingTop), bottom: b.bottom - parseFloat(getComputedStyle(e).paddingBottom) } : b) }
        const pb = getComputedStyle(a, '::before'); if (pb.content && pb.content !== 'none' && pb.content !== 'normal') { const b = R(a); out.push({ left: b.left + parseFloat(pb.left || 0), right: b.left + parseFloat(pb.left || 0) + parseFloat(pb.width || 8), top: b.bottom - parseFloat(pb.bottom || 0) - 24, bottom: b.bottom - parseFloat(pb.bottom || 0) }) }
        return out
      }
      return [...document.querySelectorAll(sel)].map((g, i) => {
        g.dataset.stress = i
        const lab = g.querySelector('label.control-label, .label-like')
        const box = g.querySelector(':scope > .input-group, :scope > .input-upload > .input-group, :scope > .form-control, :scope > .select-wrapper > .form-control, :scope > .form-control-static')
        const ctl = g.querySelector('.form-control:not(.input-group-addon .form-control)') || g.querySelector('.form-control')
        const addons = [...g.querySelectorAll('.input-group-addon')]
        const f = []
        if (lab && box && ctl) {
          const lb = R(lab), bb = R(box)
          const cs = getComputedStyle(ctl), cb = R(ctl)
          const lh = parseFloat(cs.lineHeight) || 24
          const valore = { left: cb.left + parseFloat(cs.borderLeftWidth) + parseFloat(cs.paddingLeft), right: cb.right - parseFloat(cs.paddingRight), top: cb.top + parseFloat(cs.paddingTop), bottom: cb.top + parseFloat(cs.paddingTop) + lh }
          if (ctl.tagName !== 'SELECT' && !ctl.matches('.form-control-static') && (ctl.value || ctl.placeholder) && inter(lb, valore)) f.push('label∩valore')
          for (const a of addons) for (const k of inchiostro(a)) if (inter(lb, k)) { f.push('label∩addon(' + (a.className.replace('input-group-addon', '').trim() || a.textContent.trim().slice(0, 4)) + ')'); break }
          if (lb.right > bb.right + 0.5) f.push('label esce ' + (lb.right - bb.right).toFixed(1))
          for (const c of box.querySelectorAll('*')) { const x = R(c); if (x.width && getComputedStyle(c).position !== 'absolute' && (x.right > bb.right + 1 || x.bottom > bb.bottom + 1)) { f.push('esce: ' + (c.className || c.tagName)); break } }
          if (!['TEXTAREA'].includes(ctl.tagName) && !ctl.matches('.form-control-static') && Math.abs(bb.height - 66) > 0.5) f.push('altezza ' + bb.height.toFixed(1))
          if (g.matches('.has-error,.has-success') && getComputedStyle(lab).color === 'rgb(93, 94, 97)') f.push('stato senza colore')
          // il testo del valore deve stare a 17 dal bordo esterno sinistro del box, come l'etichetta (se non c'è un addon in testa)
          const primo = box.matches('.input-group') ? box.firstElementChild : box
          if (!primo.matches('.input-group-addon') && !ctl.matches('.form-control-static') && Math.abs(valore.left - bb.left - 17) > 0.5) f.push('valore a ' + (valore.left - bb.left).toFixed(1))
          if (Math.abs(lb.left - bb.left - 17) > 0.5 && !g.querySelector('.input-group > .input-group-addon:first-child .icon')) f.push('label a ' + (lb.left - bb.left).toFixed(1))
        } else f.push('non misurato')
        return { i, id: ctl && ctl.id, classi: g.dataset.combo || g.className.replace('form-group form-group-abs form-group-boxed', '').trim(), label: lab && lab.textContent.trim().replace(/\s+/g, ' ').slice(0, 40), tipo: ctl ? ctl.tagName.toLowerCase() + (ctl.type ? ':' + ctl.type : '') : '-', addon: addons.map((a) => a.className.replace('input-group-addon', '').trim() || (a.querySelector('.icon') ? 'icona' : a.textContent.trim().slice(0, 6))).join('+'), box: box && [Math.round(R(box).width), Math.round(R(box).height)], f }
      })
    }, SEL)
    // FUOCO da tastiera su ogni controllo abilitato: l'anello deve stare sul BOX e il valore non si deve muovere
    await pg.keyboard.press('Shift')
    for (const c of r) {
      const ok = await pg.evaluate((i) => {
        const g = document.querySelector(`[data-stress="${i}"]`)
        const ctl = g.querySelector('input.form-control:not([type=file]):not([disabled]):not([tabindex="-1"]), textarea:not([disabled]), select:not([disabled])')
        if (!ctl) return null
        const box = g.querySelector(':scope > .input-group, :scope > .input-upload > .input-group, :scope > .form-control, :scope > .select-wrapper > .form-control')
        ctl.scrollIntoView({block:'center'}); const rel = () => { const a = ctl.getBoundingClientRect(), b = box.getBoundingClientRect(); return { left: a.left - b.left, top: a.top - b.top } }
        const prima = rel(), pp = getComputedStyle(ctl).paddingLeft + ' ' + getComputedStyle(ctl).paddingTop
        ctl.focus()
        const dopo = rel(), dp = getComputedStyle(ctl).paddingLeft + ' ' + getComputedStyle(ctl).paddingTop
        const sul = [box, ctl].find((e) => { const o = getComputedStyle(e); return o.outlineStyle !== 'none' && o.outlineColor !== 'rgba(0, 0, 0, 0)' && parseFloat(o.outlineWidth) >= 2 })
        const out = []
        if (!sul) out.push('fuoco: nessun anello')
        else if (sul !== box) out.push('fuoco: anello sul controllo, non sul box')
        if (pp !== dp || Math.abs(prima.left - dopo.left) > 0.1 || Math.abs(prima.top - dopo.top) > 0.1) out.push('fuoco: il valore si sposta')
        ctl.blur()
        return out
      }, c.i)
      if (ok) c.f.push(...ok)
    }
    esito[w] = r
    for (const c of r) {
      const el = await pg.$(`[data-stress="${c.i}"]`)
      if (el) await el.screenshot({ path: join(OUT, `${w}-${String(c.i).padStart(2, '0')}.png`) }).catch(() => {})
    }
    await pg.close()
  }
} finally {
  await browser.close()
  rmSync(join(KIT, '__uiform-boxed.html'), { force: true })
}
writeFileSync(join(QUI, ((process.env.SRC || '').includes('combo') ? 'stress-combo' : 'stress-vetrina') + (process.env.ZOOM ? '-zoom' : '') + (process.env.TESTO ? '-testo' + process.env.TESTO : '') + '.json'), JSON.stringify(esito, null, 1))
for (const [w, r] of Object.entries(esito)) {
  const rotti = r.filter((c) => c.f.length)
  console.log(`${w}: ${r.length} campi, ${rotti.length} con anomalie`)
  for (const c of r) console.log(`  ${String(c.i).padStart(2)} ${(c.id || '').padEnd(14)} ${(c.tipo || '-').padEnd(13)} ${c.classi.padEnd(22)} addon[${c.addon}] box${c.box} «${c.label}»  ${c.f.join(' · ')}`)
}
