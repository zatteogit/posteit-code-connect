// La pillola [1] «GenericForm» di `ui-elements-form`, misurata dal DOM alle quattro
// bande. E' la piu' grande della pagina: dieci `fieldset.separator`, ognuno aperto
// da una `.box-editable-area` e seguito da una o piu' `.row`.
//
// Stampa DUE livelli: il contributo di ogni fieldset (altezza + margini, cioe' cio'
// che il modello Figma deve riprodurre come padding) e, dentro, ogni `.row` con le
// sue colonne. La scomposizione a due livelli e' quella che nomina la causa senza
// doverla cercare.
//
// Non tocca `kit-altezze.tsv` (a differenza di `scatta_pagine.mjs`).
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { rmSync, writeFileSync } from 'node:fs'
import { preparaPagina, attendiImmagini } from '../tools/gate/eager.mjs'
import { trovaChromium } from '../tools/gate/chromium.mjs'
const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8271
const slug = '__uiform_generic.html'
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), '/pages/ui-elements-form.shtml', slug], { cwd: ROOT })
const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
const out = {}
try {
  for (const W of [414, 768, 1024, 1334]) {
    const pg = await b.newPage({ viewport: { width: W, height: 1000 } })
    await preparaPagina(pg)
    await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 60000 })
    await attendiImmagini(pg)
    out[W] = await pg.evaluate(() => {
      const n = x => Math.round(x * 10000) / 10000
      const box = e => { const r = e.getBoundingClientRect(); return { x: n(r.x), y: n(r.y), w: n(r.width), h: n(r.height) } }
      const m = e => { const c = getComputedStyle(e); return [c.marginTop, c.marginRight, c.marginBottom, c.marginLeft].map(v => parseFloat(v)) }
      const p = e => { const c = getComputedStyle(e); return [c.paddingTop, c.paddingRight, c.paddingBottom, c.paddingLeft].map(v => parseFloat(v)) }
      let pill = null
      document.querySelectorAll('.main-pills').forEach(x => {
        const h2 = x.querySelector('h2.area-heading')
        if (h2 && h2.textContent.trim() === 'GenericForm') pill = x
      })
      if (!pill) return null
      const wrap = pill.querySelector('.main-pills-wrap')
      // descrizione ricorsiva, con il testo delle foglie: e' il contenuto che
      // decide dove il testo va a capo, quindi va misurato insieme alla scatola
      const desc = (e, d) => ({
        tag: e.tagName, cls: e.className || undefined, ...box(e), mar: m(e), pad: p(e),
        txt: e.children.length ? undefined : (e.textContent || '').trim().slice(0, 80),
        figli: d > 0 ? [...e.children].map(c => desc(c, d - 1)) : undefined
      })
      return {
        pill: { ...box(pill), mar: m(pill), pad: p(pill) },
        wrap: { ...box(wrap), pad: p(wrap) },
        blocchi: [...wrap.children].map(e => desc(e, 2)),
        // il `form` e i suoi dieci fieldset, a profondita' maggiore
        form: [...wrap.querySelectorAll(':scope > form > fieldset')].map(f => desc(f, 5))
      }
    })
    await pg.close()
  }
} finally { await b.close(); srv.kill(); try { rmSync(join(KIT, slug)) } catch {} }
writeFileSync(join(ROOT, 'scratchpad', 'uiform-generic.json'), JSON.stringify(out, null, 1))
console.log('scritto scratchpad/uiform-generic.json')
for (const W of Object.keys(out)) {
  const o = out[W]
  console.log('===', W, 'pill h=' + o.pill.h, 'wrap pad=' + JSON.stringify(o.wrap.pad))
  o.blocchi.forEach((x, i) => console.log('   blocco', i, x.tag, (x.cls || '').slice(0, 30), x.h, 'mar', JSON.stringify(x.mar)))
  o.form.forEach((f, i) => console.log('   fieldset', i, f.h, 'mar', JSON.stringify(f.mar), 'pad', JSON.stringify(f.pad),
    '| h3:', (f.figli.find(c => c.tag === 'DIV') || {}).h))
}
