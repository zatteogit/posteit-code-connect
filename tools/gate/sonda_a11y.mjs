// SONDA ACCESSIBILITA' — N pagine del kit x N larghezze.
//
// PERCHE' ESISTE: la sezione Accessibility di Foundations dichiara regole
// (contrasto, bersaglio, focus) e ognuna e' verificabile SOLO sul reso: il
// contrasto e' una relazione fra due colori che il DOM calcola, non un valore
// che un token dichiara, e il fondo effettivo di un testo puo' stare su un
// antenato qualunque (fill trasparente = si risale). Un censimento fatto sui
// token misura cio' che e' POSSIBILE accoppiare, non cio' che il kit accoppia.
//
// Protocollo: quello di `sonda_dom.mjs` (eager, niente scroll, carosello fermo,
// animazioni spente dopo). Raccoglie:
//   coppie   colore-testo x fondo-effettivo, con conteggio e rapporto WCAG
//   bersagli scatola di ogni elemento interattivo (SC 2.5.8: 24x24 CSS px)
//   focus    anello reso mettendo a fuoco ogni interattivo da TASTIERA
//   testo    corpo minimo reso
//
// USO: node tools/gate/sonda_a11y.mjs [--pagine=a,b] [--larghezze=414,1334] --json=FILE
import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { preparaPagina, attendiImmagini } from './eager.mjs'
import { trovaChromium } from './chromium.mjs'

const ROOT = new URL('../..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const arg = (k, d) => (process.argv.find(a => a.startsWith(`--${k}=`)) || `=${d}`).split('=').slice(1).join('=')
const PORTA = Number(arg('porta', 8194))
const LARG = arg('larghezze', '414,1334').split(',').map(Number)
const JSONOUT = arg('json', '')
const FOCUS = arg('focus', '1') === '1'
const SOLO = arg('solo', '')

const tsv = readFileSync(join(ROOT, 'scratchpad', 'pagine.tsv'), 'utf8').trim().split('\n').map(r => r.split('\t'))
const filtro = arg('pagine', '')
const PAGINE = filtro ? tsv.filter(([n]) => filtro.split(',').includes(n)) : tsv

const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })

const RACCOLTA = { coppie: {}, bersagli: [], focus: {}, anelloContrasto: {}, corpi: {}, saltate: [], esclusi: [], nonTesto: {}, suImmagine: 0 }

