// Le DUE GUARDIE DI FORMA del ciclo pagine, lato kit — e sono l'unica parte del
// cancello che si calcola SENZA il kit dall'altro lato:
//
//   a) stesso numero di blocchi `<main> > .content` alle quattro bande;
//   b) stesso numero di <img> dentro `main` alle quattro bande.
//
// (b) vale perché nel kit `<picture><source media>` scambia la SORGENTE, non
// aggiunge o toglie elementi: quattro frame della stessa pagina che non
// contengono lo stesso numero di immagini non sono la stessa pagina. Il
// confronto assoluto kit-contro-Figma invece NON vale — nel kit le `ico-*.png`
// sono <img>, in Figma sono istanze vettoriali della library remota.
//
// Costa una corsa del browser e nessuno screenshot, quindi si può rifare sempre.
// USO: node tools/gate/misura_forma.mjs [--out=FILE] [--larghezze=414,768,1024,1334]
import { readdirSync, existsSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'

const ROOT = new URL('../..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current'), PORTA = 8178
const arg = (k, d) => (process.argv.find(a => a.startsWith(`--${k}=`)) || `=${d}`).split('=').slice(1).join('=')
// fuori da `kit-render/`, che è ignorata: questo è una MISURA, non uno scatto
const OUT = arg('out', join(ROOT, 'scratchpad', 'kit-forma.json'))
const LARG = arg('larghezze', '414,768,1024,1334').split(',').map(Number)
const chrome = () => { for (const d of readdirSync('/opt/pw-browsers')) for (const c of [join('/opt/pw-browsers', d, 'chrome-linux', 'chrome'), join('/opt/pw-browsers', d, 'chrome-linux', 'headless_shell')]) if (existsSync(c)) return c }

const pagine = readFileSync(join(ROOT, 'scratchpad', 'pagine.tsv'), 'utf8').trim().split('\n').map(r => r.split('\t'))
const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: chrome(), args: ['--no-sandbox'] })
const out = {}
for (const [nome, path] of pagine) {
  const slug = `__forma_${nome.replace(/[^a-z0-9]/gi, '_')}.html`
  execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), path, slug], { cwd: ROOT })
  out[nome] = {}
  for (const L of LARG) {
    const pg = await b.newPage({ viewport: { width: L, height: 1000 } })
    await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 45000 })
    // le lazy vanno portate in viewport, se no non hanno altezza E non contano
    await pg.evaluate(() => document.querySelectorAll('img').forEach(i => { i.loading = 'eager' }))
    await pg.evaluate(async () => { const h = document.body.scrollHeight; for (let y = 0; y < h; y += 800) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 30)) } window.scrollTo(0, 0); document.querySelectorAll('*').forEach(n => { n.scrollTop = 0; n.scrollLeft = 0 }) })
    await pg.waitForTimeout(300)
    out[nome][L] = await pg.evaluate(() => ({
      doc: Math.round(document.documentElement.scrollHeight),
      nImg: document.querySelectorAll('main img').length,
      nContent: document.querySelectorAll('main > .content').length,
      blocchi: [...document.querySelectorAll('main > .content')].map(n => ({ cls: n.className, id: n.id || null, h: Math.round(n.getBoundingClientRect().height * 100) / 100 })),
    }))
    await pg.close()
  }
  process.stderr.write(`${nome} ok\n`)
}
await b.close(); srv.kill()
writeFileSync(OUT, JSON.stringify(out, null, 1))
let varia = 0
for (const [n, v] of Object.entries(out)) {
  const im = LARG.map(L => v[L].nImg), co = LARG.map(L => v[L].nContent)
  if (new Set(im).size > 1 || new Set(co).size > 1) { varia++; console.error(`VARIA ${n}: img ${im.join('/')} content ${co.join('/')}`) }
}
console.error(`\n${Object.keys(out).length} pagine; ${varia} in cui il KIT stesso varia fra le bande`)
