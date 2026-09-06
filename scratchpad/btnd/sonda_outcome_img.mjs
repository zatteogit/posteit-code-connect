// Misura l'immagine di `#content-outcome` sul kit: scatola, margini, e la
// catena dei contenitori fino alla pillola. Serve a decidere se in Figma a
// divergere è la scatola o l'inchiostro (voce 2 di RESIDUI.md).
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { preparaPagina, attendiImmagini } from '../../tools/gate/eager.mjs'
import { trovaChromium } from '../../tools/gate/chromium.mjs'
const ROOT = '/home/user/posteit-code-connect', KIT = join(ROOT, 'kit_posteit_current'), P = 8249
const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(P)], { cwd: KIT, stdio: 'ignore' })
await new Promise((r) => setTimeout(r, 700))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'),
  '/pages/posteit-area/form-generic/form-esito-01.shtml', '__soi.html'], { cwd: ROOT })
for (const L of [414, 768, 1024, 1334]) {
  const pg = await b.newPage({ viewport: { width: L, height: 1000 }, deviceScaleFactor: 1 })
  await preparaPagina(pg)
  await pg.goto(`http://localhost:${P}/__soi.html`, { waitUntil: 'networkidle', timeout: 45000 })
  await attendiImmagini(pg)
  const out = await pg.evaluate(() => {
    const r2 = (n) => Math.round(n * 100) / 100, res = []
    const img = document.querySelector('#content-outcome img')
    if (!img) return ['img NON TROVATA']
    let n = img, cat = []
    while (n && n.id !== 'content-outcome') { cat.push(n); n = n.parentElement }
    if (n) cat.push(n)
    for (const e of cat.reverse()) {
      const s = getComputedStyle(e), q = e.getBoundingClientRect()
      res.push(`${e.tagName.toLowerCase()}${e.id ? '#' + e.id : ''}${e.className ? '.' + String(e.className).trim().split(/\s+/).join('.') : ''}`
        + ` ${r2(q.width)}x${r2(q.height)} m=${s.marginTop}/${s.marginRight}/${s.marginBottom}/${s.marginLeft}`
        + ` p=${s.paddingTop}/${s.paddingRight}/${s.paddingBottom}/${s.paddingLeft}`
        + ` d=${s.display} ta=${s.textAlign} mw=${s.maxWidth}`)
    }
    res.push(`  natural ${img.naturalWidth}x${img.naturalHeight} · currentSrc=${(img.currentSrc || '').split('/').pop()}`)
    return res
  })
  console.log('=== ' + L)
  for (const o of out) console.log('  ' + o)
  await pg.close()
}
await b.close(); srv.kill()