for (const [nome, path] of PAGINE) {
  const slug = `__a11y_${nome.replace(/[^a-z0-9]/gi, '_')}.html`
  try { execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), path, slug], { cwd: ROOT }) }
  catch (e) { RACCOLTA.saltate.push([nome, 'ssi: ' + e.message]); continue }
  for (const L of LARG) {
    const pg = await b.newPage({ viewport: { width: L, height: 1000 }, deviceScaleFactor: 1 })
    await preparaPagina(pg)
    try { await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 45000 }) }
    catch (e) { RACCOLTA.saltate.push([nome, L, 'goto: ' + e.message]); await pg.close(); continue }
    await attendiImmagini(pg)
    await pg.evaluate(async () => {
      const $ = window.jQuery || window.$
      if (!$) return
      const el = $('.slick-initialized'); if (!el.length) return
      const attesa = ms => new Promise(r => setTimeout(r, ms))
      for (let g = 0; g < 6; g++) {
        el.each(function () { try { $(this).slick('slickPause'); $(this).slick('slickGoTo', 0, true) } catch (e) {} })
        await attesa(300)
        const fermi = [...document.querySelectorAll('.slick-initialized')].every(s => {
          const a = s.querySelector('.slick-slide.slick-current')
          return !a || a.getAttribute('data-slick-index') === '0'
        })
        if (fermi) return
      }
    })
    await pg.addStyleTag({ content: '*,*::before,*::after{animation:none!important;transition:none!important}' })
    // GLI STATI CHE NASCONO SPENTI. Un censimento del contrasto fatto sul solo
    // stato di riposo salta cio' che il kit dichiara e non rende al primo paint:
    // i cinque drawer, 325 pannelli d'accordion chiusi, 45 tab non attive, i
    // link rapidi. Sono superfici e testi veri, con coppie di colore proprie —
    // il fondo di un drawer non e' quello della pagina. Si accendono DOPO aver
    // spento le transizioni, altrimenti si misura un fotogramma dell'apertura.
    await pg.evaluate(() => {
      document.querySelectorAll('.side-offcanvas').forEach(e => e.classList.remove('side-offcanvas-close'))
      document.querySelectorAll('.collapse').forEach(e => e.classList.add('in'))
      document.querySelectorAll('.tab-pane').forEach(e => e.classList.add('active', 'in'))
      document.querySelectorAll('#drilldown-menu').forEach(e => { e.style.display = 'block'; e.classList.add('open') })
      document.querySelectorAll('.sr-only-focusable-abs').forEach(e => { e.style.opacity = '1'; e.style.zIndex = '1044' })
    })
    await pg.waitForTimeout(250)

    const r = SOLO === 'focus' ? { coppie: {}, bersagli: [], corpi: {}, esclusi: [] } : await pg.evaluate(() => {
      const num = c => {
        const m = String(c).match(/[\d.]+/g) || []
        return { r: +m[0] || 0, g: +m[1] || 0, b: +m[2] || 0, a: m.length > 3 ? +m[3] : 1 }
      }
      // il fondo EFFETTIVO: si risale finche' un antenato dipinge davvero, e si
      // compone alpha su alpha. Un testo su fill trasparente prende il fondo del
      // primo antenato opaco, non «nessun fondo».
      const fondo = el => {
        const strati = []
        for (let n = el; n && n.nodeType === 1; n = n.parentElement) {
          const s = getComputedStyle(n)
          if (s.backgroundImage && s.backgroundImage !== 'none') return null // gradiente/foto: non giudicabile
          const c = num(s.backgroundColor)
          if (c.a > 0) { strati.push(c); if (c.a >= 1) break }
        }
        if (!strati.length) return { r: 255, g: 255, b: 255 }
        let out = strati[strati.length - 1]
        if (out.a < 1) out = { r: out.r * out.a + 255 * (1 - out.a), g: out.g * out.a + 255 * (1 - out.a), b: out.b * out.a + 255 * (1 - out.a) }
        for (let i = strati.length - 2; i >= 0; i--) {
          const s = strati[i]
          out = { r: s.r * s.a + out.r * (1 - s.a), g: s.g * s.a + out.g * (1 - s.a), b: s.b * s.a + out.b * (1 - s.a) }
        }
        return out
      }
      const hex = c => '#' + [c.r, c.g, c.b].map(v => Math.round(v).toString(16).padStart(2, '0')).join('')

      const coppie = {}, bersagli = [], corpi = {}, esclusi = [], nonTesto = {}
      let suImmagine = 0
      const visibile = el => {
        const b = el.getBoundingClientRect()
        if (b.width < 1 || b.height < 1) return false
        const s = getComputedStyle(el)
        return s.visibility !== 'hidden' && s.opacity !== '0'
      }
      // TESTO PER SOLI LETTORI DI SCHERMO: non e' un difetto di contrasto, e'
      // testo che non si vede per costruzione — SC 1.4.3 esclude esplicitamente
      // il testo invisibile. Il kit lo produce in tre modi diversi e tutti e tre
      // danno una coppia colore==fondo, cioe' rapporto 1.00: il puntino slick
      // (`font-size:0; color:transparent`), l'etichetta della freccia
      // (`.slick-sr-only`) e il `.sr-only` di Bootstrap (`clip: rect(0,0,0,0)`).
      // Senza questa guardia la sonda accusa il kit di cinque fallimenti che non
      // esistono, e i numeri sono plausibili.
      const soloLettore = el => {
        const s = getComputedStyle(el)
        if (parseFloat(s.fontSize) < 4) return true
        const c = String(s.color).match(/[\d.]+/g) || []
        if (c.length > 3 && +c[3] === 0) return true
        if (parseFloat(s.textIndent) < -999) return true
        for (let n = el, i = 0; n && n.nodeType === 1 && i < 4; n = n.parentElement, i++) {
          const a = getComputedStyle(n)
          if (/rect\(0px,\s*0px,\s*0px,\s*0px\)/.test(a.clip)) return true
          if (/inset\(50%\)/.test(a.clipPath)) return true
          const b = n.getBoundingClientRect()
          if (b.width <= 2 && b.height <= 2) return true
        }
        return false
      }
      // TESTO: solo i nodi che hanno testo proprio non vuoto
      for (const el of document.querySelectorAll('body *')) {
        const proprio = [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim().length > 1)
        if (!proprio || !visibile(el)) continue
        if (soloLettore(el)) {
          // una guardia che scarta senza dire che cosa ha scartato non e'
          // falsificabile: il campione e' la sua unica prova
          const s0 = getComputedStyle(el), b0 = el.getBoundingClientRect()
          if (esclusi.length < 30) esclusi.push({ tag: el.tagName.toLowerCase(),
            cls: String(el.className || '').slice(0, 40), px: parseFloat(s0.fontSize),
            col: s0.color, w: Math.round(b0.width), h: Math.round(b0.height),
            t: el.textContent.trim().slice(0, 30) })
          continue
        }
        const s = getComputedStyle(el)
        const f = fondo(el)
        // un testo su gradiente o su fotografia non ha UN fondo: il rapporto non
        // e' calcolabile, e va contato invece che nascosto
        if (!f) { suImmagine++; continue }
        const t = num(s.color)
        const tc = t.a >= 1 ? t : { r: t.r * t.a + f.r * (1 - t.a), g: t.g * t.a + f.g * (1 - t.a), b: t.b * t.a + f.b * (1 - t.a) }
        const px = parseFloat(s.fontSize), w = parseInt(s.fontWeight) || 400
        const grande = px >= 24 || (px >= 18.66 && w >= 700)
        const k = `${hex(tc)}|${hex(f)}|${grande ? 'L' : 'N'}`
        if (!coppie[k]) coppie[k] = { n: 0, es: el.textContent.trim().slice(0, 40), px, w }
        coppie[k].n++
        corpi[px] = (corpi[px] || 0) + 1
      }
      // NON TESTO — SC 1.4.11: bordi e icone che identificano un componente o
      // uno stato chiedono 3:1 contro il colore adiacente. Non compaiono in
      // nessun censimento del testo, e sono meta' del criterio.
      const fondoDi = el => { const p = el.parentElement; return p ? fondo(p) : { r: 255, g: 255, b: 255 } }
      for (const el of document.querySelectorAll('body *')) {
        if (!visibile(el)) continue
        const s = getComputedStyle(el)
        const f = fondoDi(el); if (!f) continue
        // bordi: un lato basta, e si prende il piu' spesso che dipinge
        for (const lato of ['Top', 'Right', 'Bottom', 'Left']) {
          const w = parseFloat(s['border' + lato + 'Width']) || 0
          if (w < 0.5 || s['border' + lato + 'Style'] === 'none') continue
          const c = num(s['border' + lato + 'Color']); if (c.a < 0.05) continue
          const cc = c.a >= 1 ? c : { r: c.r * c.a + f.r * (1 - c.a), g: c.g * c.a + f.g * (1 - c.a), b: c.b * c.a + f.b * (1 - c.a) }
          const k = `bordo|${hex(cc)}|${hex(f)}`
          if (!nonTesto[k]) nonTesto[k] = { n: 0, es: (el.tagName + '.' + String(el.className || '')).slice(0, 44) }
          nonTesto[k].n++
          break
        }
        // icone: gli <svg use> del kit prendono il fill dal `color` dell'antenato
        if (el.tagName.toLowerCase() === 'svg') {
          const c = num(s.fill && s.fill !== 'none' ? s.fill : s.color)
          if (c.a >= 0.05) {
            const cc = c.a >= 1 ? c : { r: c.r * c.a + f.r * (1 - c.a), g: c.g * c.a + f.g * (1 - c.a), b: c.b * c.a + f.b * (1 - c.a) }
            const k = `icona|${hex(cc)}|${hex(f)}`
            if (!nonTesto[k]) nonTesto[k] = { n: 0, es: (el.parentElement ? el.parentElement.className : '') .slice(0, 44) }
            nonTesto[k].n++
          }
        }
      }
      // BERSAGLI: SC 2.5.8 Target Size (Minimum) 24x24
      const SEL = 'a[href],button,input:not([type=hidden]),select,textarea,[tabindex]:not([tabindex="-1"]),[role=button]'
      const grezzi = []
      for (const el of document.querySelectorAll(SEL)) {
        if (!visibile(el)) continue
        const b = el.getBoundingClientRect()
        const s = getComputedStyle(el)
        grezzi.push({ tag: el.tagName.toLowerCase(), cls: String(el.className || '').slice(0, 60),
          w: Math.round(b.width * 10) / 10, h: Math.round(b.height * 10) / 10,
          cx: b.x + b.width / 2, cy: b.y + b.height / 2, inline: s.display === 'inline' })
      }
      // SC 2.5.8 ha due esenzioni che cambiano il verdetto e che un conteggio
      // sulla sola scatola non vede: il bersaglio INLINE dentro un blocco di
      // testo, e la SPAZIATURA — un bersaglio piu' piccolo di 24 passa lo stesso
      // se un cerchio di 24 centrato su di lui non tocca quello del vicino, cioe'
      // se i centri distano >= 24. E' il caso dei puntini slick (16 di larghezza,
      // 16 di gap: centri a 32). Senza le esenzioni la sonda boccia un design
      // conforme.
      for (const t of grezzi) {
        let d = Infinity
        for (const u of grezzi) {
          if (u === t) continue
          const q = Math.hypot(u.cx - t.cx, u.cy - t.cy)
          if (q < d) d = q
        }
        t.vicino = Math.round(d * 10) / 10
        delete t.cx; delete t.cy
        bersagli.push(t)
      }
      return { coppie, bersagli, corpi, esclusi, nonTesto, suImmagine }
    })

    for (const [k, v] of Object.entries(r.coppie)) {
      if (!RACCOLTA.coppie[k]) RACCOLTA.coppie[k] = { n: 0, es: v.es, px: v.px, w: v.w, pagine: [] }
      RACCOLTA.coppie[k].n += v.n
      if (!RACCOLTA.coppie[k].pagine.includes(nome)) RACCOLTA.coppie[k].pagine.push(nome)
    }
    for (const t of r.bersagli) RACCOLTA.bersagli.push({ ...t, pagina: nome, L })
    for (const e of r.esclusi) if (RACCOLTA.esclusi.length < 60) RACCOLTA.esclusi.push({ ...e, pagina: nome })
    for (const [px, n] of Object.entries(r.corpi)) RACCOLTA.corpi[px] = (RACCOLTA.corpi[px] || 0) + n
    RACCOLTA.suImmagine += r.suImmagine || 0
    for (const [k, v] of Object.entries(r.nonTesto || {})) {
      if (!RACCOLTA.nonTesto[k]) RACCOLTA.nonTesto[k] = { n: 0, es: v.es, pagine: [] }
      RACCOLTA.nonTesto[k].n += v.n
      if (!RACCOLTA.nonTesto[k].pagine.includes(nome)) RACCOLTA.nonTesto[k].pagine.push(nome)
    }

    if (FOCUS && !RACCOLTA.focus[nome]) {
      // il focus da TASTIERA: `.focus-mouse` e `:focus-visible` distinguono il
      // dispositivo, quindi un `el.focus()` da script non basta a far comparire
      // l'anello. Si usa la pressione di Tab, che e' l'unico innesco vero.
      const anelli = {}
      for (let i = 0; i < 40; i++) {
        await pg.keyboard.press('Tab')
        const a = await pg.evaluate(() => {
          // L'ANELLO NON STA SEMPRE SULL'ELEMENTO CHE HA IL FUOCO. Il kit lo sposta
          // su tre portatori diversi, e leggerne uno solo produce due falsi difetti:
          //   1. `a.stretched-link` ha `outline: none` (core.css:1357) e l'anello va
          //      sul suo `::after`, che e' la lastra che copre la card;
          //   2. checkbox e radio sono `opacity:0; position:absolute` e l'anello va
          //      sul FRATELLO (`+ label`, `+ .lever`, `+ .square-control-button`);
          //   3. il pomello della range usa una `box-shadow`, non un outline.
          // Si cerca il primo portatore che disegna davvero.
          const e = document.activeElement
          if (!e || e === document.body) return null
          // ⚠ un anello su un nodo che non si vede non e' un anello. Checkbox e
          // radio del kit sono `opacity:0; position:absolute`: l'anello dello
          // user-agent ci sta sopra, ha larghezza e colore, e senza questa guardia
          // vince la ricerca prima che si guardi il FRATELLO, che e' dove il kit
          // l'anello lo disegna davvero.
          const reso = n => {
            for (let x = n; x && x.nodeType === 1; x = x.parentElement) {
              const s = getComputedStyle(x)
              if (s.opacity === '0' || s.visibility === 'hidden' || s.display === 'none') return false
            }
            return true
          }
          const leggi = (n, pseudo) => {
            const s = getComputedStyle(n, pseudo || null)
            const w = parseFloat(s.outlineWidth) || 0
            return { w, sty: s.outlineStyle, col: s.outlineColor, off: s.outlineOffset,
              vale: w > 0 && s.outlineStyle !== 'none' && reso(n)
                && !/rgba\(0, 0, 0, 0\)|transparent/.test(s.outlineColor) }
          }
          // Il kit usa QUATTRO portatori, e cercarne meno produce falsi difetti:
          //   1. l'elemento stesso (97,6% dei casi);
          //   2. il suo `::after` — `a.stretched-link`, che ha `outline:none`
          //      perche' l'anello va sulla lastra che copre la card (core.css:1357);
          //   3. il FRATELLO — checkbox e radio sono `opacity:0; position:absolute`
          //      e la regola e' `[type=checkbox]:focus + label` (e `+ .lever`,
          //      `+ .square-control-button`);
          //   4. un ANTENATO o un suo discendente — `.box-rack:has(...) .box-wrap::before`.
          // Percio' si cerca in tutto il contenitore di controllo, pseudo compresi.
          const cand = [['se', leggi(e), e], ['::after', leggi(e, '::after'), e]]
          const f = e.nextElementSibling
          if (f) { cand.push(['fratello ' + f.tagName.toLowerCase(), leggi(f), f]); cand.push(['fratello ::before', leggi(f, '::before'), f]) }
          const cont = e.closest('.box-rack, .form-check, .switch, .toggles, .square-control')
          if (cont) for (const n of cont.querySelectorAll('*')) {
            if (n === e || n === f) continue
            for (const ps of [null, '::before', '::after'])
              cand.push(['contenitore ' + n.tagName.toLowerCase() + (ps || ''), leggi(n, ps), n])
          }
          const vinc = cand.find(c => c[1].vale && /rgb\(228, 119, 1\)/.test(c[1].col))
            || cand.find(c => c[1].vale)
          const ombra = getComputedStyle(e).boxShadow
          const b = e.getBoundingClientRect()
          // ⚠ un `outline` si disegna FUORI dal border box: il colore adiacente non e'
          // quello dell'elemento a fuoco ma quello del primo ANTENATO che dipinge.
          // Leggere il fondo dell'elemento darebbe il blu del bottone dove l'anello
          // sta in realta' sulla card bianca dietro.
          const dietro = n => {
            for (let x = n && n.parentElement; x; x = x.parentElement) {
              const c = getComputedStyle(x).backgroundColor
              const m = c.match(/rgba?\(([^)]+)\)/)
              if (!m) continue
              const v = m[1].split(',').map(Number)
              if (v.length < 4 || v[3] > 0.95) return `rgb(${v[0]}, ${v[1]}, ${v[2]})`
            }
            return 'rgb(255, 255, 255)'
          }
          return { tag: e.tagName.toLowerCase(), tipo: e.type || null,
            cls: String(e.className || '').slice(0, 50),
            portatore: vinc ? vinc[0] : (ombra !== 'none' ? 'box-shadow' : 'NESSUNO'),
            anello: vinc ? `${vinc[1].sty} ${vinc[1].w}px ${vinc[1].col} off:${vinc[1].off}`
                         : (ombra !== 'none' ? ombra.slice(0, 60) : '—'),
            colore: vinc ? vinc[1].col : null,
            fondo: vinc ? dietro(vinc[2]) : null,
            w: Math.round(b.width), h: Math.round(b.height) }
        })
        if (!a) continue
        const k = `${a.portatore} :: ${a.anello}`
        if (!anelli[k]) anelli[k] = { n: 0, es: [] }
        anelli[k].n++
        if (anelli[k].es.length < 3) anelli[k].es.push(`${a.tag}${a.tipo ? '[' + a.tipo + ']' : ''}.${a.cls}`)
        // SC 1.4.11: l'indicatore di fuoco chiede 3:1 contro il colore adiacente.
        // Finora la sonda misurava la PRESENZA dell'anello e mai il suo contrasto.
        if (a.colore && a.fondo) {
          const kk = `${a.colore} su ${a.fondo}`
          if (!RACCOLTA.anelloContrasto[kk]) RACCOLTA.anelloContrasto[kk] = { n: 0, pagine: new Set() }
          RACCOLTA.anelloContrasto[kk].n++
          RACCOLTA.anelloContrasto[kk].pagine.add(nome)
        }
      }
      RACCOLTA.focus[nome] = anelli
    }
    await pg.close()
  }
}
await b.close(); srv.kill()

