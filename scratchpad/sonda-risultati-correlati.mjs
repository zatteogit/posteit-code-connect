// Blocco 3 di `cerca-risultati` («Risultati Correlati»): le righe della
// `.row-space`, una per una, alle quattro bande — con margini, `<picture>` e
// composizione del testo, che sono i tre discriminanti dei residui aperti.
// Protocollo del progetto: loading=eager PRIMA del parse, nessuno scroll.
import { readdirSync, existsSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { INIT_EAGER, attendiImmagini } from '../tools/gate/eager.mjs'

const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const arg = (k, d) => (process.argv.find(a => a.startsWith(`--${k}=`)) || `=${d}`).split('=').slice(1).join('=')
const PORTA = Number(arg('porta', 8297))
const PAGINA = arg('pagina', 'cerca-risultati')
const LARG = arg('larghezze', '414,768,1024,1200').split(',').map(Number)

const chrome = () => {
  for (const d of readdirSync('/opt/pw-browsers'))
    for (const c of [join('/opt/pw-browsers', d, 'chrome-linux', 'chrome'),
                     join('/opt/pw-browsers', d, 'chrome-linux', 'headless_shell')])
      if (existsSync(c)) return c
  throw new Error('Chromium non trovato')
}
const righe = readFileSync(join(ROOT, 'scratchpad', 'pagine.tsv'), 'utf8').trim().split('\n').map(r => r.split('\t'))
const riga = righe.find(([n]) => n === PAGINA)
if (!riga) throw new Error(`${PAGINA} assente da pagine.tsv`)
const slug = `__rc_${PAGINA}.html`
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), riga[1], slug], { cwd: ROOT })

const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: chrome(), args: ['--no-sandbox'] })
const esito = {}
const avvisi = []
for (const L of LARG) {
  const pg = await b.newPage({ viewport: { width: L, height: 1000 }, deviceScaleFactor: 1 })
  await pg.addInitScript(INIT_EAGER)
  await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 45000 })
  await attendiImmagini(pg)
  esito[L] = await pg.evaluate(() => {
    const r2 = n => Math.round(n * 100) / 100
    const g = e => getComputedStyle(e)
    const lati = s => [s.marginTop, s.marginRight, s.marginBottom, s.marginLeft].map(v => parseFloat(v) || 0).join('/')
    const pad = s => [s.paddingTop, s.paddingRight, s.paddingBottom, s.paddingLeft].map(v => parseFloat(v) || 0).join('/')
    const box = e => { const r = e.getBoundingClientRect(); return { x: r2(r.x), y: r2(r.y + scrollY), w: r2(r.width), h: r2(r.height) } }

    const blocchi = [...document.querySelectorAll('main > .content')]
    // il blocco 3 e' quello che contiene il titolo «Risultati Correlati»
    const b3 = blocchi.find(b => /Risultati Correlati/i.test(b.textContent || '')) || blocchi[2]
    let riga = b3.querySelector('.row-space') || b3.querySelector('.row')
    // ⚠ la `.row-space` di questa pagina avvolge tutto in un solo `col-sm-12`:
    // le righe vere sono le `.row` annidate dentro. Si scende finche' il
    // contenitore ha un figlio solo — altrimenti si misura l'involucro e si
    // conclude «una riga», che e' la forma piu' facile di censimento cieco.
    while (riga.children.length === 1) riga = riga.children[0]
    const celle = [...riga.children].map(c => {
      const s = g(c)
      const dentro = c.firstElementChild
      const sd = dentro ? g(dentro) : null
      return {
        cls: String(c.className).trim().slice(0, 70), ...box(c),
        mar: lati(s), pad: pad(s),
        figlio: dentro ? { tag: dentro.tagName.toLowerCase(), cls: String(dentro.className).trim().slice(0, 60),
                           ...box(dentro), mar: lati(sd), pad: pad(sd) } : null,
        picture: c.querySelectorAll('picture, img').length,
        listCheck: c.querySelectorAll('.list-check li').length,
        bottoni: [...c.querySelectorAll('.btn')].map(x => `${String(x.className).trim().slice(0, 46)} h=${r2(x.getBoundingClientRect().height)}`),
        titoli: [...c.querySelectorAll('h1,h2,h3,h4,.h1,.h2,.h3')].map(x => {
          const t = g(x); return `${x.tagName.toLowerCase()}.${String(x.className).trim().slice(0,20)} ${parseFloat(t.fontSize)}/${parseFloat(t.lineHeight)} h=${r2(x.getBoundingClientRect().height)}`
        })
      }
    })
    return {
      blocchi: blocchi.map(x => ({ cls: String(x.className).trim().slice(0, 70), ...box(x), mar: lati(g(x)) })),
      b3: { ...box(b3), mar: lati(g(b3)), pad: pad(g(b3)) },
      riga: { cls: String(riga.className).trim(), ...box(riga), mar: lati(g(riga)) },
      celle
    }
  })
  if (!esito[L].celle.length) avvisi.push(`${L}: nessuna cella nel blocco 3`)
  await pg.close()
}
await b.close(); srv.kill()
writeFileSync(join(ROOT, 'scratchpad', `risultati-correlati-${PAGINA}.json`), JSON.stringify(esito, null, 1))
for (const L of LARG) {
  const e = esito[L]
  console.log(`\n=== ${L} ===`)
  console.log('  blocchi: ' + e.blocchi.map(x => `${r(x.h)}(m ${x.mar})`).join('  '))
  console.log(`  b3 h=${e.b3.h} m=${e.b3.mar} p=${e.b3.pad} · riga «${e.riga.cls}» h=${e.riga.h} m=${e.riga.mar}`)
  e.celle.forEach((c, i) => {
    console.log(`   [${i + 1}] ${c.cls}  h=${c.h} w=${c.w} m=${c.mar} p=${c.pad}  img=${c.picture} listCheck=${c.listCheck}`)
    if (c.figlio) console.log(`        figlio ${c.figlio.tag}.${c.figlio.cls} h=${c.figlio.h} w=${c.figlio.w} m=${c.figlio.mar} p=${c.figlio.pad}`)
    if (c.titoli.length) console.log(`        titoli: ${c.titoli.join(' | ')}`)
    if (c.bottoni.length) console.log(`        btn: ${c.bottoni.join(' | ')}`)
  })
}
function r(x) { return x }
if (avvisi.length) { console.log(`\n⚠ AVVISI (${avvisi.length}):`); for (const a of avvisi) console.log('  ' + a) }
