// L'INVENTARIO DEI TEMPI E DELLE CURVE DEL KIT — per verificare i 61 token motion.
//
// PERCHE' ESISTE. I 61 token motion sono stati creati senza descrizione, quindi
// nessuna delle loro rampe e' falsificabile contro il kit. Un grep sulle
// shorthand non basta (`animation: 4s ease-out 0s 1 fadeIn` ha due tempi e il
// secondo e' il delay), quindi si legge il CSSOM, che le espande da se'.
//
// ⚠ Il CSSOM dice cosa e' DICHIARATO, non cosa il kit RENDE: una `transition`
// senza uno stato d'arrivo non anima niente. Per questo ogni valore porta il
// suo selettore e il foglio, e la colonna «morta» si decide leggendo.
//
// USO   node scratchpad/sonda-motion.mjs [--pagine=home,cerca-spedizioni,...]
//       -> scratchpad/motion-kit.json
import { readFileSync, writeFileSync } from 'node:fs'
import { execFileSync, spawn } from 'node:child_process'
import { preparaPagina } from '/home/user/posteit-code-connect/tools/gate/eager.mjs'
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs'
const ROOT = '/home/user/posteit-code-connect/'
const arg = (k, d) => (process.argv.find(a => a.startsWith(`--${k}=`)) || `=${d}`).split('=').slice(1).join('=')
const SOLO = arg('pagine', 'home,cerca-spedizioni,glossario,vol-01,menu').split(',').filter(Boolean)
const pagine = readFileSync(ROOT + 'scratchpad/pagine.tsv', 'utf8').trim().split('\n')
  .map(r => r.split('\t')).filter(([n]) => SOLO.includes(n))

const RACCOGLI = () => {
  const out = []
  const foglio = s => { try { return (s.href || 'inline').split('/').slice(-1)[0] } catch { return 'cross-origin' } }
  const camminaRegole = (regole, sh, media) => {
    for (const r of regole) {
      // ⚠ si discrimina su selectorText, non su `cssRules`: in Chromium anche
      // una CSSStyleRule ha `cssRules` (vuota, per il CSS annidato).
      if (r.selectorText !== undefined) {
        const st = r.style
        const campi = ['transitionDuration','transitionTimingFunction','transitionDelay','transitionProperty',
                       'animationDuration','animationTimingFunction','animationDelay','animationName',
                       'animationIterationCount']
        const v = {}; let qualcosa = false
        for (const c of campi) { const x = st[c]; if (x) { v[c] = x; qualcosa = true } }
        if (qualcosa) out.push({ sh, media, sel: r.selectorText.slice(0, 160), ...v })
      } else if (r.cssRules) {
        camminaRegole(r.cssRules, sh, r.conditionText || r.media?.mediaText || media)
      }
    }
  }
  for (const s of document.styleSheets) {
    let regole; try { regole = s.cssRules } catch { continue }
    if (regole) camminaRegole(regole, foglio(s), '')
  }
  return out
}

const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', '8259'], { cwd: ROOT + 'kit_posteit_current', stdio: 'ignore' })
await new Promise(r => setTimeout(r, 900))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
const tutte = []
for (const [nome, path] of pagine) {
  const slug = `__mot_${nome.replace(/[^a-z0-9]/gi, '_')}.html`
  execFileSync('python3', [ROOT + 'tools/ssi_inline.py', path, slug], { cwd: ROOT })
  const pg = await b.newPage({ viewport: { width: 1334, height: 1000 }, deviceScaleFactor: 1 })
  await preparaPagina(pg)
  await pg.goto(`http://127.0.0.1:8259/${slug}`, { waitUntil: 'networkidle', timeout: 45000 })
  const r = await pg.evaluate(RACCOGLI)
  r.forEach(x => tutte.push({ pagina: nome, ...x }))
  await pg.close()
}
await b.close(); srv.kill()

// deduplica: la stessa regola compare su ogni pagina che carica quel foglio
const chiave = r => [r.sh, r.media, r.sel, r.transitionDuration, r.transitionTimingFunction,
  r.transitionDelay, r.animationDuration, r.animationTimingFunction, r.animationDelay, r.animationName].join('|')
const uniche = [...new Map(tutte.map(r => [chiave(r), r])).values()]
writeFileSync(ROOT + 'scratchpad/motion-kit.json', JSON.stringify({ n: uniche.length, regole: uniche }, null, 1))

// riepilogo per valore
const conta = (campo, filtro) => {
  const m = new Map()
  for (const r of uniche) { if (!r[campo]) continue
    for (const v of r[campo].split(',').map(x => x.trim())) {
      if (filtro && !filtro(v, r)) continue
      const e = m.get(v) || { n: 0, fogli: new Set(), sel: [] }
      e.n++; e.fogli.add(r.sh); if (e.sel.length < 4) e.sel.push(r.sh + ' ' + r.sel.slice(0, 60)); m.set(v, e) } }
  return [...m.entries()].sort((a, b) => b[1].n - a[1].n)
    .map(([v, e]) => ({ v, n: e.n, fogli: [...e.fogli].join(' '), sel: e.sel }))
}
const stampa = (t, righe) => { console.log('\n== ' + t)
  righe.forEach(r => console.log(`  ${String(r.v).padEnd(28)} ${String(r.n).padStart(4)}  ${r.fogli}`)) }
stampa('transition-duration', conta('transitionDuration', v => v !== '0s'))
stampa('transition-timing-function', conta('transitionTimingFunction', (v, r) => r.transitionDuration && r.transitionDuration !== '0s'))
stampa('animation-duration', conta('animationDuration', v => v !== '0s'))
stampa('animation-timing-function', conta('animationTimingFunction', (v, r) => r.animationDuration && r.animationDuration !== '0s'))
stampa('animation-delay', conta('animationDelay', v => v !== '0s'))
console.log('\nregole totali con transizione o animazione: ' + uniche.length)
