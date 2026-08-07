// Le spaziature verticali fra testi: quanto spazio c'è DAVVERO fra due blocchi,
// e quale numero va messo nell'`itemSpacing` di Figma.
//
// PERCHÉ ESISTE. Il kit spazia i testi con `margin`, Figma non ha margini: ha
// `gap` e `padding`. La traduzione sembra ovvia — «margin-bottom 16 ⇒ gap 16» —
// e sbaglia per tre ragioni indipendenti, tutte e tre silenziose:
//
//   1. I MARGINI COLLASSANO. Fra un `h2{margin-bottom:16}` e un `p{margin-top:8}`
//      il browser rende **16**, non 24. Leggere una delle due dichiarazioni dà un
//      numero plausibile e sbagliato, e leggerle entrambe e sommarle è peggio.
//   2. IL MARGINE DIPENDE DALL'ANTENATO. In `core.css` ci sono 389 regole con
//      margini verticali, e le stesse etichette compaiono qualificate per
//      contesto: `#content-abstract h1`, `.main-pills .h2`,
//      `.main-pills.main-pills-lead p`, `.content-cart h1`. Non esiste «il
//      margine dell'h2»: esiste il margine dell'h2 *lì*.
//   3. IL PRIMO E L'ULTIMO NON CONTANO. I kit azzerano `:first-child{margin-top}`
//      e `:last-child{margin-bottom}`. Un numero preso dalla dichiarazione è
//      giusto in mezzo e falso agli estremi.
//
// La contromisura è la stessa di tutto il resto del cancello: **non si legge il
// CSS, si misura il DOM renderizzato**. La distanza fra il *bordo inferiore* del
// border box di A e il *bordo superiore* di B è già il margine collassato, già
// contestuale, già corretta agli estremi — ed è esattamente ciò che va scritto
// in `itemSpacing`. Il browser ha fatto il calcolo difficile; il nostro lavoro è
// leggerne il risultato invece di rifarlo.
//
// ⚠ E LA COSA CHE *NON* È UN PROBLEMA, che è utile sapere per non andarla a
// cercare: l'interlinea. In CSS il `line-height` sta DENTRO la line box, e in
// Figma il `lineHeight` sta dentro la scatola del TEXT allo stesso modo — mezza
// interlinea sopra e mezza sotto. Quindi, a `lineHeight` uguale, il divario fra
// due scatole È il margine e non c'è niente da compensare. Censito il 06/08:
// **58 stili di testo, zero con lineHeight AUTO o PERCENT**, tutti in PIXELS e
// 55 su 58 legati a variabile. Se un giorno comparisse un AUTO, quella famiglia
// avrebbe divari sbagliati ovunque *con l'itemSpacing giusto*, ed è il primo
// posto dove guardare.
//
// USO
//   node tools/gate/spaziature.mjs                       (le pagine di default)
//   node tools/gate/spaziature.mjs /pages/posteit/home.shtml [altra…]
//     → scrive scratchpad/gate/spaziature.json e stampa il riepilogo
import { readdirSync, existsSync, writeFileSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'

const ROOT = new URL('..', import.meta.url).pathname.replace(/\/tools\/$/, '/')
const KIT = join(ROOT, 'kit_posteit_current')
const DUMPS = join(ROOT, 'scratchpad', 'gate')
const PORTA = 8099
const LARGHEZZE = [375, 768, 992, 1200]

// Pagine di produzione varie per contesto: hero, schede, area privata, form.
const DEFAULT = [
  '/pages/posteit/home.shtml',
  '/pages/posteit/scheda-default.shtml',
  '/pages/posteit/approfondimento.shtml',
  '/pages/posteit-area/private/myposte/bacheca.shtml',
  '/pages/posteit-area/form-generic/form-01.shtml',
]
const PAGINE = process.argv.slice(2).length ? process.argv.slice(2) : DEFAULT

function trovaChromium() {
  for (const d of readdirSync('/opt/pw-browsers')) {
    for (const c of [join('/opt/pw-browsers', d, 'chrome-linux', 'chrome'), join('/opt/pw-browsers', d, 'chrome-linux', 'headless_shell')]) {
      if (existsSync(c)) return c
    }
  }
  throw new Error('Chromium di Playwright non trovato sotto /opt/pw-browsers')
}
const slug = p => '__spaz_' + p.replace(/^\//, '').replace(/[/\\]/g, '_').replace(/\.shtml$/, '') + '.html'

// ─────────────────────────────────────────────────────────────────────────────
// LA SONDA. Gira nel browser.
//
// Si guardano le COPPIE DI FRATELLI ADIACENTI in cui almeno uno porta testo, e
// per ognuna si registra il divario reso. Il «ruolo» di un elemento è il suo tag
// più le classi che ne decidono la tipografia — è ciò che permette di dire «fra
// un titolo e un paragrafo, dentro una card, ci sono 8» invece di elencare nodi.
const SONDA = () => {
  const px = v => Math.round(parseFloat(v) * 100) / 100 || 0
  const testuale = n => {
    if (!n.firstChild) return false
    for (const c of n.childNodes) if (c.nodeType === 3 && c.textContent.trim()) return true
    return false
  }
  // Il contesto è il primo antenato che porta una classe "di composizione": è
  // quello che in Figma diventerà il contenitore con l'itemSpacing.
  const contestoDi = n => {
    let x = n.parentElement, salti = 0
    while (x && salti++ < 6) {
      const cl = (x.className && x.className.baseVal !== undefined ? x.className.baseVal : x.className) || ''
      const c = String(cl).trim().split(/\s+/).filter(Boolean)
        .filter(k => !/^(col|row|container|clearfix|mt|mb|pt|pb|ml|mr|p|m)-/.test(k) && !/^(hidden|visible)-/.test(k))
      if (c.length) return c.slice(0, 3).join('.')
      x = x.parentElement
    }
    return '(nessuno)'
  }
  const ruoloDi = n => {
    const cl = String((n.className && n.className.baseVal !== undefined ? n.className.baseVal : n.className) || '')
    const tipo = cl.trim().split(/\s+/).filter(k => /^h[1-6]$|^lead$|^display|^text-|^subtitle|^title/.test(k))
    return n.tagName.toLowerCase() + (tipo.length ? '.' + tipo[0] : '')
  }

  const out = []
  for (const genitore of document.querySelectorAll('body *')) {
    const figli = Array.from(genitore.children).filter(c => {
      const s = getComputedStyle(c)
      if (s.display === 'none' || s.position === 'absolute' || s.position === 'fixed' || s.float !== 'none') return false
      const b = c.getBoundingClientRect()
      return b.height > 0 && b.width > 0
    })
    if (figli.length < 2) continue
    for (let i = 0; i + 1 < figli.length; i++) {
      const a = figli[i], b = figli[i + 1]
      if (!testuale(a) && !testuale(b)) continue
      const ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect()
      // ⚠ Se non sono impilati (stessa riga, inline-block affiancati) il divario
      // verticale non vuol dire niente: si scarta invece di registrare uno zero
      // che sembra «nessuno spazio».
      if (rb.top < ra.bottom - 0.5) continue
      const sa = getComputedStyle(a), sb = getComputedStyle(b)
      out.push({
        contesto: contestoDi(a),
        coppia: ruoloDi(a) + ' → ' + ruoloDi(b),
        divario: Math.round((rb.top - ra.bottom) * 100) / 100,
        // le dichiarazioni, SOLO per mostrare il collasso: non sono il dato
        mbA: px(sa.marginBottom), mtB: px(sb.marginTop),
        lhA: px(sa.lineHeight), lhB: px(sb.lineHeight),
        fsA: px(sa.fontSize), fsB: px(sb.fontSize),
      })
    }
  }
  return out
}

// ─────────────────────────────────────────────────────────────────────────────
const fatte = []
for (const p of PAGINE) {
  const abs = join(KIT, p.replace(/^\//, ''))
  if (!existsSync(abs)) { console.error(`pagina inesistente: ${p}`); continue }
  const out = slug(p)
  execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), p, out], { cwd: ROOT })
  fatte.push({ sorgente: p, file: out })
}
if (!fatte.length) { console.error('nessuna pagina da misurare'); process.exit(2) }

const { chromium } = await import('playwright-core')
const server = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 700))
const browser = await chromium.launch({ executablePath: trovaChromium() })

