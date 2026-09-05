// FRECCE E PUNTINI DEI CAROSELLI DI `home`, MISURATI DAL DOM.
//
// PERCHE' ESISTE. Due commenti dell'utente del 04/09 su `home — lg`:
// «fix posizione frecce (anche su altri breakpoint)» (pin sul .carousel-arrows
// del blocco Notizie) e «fix posizione dots» (pin sullo stesso blocco).
// Il modello Figma dice che l'invariante dei puntini (sbordo 8 sotto la riga)
// regge; quindi la domanda e' dove stanno DAVVERO nel kit, in coordinate
// relative al contenitore che in Figma li ospita.
//
// L'INVARIANTE CHE NE ESCE, e che vale la pena poter ri-misurare: la coppia
// `.slick-prev + .slick-next` e' 80x36 (36 + 8 + 36) e il suo bordo destro sta a
// **24px dal bordo destro della `.row`** — che e' la scatola del `.container`,
// perche' `.row` ha `margin: 0 -12`. Misurato su 43 caroselli resi su 43 (cinque
// pagine x quattro larghezze). `campaign-alfa` e' un'altra famiglia: 17 a xs, 25 da sm.
//
// USO   node scratchpad/sonda-frecce-dots.mjs                     # home, dettaglio + JSON
//       node scratchpad/sonda-frecce-dots.mjs --offset            # solo la tabella offDx
//       node scratchpad/sonda-frecce-dots.mjs --pagine=brand,conti,carte,myposte-index --offset
//       -> scratchpad/frecce-dots-kit.json
import { readFileSync, writeFileSync } from 'node:fs'
import { execFileSync, spawn } from 'node:child_process'
import { preparaPagina, attendiImmagini } from '/home/user/posteit-code-connect/tools/gate/eager.mjs'
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs'
const ROOT = '/home/user/posteit-code-connect/'
const arg = (k, d) => (process.argv.find(a => a.startsWith(`--${k}=`)) || `=${d}`).split('=').slice(1).join('=')
const SOLO_OFFSET = process.argv.includes('--offset')
const LARG = arg('larghezze', '414,768,1024,1334').split(',').map(Number)
const SOLO = arg('pagine', 'home').split(',').filter(Boolean)
const pagine = readFileSync(ROOT + 'scratchpad/pagine.tsv', 'utf8').trim().split('\n')
  .map(r => r.split('\t')).filter(([n]) => SOLO.includes(n))

const RACCOGLI = () => {
  const r2 = n => Math.round(n * 100) / 100
  const b = e => { const r = e.getBoundingClientRect(); return {
    x: r2(r.x + scrollX), y: r2(r.y + scrollY), w: r2(r.width), h: r2(r.height) } }
  const cls = e => String(e.className || '').trim().slice(0, 56)
  const out = []
  // ogni carosello slick della pagina
  for (const sl of document.querySelectorAll('.slick-slider')) {
    const lista = sl.querySelector('.slick-list')
    const dots  = sl.querySelector('.slick-dots')
    const prev  = sl.querySelector('.slick-prev')
    const next  = sl.querySelector('.slick-next')
    // il contenitore che in Figma ospita le frecce: il `.slick-scroll` o la col
    const scroll = sl.closest('[class*=slick-scroll]') || sl.parentElement
    const st = e => { const s = getComputedStyle(e); return {
      pos: s.position, top: s.top, bottom: s.bottom, left: s.left, right: s.right,
      tr: s.transform, mt: s.marginTop, mb: s.marginBottom,
      pt: s.paddingTop, pb: s.paddingBottom } }
    out.push({
      slider: { cls: cls(sl), ...b(sl), ...st(sl) },
      scroll: scroll ? { cls: cls(scroll), ...b(scroll) } : null,
      lista: lista ? { ...b(lista), ...st(lista) } : null,
      dots:  dots  ? { n: dots.children.length, ...b(dots), ...st(dots) } : null,
      prev:  prev  ? { cls: cls(prev), ...b(prev), ...st(prev) } : null,
      next:  next  ? { cls: cls(next), ...b(next), ...st(next) } : null,
      // il ::before che disegna il cerchio della freccia
      prevBefore: prev ? (() => { const s = getComputedStyle(prev, '::before')
        return { w: s.width, h: s.height, bg: s.backgroundColor, r: s.borderRadius,
                 top: s.top, left: s.left, pos: s.position } })() : null,
      // l'invariante: bordo destro della coppia contro il bordo destro della .row
      offDx: (prev && next) ? r2(sl.getBoundingClientRect().right - next.getBoundingClientRect().right) : null,
      coppia: (prev && next) ? r2(next.getBoundingClientRect().right - prev.getBoundingClientRect().left) : null,
    })
  }
  // le frecce dell'hero, che sono un altro oggetto
  const ha = document.querySelector('.hero-arrows')
  const hero = document.querySelector('#content-abstract-hero')
  return { caroselli: out,
    heroArrows: ha ? { cls: cls(ha), ...b(ha), ...(() => { const s = getComputedStyle(ha)
      return { pos: s.position, top: s.top, left: s.left, right: s.right, tr: s.transform,
               disp: s.display, w2: s.width, h2: s.height } })() } : null,
    hero: hero ? { ...b(hero) } : null,
    heroDots: (() => { const d = document.querySelector('#content-abstract-hero .slick-dots')
      return d ? { n: d.children.length, ...b(d), ...(() => { const s = getComputedStyle(d)
        return { pos: s.position, top: s.top, bottom: s.bottom } })() } : null })(),
  }
}

