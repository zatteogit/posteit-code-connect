// LA PISTA DEI CAROSELLI, ASSE VERTICALE: chi porta i 23px del vendor.
//
// PERCHE' ESISTE. `.slick-list` (core.css:12694, nessuna media query) ha
// `padding: 8px 6px 15px 6px` e `margin: -8px -6px`: il BORDER BOX e' `traccia + 23`
// — ed e' quello a ritagliare — mentre lo SPAZIO OCCUPATO NEL FLUSSO e' `traccia + 7`.
// In Figma un nodo solo non puo' essere tutti e due, quindi la domanda «quale dei due
// modella la pista» va decisa contro il genitore: se il genitore porta gia' il padding
// del kit, correggere la pista MUOVE le altezze; se il genitore compensa, no.
//
// Misura, per ogni .slick-slider reso: il genitore (padding e box), la .slick-list
// (margin/padding/box), la .slick-track, la prima .slick-slide e la card dentro.
//
// USO   node scratchpad/sonda-slick-verticale.mjs [--larghezze=414,768,1024,1334]
//       -> scratchpad/slick-verticale-kit.json
import { readFileSync, writeFileSync } from 'node:fs'
import { execFileSync, spawn } from 'node:child_process'
import { preparaPagina, attendiImmagini } from '/home/user/posteit-code-connect/tools/gate/eager.mjs'
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs'
const ROOT = '/home/user/posteit-code-connect/'
const arg = (k, d) => (process.argv.find(a => a.startsWith(`--${k}=`)) || `=${d}`).split('=').slice(1).join('=')
const LARG = arg('larghezze', '414,768,1024,1334').split(',').map(Number)
const SOLO = arg('pagine', '').split(',').filter(Boolean)
const pagine = readFileSync(ROOT + 'scratchpad/pagine.tsv', 'utf8').trim().split('\n')
  .map(r => r.split('\t')).filter(([n]) => !SOLO.length || SOLO.includes(n))

const RACCOGLI = () => {
  const r2 = n => Math.round(n * 100) / 100
  const box = e => { const b = e.getBoundingClientRect(); return { x: r2(b.x), y: r2(b.y), w: r2(b.width), h: r2(b.height) } }
  const pad = e => { const s = getComputedStyle(e); return [s.paddingTop, s.paddingRight, s.paddingBottom, s.paddingLeft].map(v => r2(parseFloat(v))) }
  const mar = e => { const s = getComputedStyle(e); return [s.marginTop, s.marginRight, s.marginBottom, s.marginLeft].map(v => r2(parseFloat(v))) }
  const out = []
  for (const sl of document.querySelectorAll('.slick-slider')) {
    const b = sl.getBoundingClientRect(); if (!b.width || !b.height) continue
    const lista = sl.querySelector('.slick-list')
    const track = sl.querySelector('.slick-track')
    const slide = sl.querySelector('.slick-slide')
    const card = slide ? slide.querySelector('.panel, .cards-wrap, [class*=panel-cards]') : null
    const gen = sl.parentElement
    out.push({
      cls: String(sl.className || '').trim().slice(0, 70),
      dots: !!sl.querySelector('.slick-dots'),
      slider: { ...box(sl), pad: pad(sl), mar: mar(sl) },
      genitore: gen ? { cls: String(gen.className || '').trim().slice(0, 50), ...box(gen), pad: pad(gen), mar: mar(gen) } : null,
      lista: lista ? { ...box(lista), pad: pad(lista), mar: mar(lista), overflow: getComputedStyle(lista).overflow } : null,
      track: track ? box(track) : null,
      slide: slide ? { ...box(slide), pad: pad(slide), mar: mar(slide),
                       inline: slide.getAttribute('style') || '' } : null,
      card: card ? { cls: String(card.className || '').trim().slice(0, 40), ...box(card), mar: mar(card) } : null,
      // L'8 fra slide e card: il margin-bottom di un discendente che ESCE dalla card.
      // Serve il primo discendente con margin-bottom != 0 e la catena di chi non lo
      // blocca (padding-bottom 0 e border-bottom 0 su ogni livello fino alla col).
      fuoriuscita: card ? (() => {
        const cat = []
        let n = card
        while (n) {
          const s = getComputedStyle(n)
          cat.push({ cls: String(n.className || '').trim().slice(0, 26),
                     mb: r2(parseFloat(s.marginBottom)), pb: r2(parseFloat(s.paddingBottom)),
                     bb: r2(parseFloat(s.borderBottomWidth)) })
          n = n.lastElementChild
          if (cat.length > 6) break
        }
        return cat
      })() : null,
    })
  }
  return out
}

const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', '8251'], { cwd: ROOT + 'kit_posteit_current', stdio: 'ignore' })
await new Promise(r => setTimeout(r, 900))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
const out = {}
for (const [nome, path] of pagine) {
  const slug = `__slk_${nome.replace(/[^a-z0-9]/gi, '_')}.html`
  try { execFileSync('python3', [ROOT + 'tools/ssi_inline.py', path, slug], { cwd: ROOT }) } catch { continue }
  for (const L of LARG) {
    const pg = await b.newPage({ viewport: { width: L, height: 1000 }, deviceScaleFactor: 1 })
    try {
      await preparaPagina(pg)
      await pg.goto(`http://127.0.0.1:8251/${slug}`, { waitUntil: 'networkidle', timeout: 45000 })
      await attendiImmagini(pg)
      await pg.waitForTimeout(200)
      const r = await pg.evaluate(RACCOGLI)
      if (r.length) (out[nome] = out[nome] || {})[L] = r
    } catch (e) { (out[nome] = out[nome] || {})['err' + L] = e.message }
    await pg.close()
  }
}
await b.close(); srv.kill()
writeFileSync(ROOT + 'scratchpad/slick-verticale-kit.json', JSON.stringify(out, null, 1))
let n = 0
for (const [p, per] of Object.entries(out)) {
  const l = per[LARG[LARG.length - 1]] || []
  for (const c of l) {
    n++
    const li = c.lista, sl = c.slide, ca = c.card, tr = c.track
    console.log(`${p.padEnd(24)} ${c.cls.slice(0, 34).padEnd(36)} lista h=${li ? li.h : '-'} pad=${li ? li.pad.join('/') : '-'} mar=${li ? li.mar.join('/') : '-'}`)
    console.log(`${''.padEnd(24)} track h=${tr ? tr.h : '-'}  slide ${sl ? sl.w + 'x' + sl.h : '-'}  card ${ca ? ca.w + 'x' + ca.h : '-'}  Δw=${sl && ca ? Math.round((sl.w - ca.w) * 100) / 100 : '-'}`)
  }
}
console.log(`\n${n} caroselli a ${LARG[LARG.length - 1]}`)
