// IL MARCHIO DEL FOOTER: scatola resa e inchiostro effettivo, alle quattro bande.
//
// PERCHE' ESISTE. Il PNG 1x e' 128x16 con DUE PIXEL TRASPARENTI PER LATO
// (inchiostro 124x16, verificato sull'alpha del file); il @2x e' 256x33 —
// NON il doppio — con inchiostro 252x33. Quindi «la scatola dell'asset» e
// «l'inchiostro dell'asset» sono due numeri diversi, e i due file non hanno
// nemmeno lo stesso rapporto. Il kit misura l'inchiostro; un nodo Figma scalato
// sulla scatola della main remota rende un marchio piu' piccolo.
//
// USO   node scratchpad/sonda-footer-logo.mjs
//       -> scratchpad/footer-logo-kit.json
import { readFileSync, writeFileSync } from 'node:fs'
import { execFileSync, spawn } from 'node:child_process'
import { preparaPagina, attendiImmagini } from '/home/user/posteit-code-connect/tools/gate/eager.mjs'
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs'
const ROOT = '/home/user/posteit-code-connect/'
const LARG = [414, 768, 1024, 1334]
const pagine = readFileSync(ROOT + 'scratchpad/pagine.tsv', 'utf8').trim().split('\n').map(r => r.split('\t'))
const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', '8273'], { cwd: ROOT + 'kit_posteit_current', stdio: 'ignore' })
await new Promise(r => setTimeout(r, 900))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
const out = {}
for (const [nome, path] of pagine) {
  const slug = `__ftl_${nome.replace(/[^a-z0-9]/gi, '_')}.html`
  try { execFileSync('python3', [ROOT + 'tools/ssi_inline.py', path, slug], { cwd: ROOT }) } catch { continue }
  for (const L of LARG) {
    const pg = await b.newPage({ viewport: { width: L, height: 1000 }, deviceScaleFactor: 1 })
    try {
      await preparaPagina(pg)
      await pg.goto(`http://127.0.0.1:8273/${slug}`, { waitUntil: 'networkidle', timeout: 45000 })
      await attendiImmagini(pg)
      const r = await pg.evaluate(() => {
        const r2 = n => Math.round(n * 100) / 100
        const w = document.querySelector('.wrap-logo'); if (!w) return null
        const img = w.querySelector('img'); if (!img) return null
        const bw = w.getBoundingClientRect(), bi = img.getBoundingClientRect()
        const s = getComputedStyle(w), si = getComputedStyle(img)
        return { wrap: { x: r2(bw.x), w: r2(bw.width), h: r2(bw.height),
                         pad: [s.paddingTop, s.paddingRight, s.paddingBottom, s.paddingLeft].map(v => r2(parseFloat(v))),
                         mar: [s.marginTop, s.marginRight, s.marginBottom, s.marginLeft].map(v => r2(parseFloat(v))),
                         ta: s.textAlign, float: s.float },
                 img: { x: r2(bi.x), w: r2(bi.width), h: r2(bi.height),
                        nat: img.naturalWidth + 'x' + img.naturalHeight,
                        src: (img.currentSrc || img.src).split('/').pop(), maxW: si.maxWidth, float: si.float } }
      })
      if (r) (out[nome] = out[nome] || {})[L] = r
    } catch (e) {}
    await pg.close()
  }
}
await b.close(); srv.kill()
writeFileSync(ROOT + 'scratchpad/footer-logo-kit.json', JSON.stringify(out, null, 1))
const firme = {}
for (const [p, per] of Object.entries(out)) for (const [L, r] of Object.entries(per)) {
  const k = `${L}  img ${r.img.w}x${r.img.h} @x=${r2f(r.img.x - r.wrap.x)}  wrap ${r.wrap.w}x${r.wrap.h} ta=${r.wrap.ta} float=${r.wrap.float}`
  ;(firme[k] = firme[k] || []).push(p)
}
function r2f(n){ return Math.round(n*100)/100 }
for (const [k, v] of Object.entries(firme).sort()) console.log(`${String(v.length).padStart(3)}  ${k}   [${v.slice(0,3).join(', ')}${v.length>3?', …':''}]`)