const misure = []
try {
  for (const larghezza of LARGHEZZE) {
    const ctx = await browser.newContext({ viewport: { width: larghezza, height: 2000 } })
    const page = await ctx.newPage()
    for (const f of fatte) {
      await page.goto(`http://127.0.0.1:${PORTA}/${f.file}`, { waitUntil: 'load' })
      const r = await page.evaluate(SONDA)
      for (const x of r) misure.push({ ...x, pagina: f.sorgente, larghezza })
    }
    await ctx.close()
  }
} finally {
  await browser.close(); server.kill()
}

mkdirSync(DUMPS, { recursive: true })
writeFileSync(join(DUMPS, 'spaziature.json'), JSON.stringify({ pagine: PAGINE, larghezze: LARGHEZZE, misure }, null, 0))

// ─────────────────────────────────────────────────────────────────────────────
// IL RIEPILOGO. La domanda che interessa non è «quanti divari ci sono» ma
// **quanti valori DISTINTI**: se sono pochi, diventano token e la traduzione è
// finita; se sono tanti, vuol dire che il contesto conta più di quanto speravamo.
const perValore = new Map()
for (const m of misure) {
  const k = m.divario
  if (!perValore.has(k)) perValore.set(k, 0)
  perValore.set(k, perValore.get(k) + 1)
}
console.log(`\nSPAZIATURE FRA TESTI — ${misure.length} coppie misurate su ${PAGINE.length} pagine × ${LARGHEZZE.length} larghezze\n`)
console.log(`  Il divario e' la distanza RESA fra i border box: margini gia' collassati,`)
console.log(`  gia' contestuali, gia' corretti al primo e all'ultimo figlio. E' il numero`)
console.log(`  che va nell'itemSpacing di Figma.\n`)
console.log(`  valori distinti: ${perValore.size}\n`)
for (const [v, n] of [...perValore].sort((a, b) => b[1] - a[1]).slice(0, 20)) {
  console.log(`   ${String(v).padStart(8)} px  ×${String(n).padStart(5)}`)
}

