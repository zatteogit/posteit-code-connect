// Struttura verticale di una pagina del kit: i blocchi `main > .content` in
// ordine, con altezza e un'etichetta leggibile, alle larghezze richieste.
//
// E' il controllo 2 del cancello per schermata ("stessi blocchi, stesso ordine")
// piu' il ritmo verticale che serve al controllo 3.
//
// USO: node scratchpad/riconciliazione/struttura-kit.mjs pagina larghezza[,larghezza]
import { readdirSync, existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'

const ROOT = new URL('../..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8183
const NOME = process.argv[2]
const LARG = process.argv[3].split(',').map(Number)

const chrome = () => {
  for (const d of readdirSync('/opt/pw-browsers'))
    for (const c of [join('/opt/pw-browsers', d, 'chrome-linux', 'chrome'),
                     join('/opt/pw-browsers', d, 'chrome-linux', 'headless_shell')])
      if (existsSync(c)) return c
  throw new Error('Chromium non trovato')
}

const riga = readFileSync(join(ROOT, 'scratchpad', 'pagine.tsv'), 'utf8').trim().split('\n')
  .map(r => r.split('\t')).find(([n]) => n === NOME)
if (!riga) throw new Error(`pagina ${NOME} assente da pagine.tsv`)

const slug = `__struttura_${NOME.replace(/[^a-z0-9]/gi, '_')}.html`
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), riga[1], slug], { cwd: ROOT })

const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: chrome(), args: ['--no-sandbox'] })

for (const L of LARG) {
  const pg = await b.newPage({ viewport: { width: L, height: 1000 }, deviceScaleFactor: 1 })
  await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 45000 })
  await pg.evaluate(() => document.querySelectorAll('img').forEach(i => { i.loading = 'eager' }))
  await pg.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 40)) }
    window.scrollTo(0, 0)
  })
  await pg.waitForTimeout(600)
  const dati = await pg.evaluate(() => {
    const main = document.querySelector('main')
    const vis = el => el.getBoundingClientRect().height > 0 || el.offsetParent !== null
    const blocchi = [...main.children].map((el, i) => {
      const r = el.getBoundingClientRect()
      const h = el.querySelector('h1,h2,h3')
      return {
        i, tag: el.tagName.toLowerCase(), cls: el.className || '(nessuna)',
        h: Math.round(r.height * 100) / 100,
        y: Math.round(r.top + window.scrollY),
        titolo: h ? h.textContent.trim().slice(0, 46) : '',
        img: el.querySelectorAll('img').length,
        reso: vis(el)
      }
    })
    return {
      doc: Math.round(document.documentElement.getBoundingClientRect().height),
      main: Math.round(main.getBoundingClientRect().height * 100) / 100,
      imgMain: main.querySelectorAll('img').length,
      imgResi: [...main.querySelectorAll('img')].filter(i => i.getBoundingClientRect().height > 0).length,
      blocchi
    }
  })
  console.log(`\n=== ${NOME} @ ${L} — doc ${dati.doc}, main ${dati.main}, img ${dati.imgResi}/${dati.imgMain} rese ===`)
  for (const b2 of dati.blocchi)
    console.log(`${String(b2.i).padStart(2)}  y=${String(b2.y).padStart(5)}  h=${String(b2.h).padStart(8)}  img=${b2.img}  ${b2.reso ? ' ' : '×'} ${b2.tag}.${b2.cls}  ${b2.titolo}`)
  await pg.close()
}
await b.close(); srv.kill()