// WCAG 2.x: rapporto di contrasto
const lin = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4) }
const lum = h => {
  const n = parseInt(h.slice(1), 16)
  return 0.2126 * lin((n >> 16) & 255) + 0.7152 * lin((n >> 8) & 255) + 0.0722 * lin(n & 255)
}
const rapporto = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05) }

const coppie = Object.entries(RACCOLTA.coppie).map(([k, v]) => {
  const [testo, fondo, grande] = k.split('|')
  const r = Math.round(rapporto(testo, fondo) * 100) / 100
  const soglia = grande === 'L' ? 3 : 4.5
  return { testo, fondo, grande: grande === 'L', px: v.px, peso: v.w, n: v.n,
    pagine: v.pagine.length, rapporto: r, aa: r >= soglia, aaa: r >= (grande === 'L' ? 4.5 : 7), es: v.es }
}).sort((a, b) => b.n - a.n)

const nonTesto = Object.entries(RACCOLTA.nonTesto).map(([k, v]) => {
  const [tipo, ink, bg] = k.split('|')
  const r = Math.round(rapporto(ink, bg) * 100) / 100
  return { tipo, ink, bg, n: v.n, pagine: v.pagine.length, rapporto: r, aa: r >= 3, es: v.es }
}).sort((a, b) => b.n - a.n);
const piccoli = RACCOLTA.bersagli.filter(t => t.w < 24 || t.h < 24)
const bocciati = piccoli.filter(t => !t.inline && t.vicino < 24)
writeFileSync(JSONOUT || 'scratchpad/a11y-kit.json', JSON.stringify({
  anelli: (() => {
    const lin = c => (c /= 255) <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
    const Lum = s => { const [r, g, b] = s.match(/\d+/g).map(Number); return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b) }
    return Object.entries(RACCOLTA.anelloContrasto).map(([k, v]) => {
      const [fg, bg] = k.split(' su ')
      const [x, y] = [Lum(fg), Lum(bg)].sort((p, q) => q - p)
      const r = (x + 0.05) / (y + 0.05)
      return { coppia: k, occorrenze: v.n, pagine: v.pagine.size, rapporto: +r.toFixed(2), passa: r >= 3 }
    }).sort((a, b) => b.occorrenze - a.occorrenze)
  })(),
  coppie, nonTesto, suImmagine: RACCOLTA.suImmagine, focus: RACCOLTA.focus, corpi: RACCOLTA.corpi,
  bersagli: { totale: RACCOLTA.bersagli.length, sotto24: piccoli.length,
    inline: piccoli.filter(t => t.inline).length, spaziati: piccoli.filter(t => !t.inline && t.vicino >= 24).length,
    bocciati: bocciati.length, esempi: bocciati.slice(0, 40), campionePiccoli: piccoli.slice(0, 20) },
  saltate: RACCOLTA.saltate, esclusi: RACCOLTA.esclusi,
}, null, 1))
console.log(JSON.stringify({
  coppie: coppie.length, bocciate: coppie.filter(c => !c.aa).length,
  nonTesto: nonTesto.length, nonTestoBocciate: nonTesto.filter(c => !c.aa).length, suImmagine: RACCOLTA.suImmagine,
  bersagli: RACCOLTA.bersagli.length, sotto24: piccoli.length, bocciati: bocciati.length,
  corpi: Object.keys(RACCOLTA.corpi).sort((a, b) => a - b).join(' '),
  saltate: RACCOLTA.saltate.length,
}, null, 1))
