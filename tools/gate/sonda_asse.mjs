// LA SONDA DELL'ASSE: una famiglia alla volta, ai quattro breakpoint, e la
// domanda e' una sola — *questo* elemento del kit cambia con la larghezza?
//
// PERCHÉ ESISTE, e perché non basta `scatti.mjs`. Quello misura tutte le
// famiglie ancorate a quattro larghezze e dice DOVE il kit scatta. Serve a
// scegliere le partizioni. Questo serve al passo dopo: quando si sta per
// TOGLIERE un asse a una famiglia, il numero da guardare non e' piu' la firma
// aggregata ma la geometria dell'elemento, dimensione assoluta COMPRESA.
//
// ⚠ IL DIFETTO CHE HA RESO NECESSARIO QUESTO FILE. Il test d'inerzia che ho
// usato per proporre le rimozioni ignorava la DIMENSIONE ASSOLUTA di proposito:
// nelle famiglie che stanno affiancate in un set, le varianti hanno misure
// diverse per ragioni di impaginazione del set e non di resa, e confrontarle
// avrebbe dato differenze finte ovunque. La regola e' giusta per una card e
// FALSA per un pallino di carosello, dove la dimensione *e'* tutto il rendering.
// Escludere una proprieta' dal confronto e' sempre una scelta valida in un
// dominio e cieca in un altro: dichiararla non basta, va ricontrollata sul caso.
//
// USO
//   node tools/gate/sonda_asse.mjs '<pagina>' '<selettore>' [altro-selettore …]
import { readdirSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'

const ROOT = new URL('..', import.meta.url).pathname.replace(/\/tools\/$/, '/')
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8097
const LARGHEZZE = [375, 768, 992, 1200]

const [pagina, ...selettori] = process.argv.slice(2)
if (!pagina || !selettori.length) { console.error("uso: sonda_asse.mjs '<pagina>' '<sel>' […]"); process.exit(2) }

// ⚠ IL BINARIO NON STA SEMPRE NELLO STESSO POSTO, e cercarlo in un percorso
// solo rende lo strumento eseguibile su una macchina sola. `/opt/pw-browsers`
// e' il percorso del container; su macOS Playwright scarica in
// `~/Library/Caches/ms-playwright`, su Linux in `~/.cache/ms-playwright`, e i
// nomi delle cartelle interne cambiano col sistema (`chrome-linux`,
// `chrome-mac`, e la variante `headless_shell` che ha un albero proprio).
// Guardo in tutte, e se non trovo niente dico DOVE ho guardato: un «non
// trovato» senza l'elenco dei percorsi provati costa piu' tempo dell'errore.
function trovaChromium() {
  const radici = [
    '/opt/pw-browsers',
    join(process.env.HOME || '', 'Library/Caches/ms-playwright'),
    join(process.env.HOME || '', '.cache/ms-playwright'),
  ].filter((r) => r && existsSync(r))
  const sotto = [
    ['chrome-linux', 'chrome'],
    ['chrome-linux', 'headless_shell'],
    ['chrome-mac', 'Chromium.app/Contents/MacOS/Chromium'],
    ['chrome-headless-shell-mac-arm64', 'chrome-headless-shell'],
    ['chrome-headless-shell-mac-x64', 'chrome-headless-shell'],
    ['chrome-headless-shell-linux64', 'chrome-headless-shell'],
  ]
  for (const radice of radici) {
    for (const d of readdirSync(radice)) {
      for (const [cartella, binario] of sotto) {
        const c = join(radice, d, cartella, binario)
        if (existsSync(c)) return c
      }
    }
  }
  throw new Error('Chromium di Playwright non trovato. Cercato sotto: ' + radici.join(', '))
}

// Si misurano TUTTI gli esemplari, non il primo: dentro una stessa pagina lo
// stesso selettore puo' rendere in due modi (il pallino attivo del carosello
// accanto agli spenti), e prendere il primo nasconde proprio l'asse che si sta
// cercando di giudicare.
const SONDA = (sel) => {
  const px = v => { const n = parseFloat(v); return Number.isFinite(n) ? Math.round(n * 100) / 100 : 0 }
  const col = v => {
    if (!v || v === 'transparent' || /rgba\(0, 0, 0, 0\)/.test(v)) return null
    const m = /rgba?\(([^)]+)\)/.exec(v); if (!m) return v
    const p = m[1].split(',').map(x => parseFloat(x))
    const h = n => Math.round(n).toString(16).padStart(2, '0')
    return '#' + h(p[0]) + h(p[1]) + h(p[2]) + (p[3] !== undefined && p[3] < 1 ? '/' + p[3] : '')
  }
  const raggio = (s, b) => ['TopLeft', 'TopRight', 'BottomRight', 'BottomLeft'].map(a => {
    const v = s['border' + a + 'Radius']
    // ⚠ un raggio in percentuale non e' un raggio in pixel
    if (typeof v === 'string' && v.includes('%')) return Math.round(parseFloat(v) / 100 * b.width * 100) / 100
    return px(v)
  })
  return Array.from(document.querySelectorAll(sel)).map(n => {
    const s = getComputedStyle(n), b = n.getBoundingClientRect()
    if (!b.width && !b.height) return null
    const pre = getComputedStyle(n, '::before'), post = getComputedStyle(n, '::after')
    const pseudo = p => (p.content === 'none' || !p.content) ? null
      : [px(p.width), px(p.height), col(p.backgroundColor), raggio(p, { width: px(p.width) }).join('/')].join(' ')
    return {
      cls: n.className && n.className.baseVal !== undefined ? n.className.baseVal : String(n.className || ''),
      w: Math.round(b.width * 100) / 100, h: Math.round(b.height * 100) / 100,
      pad: [s.paddingTop, s.paddingRight, s.paddingBottom, s.paddingLeft].map(px).join('/'),
      mar: [s.marginTop, s.marginRight, s.marginBottom, s.marginLeft].map(px).join('/'),
      raggio: raggio(s, b).join('/'),
      sfondo: col(s.backgroundColor),
      // ⚠ IL BORDO SI GUARDA SU QUATTRO LATI, NON SU DUE. Fino al 06/08 la
      // condizione era `px(borderTopWidth) || px(borderLeftWidth)`: un bordo che
      // esiste SOLO SOTTO usciva come `null`, cioè come «nessun bordo». Non è un
      // caso di bordo: in questo kit la sottolineatura è LA forma dell'input —
      // ogni `.form-control` è `border-bottom: 1px solid #909194` e niente
      // altro — quindi la sonda che serve a smentire a mano una riga di rapporto
      // rispondeva «nessun bordo» su tutta la famiglia dei campi. Ed è la forma
      // d'errore peggiore: una risposta pulita, plausibile e più piccola del vero.
      // Il colore si legge PER LATO e solo dove lo spessore non è zero: il colore
      // di un lato spento è rumore che il browser riporta comunque.
      bordo: (() => {
        const w = [s.borderTopWidth, s.borderRightWidth, s.borderBottomWidth, s.borderLeftWidth].map(px)
        if (!w.some(Boolean)) return null
        const c = [s.borderTopColor, s.borderRightColor, s.borderBottomColor, s.borderLeftColor].map(col)
        const vivi = [...new Set(w.map((x, i) => x ? c[i] : null).filter(Boolean))]
        return w.join('/') + ' ' + (vivi.length <= 1 ? (vivi[0] || '-') : vivi.join('|'))
      })(),
      testo: [s.fontSize, s.lineHeight, s.fontWeight].map(x => px(x) || x).join('/'),
      colore: col(s.color),
      display: s.display + ' ' + s.flexDirection,
      before: pseudo(pre), after: pseudo(post),
    }
  }).filter(Boolean)
}

