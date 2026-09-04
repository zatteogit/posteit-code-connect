// La slide di uno `slick-h-scroll`: scatola, stile inline scritto da slick,
// margini e rapporto con la card dentro. Serve a chiudere l'«8 senza causa»
// della voce 4 di RESIDUI.md.
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { preparaPagina, attendiImmagini } from '../../tools/gate/eager.mjs'
import { trovaChromium } from '../../tools/gate/chromium.mjs'
const ROOT = '/home/user/posteit-code-connect', KIT = join(ROOT, 'kit_posteit_current'), P = 8259
const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(P)], { cwd: KIT, stdio: 'ignore' })
await new Promise((r) => setTimeout(r, 700))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
const path = process.argv[2]
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), path, '__ssl.html'], { cwd: ROOT })
for (const L of [414, 768, 1024, 1334]) {
  const pg = await b.newPage({ viewport: { width: L, height: 1000 }, deviceScaleFactor: 1 })
  await preparaPagina(pg)
  await pg.goto(`http://localhost:${P}/__ssl.html`, { waitUntil: 'networkidle', timeout: 45000 })
  await attendiImmagini(pg)
  const out = await pg.evaluate((SEL) => {
    const r2 = (n) => Math.round(n * 100) / 100, res = []
    const sc = document.querySelectorAll('.slick-h-scroll .slick-list')[SEL]
    if (!sc) return ['nessuna slick-list n. '+SEL]
    const tr = sc.querySelector('.slick-track')
    const sl = sc.querySelectorAll('.slick-slide')
    const q = (e) => { const r = e.getBoundingClientRect(); return `${r2(r.width)}x${r2(r.height)} @${r2(r.left)}` }
    const s = (e) => { const c = getComputedStyle(e)
      return `m=${c.marginTop}/${c.marginRight}/${c.marginBottom}/${c.marginLeft} p=${c.paddingTop}/${c.paddingRight}/${c.paddingBottom}/${c.paddingLeft}` }
    res.push(`slick-list ${q(sc)} ${s(sc)} inline="${sc.getAttribute('style') || ''}"`)
    res.push(`slick-track ${q(tr)} ${s(tr)} inline="${(tr.getAttribute('style') || '').slice(0, 70)}"`)
    for (let i = 0; i < Math.min(2, sl.length); i++) {
      const e = sl[i]
      res.push(`  slide[${i}] ${q(e)} inline="${(e.getAttribute('style') || '').slice(0, 40)}"`)
      let c = e.firstElementChild, d = 1
      while (c && d <= 3) {
        res.push(`      ${'>'.repeat(d)} ${c.tagName.toLowerCase()}.${String(c.className).trim().split(/\s+/).join('.').slice(0, 30)} ${q(c)} ${s(c)}`)
        c = c.firstElementChild; d++
      }
    }
    return res
  }, Number(process.argv[3] || 0))
  console.log(`=== ${L}`)
  for (const o of out) console.log('  ' + o)
  await pg.close()
}
await b.close(); srv.kill()
