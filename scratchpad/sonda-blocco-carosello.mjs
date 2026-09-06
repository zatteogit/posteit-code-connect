// IL BLOCCO CHE CONTIENE UN CAROSELLO h-scroll: chi porta lo spazio SOPRA la pista.
//
// PERCHE' ESISTE (05/09). Correggendo la pista a `traccia + 23` il totale della riga
// resta lo stesso solo se il `paddingTop` che Figma le da' e' quello giusto. Un totale
// che torna con la distribuzione sbagliata e' la trappola piu' ripetuta di questo file:
// serve la misura indipendente di quanto spazio il kit mette FRA il titolo e la pista.
import { readFileSync, writeFileSync } from 'node:fs'
import { execFileSync, spawn } from 'node:child_process'
import { preparaPagina, attendiImmagini } from '/home/user/posteit-code-connect/tools/gate/eager.mjs'
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs'
const ROOT = '/home/user/posteit-code-connect/'
const arg = (k, d) => (process.argv.find(a => a.startsWith(`--${k}=`)) || `=${d}`).split('=').slice(1).join('=')
const LARG = arg('larghezze', '414,768,1024,1334').split(',').map(Number)
const SOLO = arg('pagine', 'brand,home').split(',')
const pagine = readFileSync(ROOT + 'scratchpad/pagine.tsv', 'utf8').trim().split('\n')
  .map(r => r.split('\t')).filter(([n]) => SOLO.includes(n))

const RACCOGLI = () => {
  const r2 = n => Math.round(n * 100) / 100
  const b = e => { const r = e.getBoundingClientRect(); return { y: r2(r.y), h: r2(r.height), w: r2(r.width) } }
  const m = e => { const s = getComputedStyle(e); return [s.marginTop, s.marginRight, s.marginBottom, s.marginLeft].map(v => r2(parseFloat(v))) }
  const p = e => { const s = getComputedStyle(e); return [s.paddingTop, s.paddingRight, s.paddingBottom, s.paddingLeft].map(v => r2(parseFloat(v))) }
  const out = []
  for (const sl of document.querySelectorAll('.slick-slider')) {
    const lista = sl.querySelector('.slick-list')
    if (!lista || getComputedStyle(lista).paddingTop === '0px') continue
    // il blocco `main > .content` che lo contiene
    let blocco = sl, cat = []
    while (blocco && blocco.parentElement) {
      cat.push({ cls: String(blocco.className||'').trim().slice(0,46), tag: blocco.tagName.toLowerCase(), ...b(blocco), mar: m(blocco), pad: p(blocco) })
      if (blocco.parentElement.tagName === 'MAIN') break
      blocco = blocco.parentElement
    }
    // il titolo che precede la riga del carosello, dentro lo stesso .container
    const cont = sl.closest('.container, .container-fluid')
    const tit = cont ? cont.querySelector('h1,h2,h3,.h1,.h2,.h3') : null
    out.push({
      cls: String(sl.className||'').trim().slice(0,58),
      slider: { ...b(sl), mar: m(sl) },
      lista: { ...b(lista), mar: m(lista), pad: p(lista) },
      track: b(sl.querySelector('.slick-track')),
      titolo: tit ? { cls: String(tit.className||'').trim().slice(0,40), tag: tit.tagName.toLowerCase(), ...b(tit), mar: m(tit), testo: (tit.textContent||'').trim().slice(0,26) } : null,
      catena: cat.reverse(),
    })
  }
  return out
}

const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', '8255'], { cwd: ROOT + 'kit_posteit_current', stdio: 'ignore' })
await new Promise(r => setTimeout(r, 900))
const br = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
const out = {}
for (const [nome, path] of pagine) {
  const slug = `__blk_${nome.replace(/[^a-z0-9]/gi, '_')}.html`
  execFileSync('python3', [ROOT + 'tools/ssi_inline.py', path, slug], { cwd: ROOT })
  for (const L of LARG) {
    const pg = await br.newPage({ viewport: { width: L, height: 1000 }, deviceScaleFactor: 1 })
    await preparaPagina(pg)
    await pg.goto(`http://127.0.0.1:8255/${slug}`, { waitUntil: 'networkidle', timeout: 45000 })
    await attendiImmagini(pg); await pg.waitForTimeout(200)
    const r = await pg.evaluate(RACCOGLI)
    if (r.length) (out[nome] = out[nome] || {})[L] = r
    await pg.close()
  }
}
await br.close(); srv.kill()
writeFileSync(ROOT + 'scratchpad/blocco-carosello-kit.json', JSON.stringify(out, null, 1))
console.log('scritto scratchpad/blocco-carosello-kit.json')
