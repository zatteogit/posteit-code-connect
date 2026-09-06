// L'overflow delle `.table-responsive` su TUTTE le pagine del kit che ne hanno.
//
// `table-overflow-start|middle|end` le scrive il JS (poste-it.js) quando
// `scrollWidth > clientWidth`: si misura sul reso, non si legge dal markup —
// e la risposta cambia con la banda, perche' cambia la larghezza disponibile.
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { rmSync, writeFileSync } from 'node:fs'
import { preparaPagina, attendiImmagini } from '../tools/gate/eager.mjs'
import { trovaChromium } from '../tools/gate/chromium.mjs'
const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8293
const PAGINE = {
  'ui-elements-form': '/pages/ui-elements-form.shtml',
  'approfondimento': '/pages/posteit/approfondimento.shtml',
  'cerca-risultati-luoghi': '/pages/posteit-area/cerca/cerca-risultati-luoghi.shtml',
}
const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
const out = {}
const slugs = []
try {
  for (const [nome, path] of Object.entries(PAGINE)) {
    const slug = '__ovf_' + nome + '.html'; slugs.push(slug)
    execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), path, slug], { cwd: ROOT })
    out[nome] = {}
    for (const W of [414, 768, 1024, 1334]) {
      const pg = await b.newPage({ viewport: { width: W, height: 1000 } })
      await preparaPagina(pg)
      await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 60000 })
      await attendiImmagini(pg)
      await pg.waitForTimeout(700)
      out[nome][W] = await pg.evaluate(() => {
        const n = x => Math.round(x * 100) / 100
        const bordi = e => { const s = getComputedStyle(e)
          return ['Top','Right','Bottom','Left'].map(l =>
            parseFloat(s['border'+l+'Width']) + ':' + s['border'+l+'Color'].replace(/\s/g,'')).join(' ') }
        return [...document.querySelectorAll('.table-responsive')].map((w, i) => {
          const t = w.querySelector('table')
          return { i, cls: w.className, ovf: w.scrollWidth > w.clientWidth,
            sw: n(w.scrollWidth), cw: n(w.clientWidth),
            wrapB: bordi(w), tblB: t ? bordi(t) : null }
        })
      })
      await pg.close()
    }
  }
} finally { await b.close(); srv.kill(); for (const s of slugs) { try { rmSync(join(KIT, s)) } catch {} } }
writeFileSync(join(ROOT, 'scratchpad', 'tabelle-overflow.json'), JSON.stringify(out, null, 1))
for (const [nome, bande] of Object.entries(out)) {
  console.log('\n### ' + nome)
  for (const W of [414, 768, 1024, 1334]) {
    const t = bande[W]
    console.log(`  ${W}: ${t.length} tabelle · overflow ${t.filter(x=>x.ovf).length}/${t.length}` +
      ` · classi ${[...new Set(t.map(x=>x.cls.replace('table-wrap table-responsive','').trim()||'(nessuna)'))].join(', ')}` +
      `\n      wrap  ${[...new Set(t.map(x=>x.wrapB))].join('   ||   ')}` +
      `\n      table ${[...new Set(t.map(x=>x.tblB))].join('   ||   ')}`)
  }
}