const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', '8261'], { cwd: ROOT + 'kit_posteit_current', stdio: 'ignore' })
await new Promise(r => setTimeout(r, 900))
const br = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
const out = {}, perPagina = {}
for (const [nome, path] of pagine) {
  const slug = `__fd_${nome}.html`
  execFileSync('python3', [ROOT + 'tools/ssi_inline.py', path, slug], { cwd: ROOT })
  for (const L of LARG) {
    const pg = await br.newPage({ viewport: { width: L, height: 1000 }, deviceScaleFactor: 1 })
    await preparaPagina(pg)
    await pg.goto(`http://127.0.0.1:8261/${slug}`, { waitUntil: 'networkidle', timeout: 45000 })
    await attendiImmagini(pg)
    await pg.waitForTimeout(300)
    const r = await pg.evaluate(RACCOGLI)
    out[L] = r
    ;(perPagina[nome] = perPagina[nome] || {})[L] = r.caroselli
    await pg.close()
  }
}
await br.close(); srv.kill()
writeFileSync(ROOT + 'scratchpad/frecce-dots-kit.json', JSON.stringify(out, null, 1))
if (SOLO_OFFSET) {
  let n = 0, k = 0, camp = [], spenti = 0
  for (const [nome, per] of Object.entries(perPagina))
    for (const [L, lst] of Object.entries(per))
      for (const c of lst) {
        if (c.offDx === null) continue
        // un carosello che a quella larghezza NON rende non e' un caso: e' un'assenza
        if (!c.slider.w) { spenti++; continue }
        if (/campaign-alfa/.test(c.slider.cls)) { camp.push(`${L}:${c.offDx}`); continue }
        n++; if (Math.abs(c.offDx - 24) < 0.01) k++
        console.log(`${nome} ${L} | ${c.slider.cls.slice(0, 38).padEnd(40)} rowW=${c.slider.w} offDx=${c.offDx} coppia=${c.coppia} h=${c.prev.h}`)
      }
  console.log(`\n${k} caroselli resi su ${n} hanno offDx = 24  (${spenti} non resi a quella larghezza)`)
  console.log(`campaign-alfa, altra famiglia: ${camp.join(' ')}`)
  process.exit(0)
}
for (const [L, r] of Object.entries(out)) {
  console.log(`\n=== ${L} ===  hero=${r.hero ? r.hero.h : '-'}  heroArrows=${r.heroArrows ? JSON.stringify({x:r.heroArrows.x,y:r.heroArrows.y,w:r.heroArrows.w,h:r.heroArrows.h,top:r.heroArrows.top}) : 'ASSENTI'}`)
  r.caroselli.forEach((c, i) => console.log(` #${i} ${c.slider.cls.slice(0,34)} lista=${c.lista?JSON.stringify(c.lista):'-'}\n     prev=${c.prev?JSON.stringify({x:c.prev.x,y:c.prev.y,w:c.prev.w,h:c.prev.h,top:c.prev.top,tr:c.prev.tr}):'-'}\n     dots=${c.dots?JSON.stringify({n:c.dots.n,x:c.dots.x,y:c.dots.y,w:c.dots.w,h:c.dots.h,top:c.dots.top}):'-'}`))
}
