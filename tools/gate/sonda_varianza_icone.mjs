// Stress «senza detach» (23/09): in quale POSIZIONE il kit cambia icona, e dove invece è sempre la stessa?
//
// PERCHE' ESISTE. Il censimento delle icone nei set pubblici (RESIDUI §72z-terdecies) conta 1275 icone
// remote, e solo 166 scambiabili dal pannello. Ma quel numero comprende l'arredo che il kit non cambia
// mai (la freccia del select, il +/− dell'accordion, la X del modal): lì non esporre niente è giusto.
// La domanda che separa le due popolazioni si fa sul KIT: per ogni posizione, quante icone DIVERSE
// ci compaiono sul DOM. Una sola → arredo. Più di una → chi compone deve poterla cambiare dal pannello.
//
// LA POSIZIONE. Un'icona è un `<svg><use href="sprite.svg#id">` o un `<img src=".../iconset/id.svg">`.
// La sua posizione è la catena delle prime TRE classi significative degli antenati — scartate le
// utility, tenuta la più lunga per elemento (la regola del 04/09: in questo kit il modificatore è per
// costruzione più lungo della classe base) — più il ruolo interattivo che la contiene (bottone, link).
// ⚠ Il perimetro è dichiarato: le icone disegnate da CSS (`background-image`, pseudo-elementi: la
// `list-check`, la `list-file`, le frecce slick) NON sono elementi e questa sonda non le vede. Le
// conosce già `sonda_pseudo.mjs`, e sono tutte arredo di famiglia.
//
// USO: node tools/gate/sonda_varianza_icone.mjs  → scratchpad/detach/varianza-icone.json
import { readFileSync, writeFileSync, unlinkSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { preparaPagina, attendiImmagini } from './eager.mjs'
import { trovaChromium } from './chromium.mjs'
const ROOT = new URL('../..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8297
const LARG = [1334, 414]
const pagine = readFileSync(join(ROOT, 'scratchpad', 'pagine.tsv'), 'utf8').trim().split('\n').map(r => r.split('\t'))

const RACCOGLI = () => {
  const cls = e => String((e.className && e.className.baseVal !== undefined) ? e.className.baseVal : e.className || '').trim()
  const UTIL = /^(col-|row$|row-|[mp][trblxyse]?-|[mp]-|n?g[xy]?-|d-|flex|align-|justify-|text-|hidden|visible|pull-|push-|float-|clearfix|relative|absolute|position-|w-|h-|mw-|mh-|font-|fw-|fs-|lh-|order-|container$|block-xs|sr-only|equalize|obj-wrap|stretched-link|icon$|icon-\d+$|active$|collapsed$|in$|show$|fade$|slick-|pi-|js-|no-|border-|rounded|shadow|overflow|gap-|lead$|small$|clr-|color-)/
  const chiave = e => { const k = cls(e).split(/\s+/).filter(c => c && !UTIL.test(c)); return k.sort((a, b) => b.length - a.length)[0] || '' }
  const vis = e => { const s = getComputedStyle(e); if (s.display === 'none' || s.visibility === 'hidden') return false
    const b = e.getBoundingClientRect(); return b.width > 1 && b.height > 1 }
  const out = {}
  const icone = [...document.querySelectorAll('svg use'), ...document.querySelectorAll('img[src*="iconset/"]')]
  for (const u of icone) {
    let id
    if (u.tagName.toLowerCase() === 'use') { const h = u.getAttribute('xlink:href') || u.getAttribute('href') || ''; if (!/sprite[^#]*\.svg#/.test(h)) continue; id = h.split('#')[1] }
    else id = (u.getAttribute('src') || '').split('/').pop().replace(/\.svg$/, '')
    const box = u.closest('.icon') || u.closest('svg') || u
    if (!vis(box)) continue
    const catena = []
    for (let a = box.parentElement; a && a !== document.body && catena.length < 3; a = a.parentElement) {
      const k = chiave(a); if (k && catena[catena.length - 1] !== k) catena.push(k)
    }
    const ruolo = box.closest('button, .btn') ? 'btn' : box.closest('a') ? 'link' : '-'
    const icoCls = cls(box).split(/\s+/).filter(c => /^icon-/.test(c) && !/^icon-\d+$/.test(c)).join('.')
    const pos = catena.reverse().join(' > ') + ' · ' + ruolo + (icoCls ? ' · ' + icoCls : '')
    const d = (out[pos] = out[pos] || { n: 0, ids: {} })
    d.n++; d.ids[id] = (d.ids[id] || 0) + 1
  }
  return out
}

const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
const tot = {}, saltate = [], artefatti = []
try {
  for (const [nome, path] of pagine) {
    const slug = `__ico_${nome.replace(/[^a-z0-9]/gi, '_')}.html`
    try { execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), path, slug], { cwd: ROOT, stdio: 'ignore' }) }
    catch (e) { saltate.push(nome + ': ssi'); continue }
    artefatti.push(join(KIT, slug))
    for (const L of LARG) {
      const pg = await b.newPage({ viewport: { width: L, height: 1000 } })
      try {
        await preparaPagina(pg)
        await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 45000 })
        await attendiImmagini(pg)
        const r = await pg.evaluate(RACCOGLI)
        for (const [k, v] of Object.entries(r)) {
          const d = (tot[k] = tot[k] || { n: 0, pagine: new Set(), ids: {} })
          d.n += v.n; d.pagine.add(nome)
          for (const [i, c] of Object.entries(v.ids)) d.ids[i] = (d.ids[i] || 0) + c
        }
      } catch (e) { saltate.push(`${nome}@${L}: ${e.message.slice(0, 60)}`) }
      await pg.close()
    }
  }
} finally { await b.close(); srv.kill(); for (const f of artefatti) { try { unlinkSync(f) } catch (e) {} } }
const righe = Object.entries(tot).map(([k, v]) => ({ posizione: k, n: v.n, pagine: [...v.pagine], icone: Object.keys(v.ids).length, ids: v.ids }))
  .sort((a, c) => c.icone - a.icone || c.n - a.n)
writeFileSync(join(ROOT, 'scratchpad', 'detach', 'varianza-icone.json'), JSON.stringify({ pagine: pagine.length, larghezze: LARG, saltate, righe }, null, 1))
const varie = righe.filter(r => r.icone > 1), fisse = righe.filter(r => r.icone === 1)
console.log(`posizioni=${righe.length} (variabili ${varie.length}, fisse ${fisse.length}) occorrenze=${righe.reduce((s, r) => s + r.n, 0)} pagine=${pagine.length} saltate=${saltate.length}`)
for (const r of righe) console.log(String(r.icone).padStart(3), String(r.n).padStart(5), String(r.pagine.length).padStart(3) + 'p', r.posizione, ' ·', Object.keys(r.ids).slice(0, 5).join(', '))