// Il collasso, contato: quante coppie rendono un divario DIVERSO dalla somma
// delle due dichiarazioni. E' la misura di quanto sarebbe costato leggere il CSS.
const sommaSbagliata = misure.filter(m => Math.abs(m.divario - (m.mbA + m.mtB)) > 0.5)
console.log(`\n  coppie in cui divario != margin-bottom + margin-top: ${sommaSbagliata.length}/${misure.length}`)
console.log(`  (cioe' quante volte sommare le dichiarazioni avrebbe dato il numero sbagliato)`)

// Lo stesso ruolo con divari diversi secondo il contesto: e' la conferma
// misurata che il numero non appartiene al testo ma al contenitore.
const perCoppia = new Map()
for (const m of misure) {
  if (!perCoppia.has(m.coppia)) perCoppia.set(m.coppia, new Map())
  const c = perCoppia.get(m.coppia)
  c.set(m.divario, (c.get(m.divario) || 0) + 1)
}
const contestuali = [...perCoppia].filter(([, v]) => v.size > 1).sort((a, b) => b[1].size - a[1].size)
console.log(`\n  coppie di ruoli che rendono PIU' di un divario (il numero dipende dal contesto): ${contestuali.length}/${perCoppia.size}\n`)
for (const [k, v] of contestuali.slice(0, 12)) {
  console.log(`   ${k.padEnd(30)} ${[...v.keys()].sort((a, b) => a - b).join(' · ')}`)
}
console.log(`\n  scritto in scratchpad/gate/spaziature.json`)
