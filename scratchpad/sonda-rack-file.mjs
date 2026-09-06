// I `.box-rack` che contengono un link `.list-file` su `documentale` e
// `form-privacy`, dal DOM RENDERIZZATO.
//
// PERCHE' ESISTE. Il 05/09 ho aggiunto uno SLOT a `box-message-rack-file`
// dopo un censimento che diceva «0 consumatori»: erano SESSANTA, su quattro
// schermate, e ventotto hanno perso il testo autorato prendendo il default.
// Il kit e' l'unica sorgente da cui il contenuto si ricostruisce — e serve
// anche il numero, perche' la stessa famiglia rende 16/24 su `form-privacy`
// (nessuna utility) e **14/20 su `documentale`**, dove la `ul` porta `fs-small`.
//
// USO: node scratchpad/sonda-rack-file.mjs
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { writeFileSync, rmSync } from 'node:fs'
import { preparaPagina, attendiImmagini } from '../tools/gate/eager.mjs'
import { trovaChromium } from '../tools/gate/chromium.mjs'

const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8215
const LARGHEZZE = [414, 768, 1024, 1334]
const PAGINE = [
  ['documentale', '/pages/posteit/documentale.shtml'],
  ['form-privacy', '/pages/posteit-area/form-generic/form-privacy.shtml'],
  ['bacheca', '/pages/posteit-area/private/myposte/bacheca.shtml'],
]

const slugs = []
for (const [nome, p] of PAGINE) {
  const slug = `__rackfile_${nome}.html`
  execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), p, slug], { cwd: ROOT })
  slugs.push([nome, slug])
}

const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })

const out = {}
try {
  for (const [nome, slug] of slugs) {
    out[nome] = {}
    for (const L of LARGHEZZE) {
      const pg = await b.newPage({ viewport: { width: L, height: 1000 }, deviceScaleFactor: 1 })
      await preparaPagina(pg)
      await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 60000 })
      const zero = await attendiImmagini(pg)
      if (zero.length) process.stderr.write(`⚠ ${nome} ${L}: ${zero.length} immagini a 0x0\n`)
      await pg.addStyleTag({ content: '*,*::before,*::after{animation:none!important;transition:none!important}' })
      await pg.waitForTimeout(150)

      out[nome][L] = await pg.evaluate(() => {
        const r2 = n => Math.round(n * 100) / 100
        const box = e => { const r = e.getBoundingClientRect(); return { x: r2(r.x), y: r2(r.y), w: r2(r.width), h: r2(r.height) } }
        const vis = e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 }
        return [...document.querySelectorAll('.box-rack')].filter(vis).map(rk => {
          const s = getComputedStyle(rk)
          const a = rk.querySelector('a')
          const ul = rk.querySelector('ul.list-file')
          const liEsterno = rk.closest('li')
          const ulEsterna = rk.closest('ul.list-file')
          const sa = a ? getComputedStyle(a) : null
          return {
            cls: rk.className, ...box(rk),
            pad: [s.paddingTop, s.paddingRight, s.paddingBottom, s.paddingLeft].map(parseFloat),
            mar: [s.marginTop, s.marginRight, s.marginBottom, s.marginLeft].map(parseFloat),
            bg: s.backgroundColor, rad: s.borderRadius,
            ulInterna: ul ? { cls: ul.className, ...box(ul) } : null,
            ulEsterna: ulEsterna ? ulEsterna.className : null,
            liEsterno: liEsterno ? { cls: liEsterno.className, ...box(liEsterno) } : null,
            a: a ? { t: a.textContent.trim(), ...box(a),
                     fs: sa.fontSize, lh: sa.lineHeight, col: sa.color, weight: sa.fontWeight,
                     pad: [sa.paddingTop, sa.paddingRight, sa.paddingBottom, sa.paddingLeft].map(parseFloat),
                     bgImg: sa.backgroundImage, bgPos: sa.backgroundPosition, bgSize: sa.backgroundSize } : null,
          }
        })
      })
      await pg.close()
    }
  }
} finally {
  await b.close(); srv.kill()
  for (const [, slug] of slugs) { try { rmSync(join(KIT, slug)) } catch {} }
}
writeFileSync(join(ROOT, 'scratchpad', 'rack-file.json'), JSON.stringify(out, null, 1) + '\n')
console.log(JSON.stringify(Object.fromEntries(Object.entries(out).map(([n, v]) =>
  [n, Object.fromEntries(Object.entries(v).map(([L, rk]) =>
    [L, rk.map(r => [r.a ? r.a.t.slice(0, 34) : '—', r.h, r.a && r.a.fs, r.a && r.a.lh, r.a && r.a.h])]))])), null, 1))
