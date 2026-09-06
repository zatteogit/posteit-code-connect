// Le dieci tabelle della pillola [4] «GenericForm - Table», misurate SUL BORDO:
// padding e border-width di ogni cella, e le scatole di thead/tbody/tfoot.
//
// PERCHE'. L'altezza di una riga in un `border-collapse: collapse` non e' la
// somma delle sue parti: Chromium assegna META' del bordo condiviso a ciascuno
// dei due vicini, quindi la prima e l'ultima riga misurano 72,5 dove le altre
// misurano 73. Senza il padding e lo spessore effettivi non si sa se il modello
// Figma (riga = 73, bordo INSIDE incluso nel layout) chiuda o sbagli di 2.
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { rmSync, writeFileSync } from 'node:fs'
import { preparaPagina, attendiImmagini } from '../tools/gate/eager.mjs'
import { trovaChromium } from '../tools/gate/chromium.mjs'
const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8264
const slug = '__uiform_tabbordi.html'
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), '/pages/ui-elements-form.shtml', slug], { cwd: ROOT })
const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
const out = {}
try {
  for (const W of [414, 1334]) {
    const pg = await b.newPage({ viewport: { width: W, height: 1000 } })
    await preparaPagina(pg)
    await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 60000 })
    await attendiImmagini(pg)
    out[W] = await pg.evaluate(() => {
      const n = x => Math.round(x * 10000) / 10000
      const box = e => { const r = e.getBoundingClientRect(); return [n(r.x), n(r.y), n(r.width), n(r.height)] }
      const p = e => { const c = getComputedStyle(e); return [c.paddingTop, c.paddingRight, c.paddingBottom, c.paddingLeft].map(parseFloat) }
      const bw = e => { const c = getComputedStyle(e); return [c.borderTopWidth, c.borderRightWidth, c.borderBottomWidth, c.borderLeftWidth].map(parseFloat) }
      let pill = null
      document.querySelectorAll('.main-pills').forEach(x => {
        const h2 = x.querySelector('h2.area-heading')
        if (h2 && /GenericForm - Table/.test(h2.textContent)) pill = x
      })
      if (!pill) return null
      return [...pill.querySelectorAll('table')].map(t => {
        const cs = getComputedStyle(t)
        const sez = [...t.children].filter(c => /THEAD|TBODY|TFOOT/.test(c.tagName))
          .map(s => ({ tag: s.tagName, box: box(s), righe: s.children.length }))
        const cella = e => ({ tag: e.tagName, txt: (e.textContent||'').trim().slice(0,24),
          box: box(e), pad: p(e), bw: bw(e), lh: parseFloat(getComputedStyle(e).lineHeight),
          fs: parseFloat(getComputedStyle(e).fontSize) })
        const prime = []
        for (const tr of t.querySelectorAll('tr')) { prime.push({ trBox: box(tr), trBw: bw(tr), c: [...tr.children].map(cella) }) }
        return { cls: t.className, box: box(t), collapse: cs.borderCollapse, layout: cs.tableLayout,
          bw: bw(t), sez, righe: prime.slice(0, 3), nRighe: prime.length }
      })
    })
    await pg.close()
  }
} finally { await b.close(); srv.kill(); try { rmSync(join(KIT, slug)) } catch {} }
writeFileSync(join(ROOT, 'scratchpad', 'uiform-table-bordi.json'), JSON.stringify(out, null, 1))
console.log('scritto scratchpad/uiform-table-bordi.json')
for (const W of Object.keys(out)) {
  console.log('===', W)
  out[W].forEach((t, i) => {
    console.log(' ', i, t.cls, 'box', t.box[3], 'collapse', t.collapse, 'layout', t.layout, 'bw', JSON.stringify(t.bw))
    t.sez.forEach(s => console.log('    ', s.tag, 'h=' + s.box[3], 'righe', s.righe))
    t.righe.forEach(r => console.log('    tr h=' + r.trBox[3], 'bw', JSON.stringify(r.trBw), r.c.map(c => `${c.tag} "${c.txt}" h=${c.box[3]} pad=${c.pad.join('/')} bw=${c.bw.join('/')} lh=${c.lh}`).join(' | ')))
  })
}