const slugFile = '__gate_asse.html'
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), pagina, slugFile], { cwd: ROOT })

const { chromium } = await import('playwright-core')
const server = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 700))
const browser = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
const risultati = {}
try {
  for (const L of LARGHEZZE) {
    const page = await browser.newPage({ viewport: { width: L, height: 900 } })
    await page.goto(`http://localhost:${PORTA}/${slugFile}`, { waitUntil: 'networkidle' })
    for (const sel of selettori) {
      (risultati[sel] ||= {})[L] = await page.evaluate(SONDA, sel)
    }
    await page.close()
  }
} finally { await browser.close(); server.kill() }

for (const sel of selettori) {
  console.log(`\n═══ ${sel}   —   ${pagina}\n`)
  const perL = risultati[sel]
  const n = Math.max(...LARGHEZZE.map(L => (perL[L] || []).length))
  if (!n) { console.log('  nessun esemplare reso a nessuna larghezza\n'); continue }
  console.log(`  esemplari resi: ` + LARGHEZZE.map(L => `${L}→${(perL[L] || []).length}`).join('  ') + '\n')
  const campi = ['w', 'h', 'pad', 'mar', 'raggio', 'sfondo', 'bordo', 'testo', 'colore', 'display', 'before', 'after']
  for (let i = 0; i < n; i++) {
    const riga = LARGHEZZE.map(L => (perL[L] || [])[i])
    if (!riga.some(Boolean)) continue
    const cls = (riga.find(Boolean) || {}).cls
    console.log(`  [${i}] ${cls}`)
    for (const c of campi) {
      const v = riga.map(r => r ? String(r[c]) : '—')
      const uguali = v.every(x => x === v[0])
      // La riga che NON cambia e' la prova che serve: si stampa comunque, ma
      // marcata, perche' «tutto uguale» e' il risultato che autorizza a togliere
      // l'asse e va potuto leggere a colpo d'occhio.
      console.log(`      ${uguali ? ' ' : '▲'} ${c.padEnd(8)} ` + v.map(x => x.padEnd(22)).join(''))
    }
    console.log('')
  }
}
