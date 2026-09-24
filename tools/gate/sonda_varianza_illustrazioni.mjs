// Stress «senza detach» (24/09): quali ILLUSTRAZIONI il kit mette in ogni posizione, per dare i preferiti
// alle property di scambio che scambiano illustrazioni (card, caroselli, loghi delle carte).
//
// Gemella di `sonda_varianza_icone.mjs`, stessa definizione di posizione. Illustrazione = `<img>` fuori dall'
// iconset, resa larga al massimo 250 px (le fotografie e i fondi sono piu' grandi), identificata dal NOME DEL
// FILE senza estensione. ⚠ Il nome non identifica un asset (la cartella fa parte dell'identita', CLAUDE.md):
// qui serve solo a contare, il legame con la library o con la page `Asset` si fa dopo, per nome, e va letto.
//
// USO: node tools/gate/sonda_varianza_illustrazioni.mjs  → scratchpad/detach/varianza-illustrazioni.json
import { readFileSync, writeFileSync, unlinkSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { preparaPagina, attendiImmagini } from './eager.mjs'
import { trovaChromium } from './chromium.mjs'
const ROOT = new URL('../..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8298
const LARG = [1334, 414]
const pagine = readFileSync(join(ROOT, 'scratchpad', 'pagine.tsv'), 'utf8').trim().split('\n').map(r => r.split('\t'))

const RACCOGLI = () => {
  const cls = e => String((e.className && e.className.baseVal !== undefined) ? e.className.baseVal : e.className || '').trim()
  const UTIL = /^(col-|row$|row-|[mp][trblxyse]?-|[mp]-|n?g[xy]?-|d-|flex|align-|justify-|text-|hidden|visible|pull-|push-|float-|clearfix|relative|absolute|position-|w-|h-|mw-|mh-|font-|fw-|fs-|lh-|order-|container$|block-xs|sr-only|equalize|obj-wrap|stretched-link|icon$|icon-\d+$|active$|collapsed$|in$|show$|fade$|slick-|pi-|js-|no-|border-|rounded|shadow|overflow|gap-|lead$|small$|clr-|color-)/
  const chiave = e => { const k = cls(e).split(/\s+/).filter(c => c && !UTIL.test(c)); return k.sort((a, b) => b.length - a.length)[0] || '' }
  const vis = e => { const s = getComputedStyle(e); if (s.display === 'none' || s.visibility === 'hidden') return false
    const b = e.getBoundingClientRect(); return b.width > 1 && b.height > 1 }
  const out = {}
  // due carrier: `<img>` fuori dall'iconset, e `background-image` con un'illustrazione (il kit mette cosi'
  // quella di `.panel-cards-default-icon`, inline sullo `.cards-wrap`, e la sonda sulle sole img la perdeva)
  const nome = src => src.split('/').pop().replace(/\.(svg|png|jpe?g|webp|gif)$/i, '').replace(/@\dx$/, '')
  const icone = []
  for (const i of document.querySelectorAll('img')) {
    const src = i.getAttribute('src') || ''
    if (/iconset\//.test(src)) continue
    const r0 = i.getBoundingClientRect(); if (r0.width > 250 || r0.width < 8) continue
    icone.push([i, nome(src), 'img'])
  }
  for (const e of document.querySelectorAll('*')) {
    const bg = getComputedStyle(e).backgroundImage
    const m = bg && bg.match(/url\("?([^")]+)"?\)/)
    if (!m || !/\/img\/ico\/|\/(ico|payments)-[^/]*$/.test(m[1])) continue
    icone.push([e, nome(m[1]), 'bg'])
  }
  for (const [u, id, via] of icone) {
    if (!id) continue
    const box = u
    if (!vis(box)) continue
    const catena = []
    for (let a = box.parentElement; a && a !== document.body && catena.length < 3; a = a.parentElement) {
      const k = chiave(a); if (k && catena[catena.length - 1] !== k) catena.push(k)
    }
    const ruolo = via + (box.closest('button, .btn') ? '·btn' : box.closest('a') ? '·link' : '')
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
    const slug = `__ill_${nome.replace(/[^a-z0-9]/gi, '_')}.html`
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
writeFileSync(join(ROOT, 'scratchpad', 'detach', 'varianza-illustrazioni.json'), JSON.stringify({ pagine: pagine.length, larghezze: LARG, saltate, righe }, null, 1))
const varie = righe.filter(r => r.icone > 1), fisse = righe.filter(r => r.icone === 1)
console.log(`posizioni=${righe.length} (variabili ${varie.length}, fisse ${fisse.length}) occorrenze=${righe.reduce((s, r) => s + r.n, 0)} pagine=${pagine.length} saltate=${saltate.length}`)
for (const r of righe) console.log(String(r.icone).padStart(3), String(r.n).padStart(5), String(r.pagine.length).padStart(3) + 'p', r.posizione, ' ·', Object.keys(r.ids).slice(0, 5).join(', '))
