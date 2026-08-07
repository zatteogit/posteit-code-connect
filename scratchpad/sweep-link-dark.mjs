// SWEEP: ogni <a> effettivamente RESO dentro un contenitore .mode-dark, su TUTTE le
// pagine del kit. Serve a decidere se `.mode-dark a { text-decoration: underline }`
// (core.css:232) tocca qualcosa che il kit rende davvero.
//
// La sonda di ieri girava su otto nomi scelti a mano e due NON ESISTEVANO
// (`scheda-concept-b02-base`, `scheda-concept-b05-elenco-np`): il catch le ha
// silenziate e sono uscite come «0 link», che si legge come un dato. Qui le pagine
// si scoprono dal filesystem e i fallimenti si CONTANO e si STAMPANO.
import { readdirSync, existsSync, writeFileSync } from 'node:fs'
import { join, relative } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'

const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8181

function chr() {
  for (const d of readdirSync('/opt/pw-browsers'))
    for (const c of [join('/opt/pw-browsers', d, 'chrome-linux', 'chrome'),
                     join('/opt/pw-browsers', d, 'chrome-linux', 'headless_shell')])
      if (existsSync(c)) return c
}

// tutte le .shtml sotto pages/, scoperte dal filesystem
function pagine(dir, acc = []) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name)
    if (e.isDirectory()) pagine(p, acc)
    else if (e.name.endsWith('.shtml')) acc.push('/' + relative(KIT, p))
  }
  return acc
}

const { chromium } = await import('playwright-core')
const elenco = pagine(join(KIT, 'pages')).sort()
console.log('pagine trovate: ' + elenco.length)

const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: chr(), args: ['--no-sandbox'] })

const nonRisolte = []
const senzaDark = []
const trovati = []
let conDark = 0

for (const url of elenco) {
  const slug = '__sweep_' + url.replace(/[^a-z0-9]/gi, '_') + '.html'
  try {
    execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), url, slug], { cwd: ROOT, stdio: 'pipe' })
  } catch (e) {
    nonRisolte.push([url, String(e.message).split('\n')[0].slice(0, 90)])
    continue
  }
  let visto = false
  for (const larghezza of [1200, 375]) {
    const pg = await b.newPage({ viewport: { width: larghezza, height: 1000 } })
    try {
      await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 20000 })
    } catch { await pg.close(); continue }
    const r = await pg.evaluate(() => {
      const dark = Array.from(document.querySelectorAll('.mode-dark'))
      if (!dark.length) return { nDark: 0, link: [] }
      const link = []
      for (const a of Array.from(document.querySelectorAll('.mode-dark a'))) {
        const rb = a.getBoundingClientRect()
        if (!rb.width || !rb.height) continue            // il kit non lo rende
        const c = getComputedStyle(a)
        const classi = (a.className || '').trim()
        link.push({
          classi: classi || '(nessuna)',
          bottone: /\bbtn\b/.test(classi),
          breadcrumb: !!a.closest('.breadcrumb'),
          antenatoDark: (a.closest('.mode-dark').className || '').slice(0, 44),
          testo: a.textContent.trim().replace(/\s+/g, ' ').slice(0, 26),
          colore: c.color,
          deco: c.textDecorationLine
        })
      }
      return { nDark: dark.length, link }
    })
    await pg.close()
    if (r.nDark) {
      visto = true
      for (const l of r.link) trovati.push({ pagina: url, larghezza, ...l })
    }
  }
  if (!visto) senzaDark.push(url)
  else conDark++
}

await b.close(); srv.kill()

console.log('\n================ ESITO ================')
console.log('pagine con almeno un .mode-dark reso : ' + conDark)
console.log('pagine senza nessun .mode-dark       : ' + senzaDark.length)
console.log('PAGINE NON RISOLTE (include rotti)   : ' + nonRisolte.length)
nonRisolte.forEach(([u, m]) => console.log('   ✗ ' + u + '  — ' + m))

// classificazione: quello che conta e' il link NUDO, cioe' ne bottone ne breadcrumb
const nudi = trovati.filter(l => !l.bottone && !l.breadcrumb)
const perFirma = new Map()
for (const l of trovati) {
  const k = [l.bottone ? 'BTN' : l.breadcrumb ? 'BREADCRUMB' : 'NUDO', l.classi, l.colore, l.deco].join(' | ')
  if (!perFirma.has(k)) perFirma.set(k, { k, n: 0, pagine: new Set(), esempio: l.testo })
  const v = perFirma.get(k); v.n++; v.pagine.add(l.pagina)
}
console.log('\nlink resi dentro .mode-dark: ' + trovati.length + '  (di cui NUDI: ' + nudi.length + ')')
console.log('\n-- per firma --')
for (const v of [...perFirma.values()].sort((a, b) => b.n - a.n))
  console.log('  ' + String(v.n).padStart(4) + '×  ' + v.k + '   [' + v.pagine.size + ' pagine]  es. «' + v.esempio + '»')

if (nudi.length) {
  console.log('\n-- LINK NUDI, uno per uno --')
  for (const l of nudi) console.log('  ' + l.pagina + ' @' + l.larghezza + '  ' + JSON.stringify(l))
} else {
  console.log('\n-- NESSUN LINK NUDO su fondo scuro in tutto il kit --')
}

writeFileSync(join(ROOT, 'scratchpad', 'sweep-link-dark.json'),
  JSON.stringify({ pagine: elenco.length, conDark, senzaDark, nonRisolte, trovati }, null, 1))
