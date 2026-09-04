// Larghezza dei glifi del separatore breadcrumb, allo stile del `li`
// (.breadcrumb li: 14px, peso 600). Serve a sapere DOVE cade l'inchiostro
// dentro il `::before`, non solo quanto è largo.
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { preparaPagina } from '../../tools/gate/eager.mjs'
import { trovaChromium } from '../../tools/gate/chromium.mjs'
const ROOT = '/home/user/posteit-code-connect', KIT = join(ROOT, 'kit_posteit_current'), P = 8255
const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(P)], { cwd: KIT, stdio: 'ignore' })
await new Promise((r) => setTimeout(r, 700))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'),
  '/pages/posteit/scheda-concept-a01-elenco.shtml', '__sg.html'], { cwd: ROOT })
const pg = await b.newPage({ viewport: { width: 1334, height: 1000 }, deviceScaleFactor: 1 })
await preparaPagina(pg)
await pg.goto(`http://localhost:${P}/__sg.html`, { waitUntil: 'networkidle', timeout: 45000 })
console.log(JSON.stringify(await pg.evaluate(() => {
  const li = document.querySelector('.breadcrumb li')
  const cs = getComputedStyle(li)
  const host = document.createElement('div')
  host.style.cssText = `position:absolute;left:0;top:0;visibility:hidden;white-space:pre;`
    + `font:${cs.font};font-weight:${cs.fontWeight};font-size:${cs.fontSize};font-family:${cs.fontFamily}`
  document.body.appendChild(host)
  const w = (t) => { host.textContent = t; return Math.round(host.getBoundingClientRect().width * 100) / 100 }
  return { font: cs.font, slash: w('/'), spazioSlashSpazio: w(' / '), spazio: w(' '),
           freccia: w('→'), puntini: w('...') }
}), null, 1))
await b.close(); srv.kill()
