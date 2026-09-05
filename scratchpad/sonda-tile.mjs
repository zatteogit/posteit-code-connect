// LA FAMIGLIA TILE, SCOMPOSTA KIT-SIDE — per le voci 31 §1 e 8-bis.
//
// PERCHE' ESISTE. La voce 8-bis dice che il kit ha DUE addon (27,19 e 24) e Figma
// uno da 18, e che rifarlo e' «un giro di famiglia» su 64 istanze. Il censimento
// Figma del 05/09 dice che gli addon li ha SOLO `bacheca` (8 istanze su 64) e che
// `posteid` di istanze non ne ha nessuna. Prima di eseguire, si ri-misura.
//
// USO   node scratchpad/sonda-tile.mjs
//       -> scratchpad/tile-kit.json
import { readFileSync, writeFileSync } from 'node:fs'
import { execFileSync, spawn } from 'node:child_process'
import { preparaPagina, attendiImmagini } from '/home/user/posteit-code-connect/tools/gate/eager.mjs'
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs'
const ROOT = '/home/user/posteit-code-connect/'
const arg = (k, d) => (process.argv.find(a => a.startsWith(`--${k}=`)) || `=${d}`).split('=').slice(1).join('=')
const LARG = arg('larghezze', '414,768,1024,1334').split(',').map(Number)
const SOLO = arg('pagine', 'bacheca,cerca-risultati-luoghi,conti,carte,posteid').split(',').filter(Boolean)
const pagine = readFileSync(ROOT + 'scratchpad/pagine.tsv', 'utf8').trim().split('\n')
  .map(r => r.split('\t')).filter(([n]) => SOLO.includes(n))

const RACCOGLI = () => {
  const r2 = n => Math.round(n * 100) / 100
  const bx = e => { const b = e.getBoundingClientRect(); return { x: r2(b.x), w: r2(b.width), h: r2(b.height) } }
  const st = e => { const s = getComputedStyle(e); return {
    pad: [s.paddingTop, s.paddingRight, s.paddingBottom, s.paddingLeft].map(v => r2(parseFloat(v))),
    mar: [s.marginTop, s.marginRight, s.marginBottom, s.marginLeft].map(v => r2(parseFloat(v))),
    fg: s.flexGrow, disp: s.display, bt: r2(parseFloat(s.borderTopWidth)), bb: r2(parseFloat(s.borderBottomWidth)) } }
  const out = []
  // solo i tile del <main>: quelli dentro l'offcanvas non rendono la stessa cosa
  const main = document.querySelector('main') || document.body
  for (const t of main.querySelectorAll('.panel-tile')) {
    const head = t.querySelector('.panel-heading')
    const row = t.querySelector('.tile-row')
    if (!row) continue
    const cols = [...row.children].map(c => ({
      cls: String(c.className || '').trim().slice(0, 60), ...bx(c), ...st(c),
      // la riga annidata dentro la colonna
      riga: (() => { const r = c.querySelector(':scope > .row'); return r ? { cls: String(r.className||'').trim(), ...bx(r), ...st(r) } : null })(),
      celle: [...(c.querySelector(':scope > .row') || { children: [] }).children].map(k => ({
        cls: String(k.className || '').trim().slice(0, 52), ...bx(k), ...st(k) })),
    }))
    out.push({ cls: String(t.className || '').trim().slice(0, 70), tile: bx(t), ...st(t),
      head: head ? { ...bx(head), ...st(head) } : null,
      row: { cls: String(row.className||'').trim(), ...bx(row), ...st(row) }, cols })
  }
  return out
}

const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', '8261'], { cwd: ROOT + 'kit_posteit_current', stdio: 'ignore' })
await new Promise(r => setTimeout(r, 900))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
const out = {}
for (const [nome, path] of pagine) {
  const slug = `__tile_${nome.replace(/[^a-z0-9]/gi, '_')}.html`
  execFileSync('python3', [ROOT + 'tools/ssi_inline.py', path, slug], { cwd: ROOT })
  for (const L of LARG) {
    const pg = await b.newPage({ viewport: { width: L, height: 1000 }, deviceScaleFactor: 1 })
    await preparaPagina(pg)
    await pg.goto(`http://127.0.0.1:8261/${slug}`, { waitUntil: 'networkidle', timeout: 45000 })
    await attendiImmagini(pg)
    await pg.waitForTimeout(150)
    const r = await pg.evaluate(RACCOGLI)
    if (r.length) (out[nome] = out[nome] || {})[L] = r
    await pg.close()
  }
}
await b.close(); srv.kill()
writeFileSync(ROOT + 'scratchpad/tile-kit.json', JSON.stringify(out, null, 1))
for (const [p, per] of Object.entries(out)) for (const [L, lst] of Object.entries(per))
  console.log(`${p} ${L}: ${lst.length} tile  primo=${lst[0].tile.w}x${lst[0].tile.h} col=${lst[0].cols.map(c=>c.w).join('+')}`)
