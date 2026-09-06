// LA CARD DEL CAROSELLO NOTIZIE, SCOMPOSTA — perche' in Figma e' 24 piu' alta.
//
// PERCHE' ESISTE. Il 05/09 la ri-misura della voce 4 ha trovato che le piste
// congelate di `brand` e `home` mascherano una card piu' alta del kit: brand +24
// alle quattro bande, home +16 da sm. Un'altezza di card e' la somma dei suoi
// pezzi, quindi la domanda non e' «quanto sbaglia» ma «quale pezzo».
//
// USO   node scratchpad/sonda-card-news.mjs [--pagine=brand,home]
//       -> scratchpad/card-news-kit.json
import { readFileSync, writeFileSync } from 'node:fs'
import { execFileSync, spawn } from 'node:child_process'
import { preparaPagina, attendiImmagini } from '/home/user/posteit-code-connect/tools/gate/eager.mjs'
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs'
const ROOT = '/home/user/posteit-code-connect/'
const arg = (k, d) => (process.argv.find(a => a.startsWith(`--${k}=`)) || `=${d}`).split('=').slice(1).join('=')
const LARG = arg('larghezze', '414,768,1024,1334').split(',').map(Number)
const SOLO = arg('pagine', 'brand,home').split(',').filter(Boolean)
const pagine = readFileSync(ROOT + 'scratchpad/pagine.tsv', 'utf8').trim().split('\n')
  .map(r => r.split('\t')).filter(([n]) => SOLO.includes(n))

const RACCOGLI = () => {
  const r2 = n => Math.round(n * 100) / 100
  const box = e => { const b = e.getBoundingClientRect(); return { w: r2(b.width), h: r2(b.height) } }
  const st = e => { const s = getComputedStyle(e); return {
    pad: [s.paddingTop, s.paddingRight, s.paddingBottom, s.paddingLeft].map(v => r2(parseFloat(v))),
    mar: [s.marginTop, s.marginRight, s.marginBottom, s.marginLeft].map(v => r2(parseFloat(v))),
    mh: s.minHeight, fs: r2(parseFloat(s.fontSize)), lh: s.lineHeight, fw: s.fontWeight } }
  const albero = (e, d, acc) => {
    if (d > 4) return
    acc.push({ d, tag: e.tagName.toLowerCase(), cls: String(e.className || '').trim().slice(0, 44),
               ...box(e), ...st(e), txt: e.children.length ? undefined : (e.textContent || '').trim().slice(0, 30) })
    for (const c of e.children) albero(c, d + 1, acc)
  }
  const out = []
  for (const sl of document.querySelectorAll('.slick-slider')) {
    const lista = sl.querySelector('.slick-list')
    if (!lista || getComputedStyle(lista).paddingTop === '0px') continue   // solo le piste h-scroll
    const cards = [...sl.querySelectorAll('.slick-slide')].slice(0, 3).map(s => {
      const c = s.querySelector('[class*=panel-cards]')
      if (!c) return null
      const acc = []; albero(c, 0, acc)
      return { slide: box(s), albero: acc }
    }).filter(Boolean)
    out.push({ cls: String(sl.className || '').trim().slice(0, 60), track: box(sl.querySelector('.slick-track')), cards })
  }
  return out
}

const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', '8253'], { cwd: ROOT + 'kit_posteit_current', stdio: 'ignore' })
await new Promise(r => setTimeout(r, 900))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
const out = {}
for (const [nome, path] of pagine) {
  const slug = `__crd_${nome.replace(/[^a-z0-9]/gi, '_')}.html`
  execFileSync('python3', [ROOT + 'tools/ssi_inline.py', path, slug], { cwd: ROOT })
  for (const L of LARG) {
    const pg = await b.newPage({ viewport: { width: L, height: 1000 }, deviceScaleFactor: 1 })
    await preparaPagina(pg)
    await pg.goto(`http://127.0.0.1:8253/${slug}`, { waitUntil: 'networkidle', timeout: 45000 })
    await attendiImmagini(pg)
    await pg.waitForTimeout(200)
    const r = await pg.evaluate(RACCOGLI)
    if (r.length) (out[nome] = out[nome] || {})[L] = r
    await pg.close()
  }
}
await b.close(); srv.kill()
writeFileSync(ROOT + 'scratchpad/card-news-kit.json', JSON.stringify(out, null, 1))
for (const [p, per] of Object.entries(out))
  for (const [L, lst] of Object.entries(per))
    lst.forEach((c, i) => console.log(`${p} ${L} #${i} ${c.cls.slice(0,40)} track=${c.track.h} card0=${c.cards[0] ? c.cards[0].albero[0].h : '-'}`))
