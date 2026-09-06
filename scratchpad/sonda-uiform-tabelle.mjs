// I bordi delle tabelle della pillola `Table` di ui-elements-form, dal DOM.
//
// Due domande che i commenti del 06/09 pongono insieme e che vanno separate:
//  (a) `table-overflow-end` (il filetto arancio) lo scrive il JS SOLO quando la
//      pista scrolla davvero — quindi si misura `scrollWidth > clientWidth`, non
//      si legge dal markup;
//  (b) `.table-bordered` perde il bordo sotto 768 e il wrapper lo acquista: la
//      cornice non compare e non sparisce, PASSA dalla tabella al contenitore.
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { rmSync, writeFileSync } from 'node:fs'
import { preparaPagina, attendiImmagini } from '../tools/gate/eager.mjs'
import { trovaChromium } from '../tools/gate/chromium.mjs'
const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8291, slug = '__uiform_tab.html'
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
    await pg.waitForTimeout(600)   // il JS scrive le classi di overflow dopo il layout
    out[W] = await pg.evaluate(() => {
      const n = x => Math.round(x * 100) / 100
      const bordi = e => { const s = getComputedStyle(e)
        return ['Top','Right','Bottom','Left'].map(l =>
          parseFloat(s['border'+l+'Width']) + ':' + s['border'+l+'Color'].replace(/\s/g,'')).join(' | ') }
      const pill = [...document.querySelector('#main').children]
        .filter(c => c.classList.contains('main-pills'))[2]   // [3] Table
      return [...pill.querySelectorAll('.table-responsive')].map((w, i) => {
        const t = w.querySelector('table')
        const celle = [...t.querySelectorAll('td,th')].slice(0, 4).map(c => ({
          tag: c.tagName.toLowerCase(), cls: c.className || null, b: bordi(c) }))
        return { i, cls: w.className,
          scroll: n(w.scrollWidth), client: n(w.clientWidth), overflow: w.scrollWidth > w.clientWidth,
          wrapB: bordi(w), wrapBox: n(w.getBoundingClientRect().width) + 'x' + n(w.getBoundingClientRect().height),
          tblCls: t.className, tblB: bordi(t),
          tblBox: n(t.getBoundingClientRect().width) + 'x' + n(t.getBoundingClientRect().height),
          collapse: getComputedStyle(t).borderCollapse, celle }
      })
    })
    await pg.close()
  }
} finally { await b.close(); srv.kill(); try { rmSync(join(KIT, slug)) } catch {} }
writeFileSync(join(ROOT, 'scratchpad', 'uiform-tabelle.json'), JSON.stringify(out, null, 1))
for (const W of [414, 768, 1024, 1334]) {
  console.log('\n=== ' + W + ' ===')
  for (const t of out[W]) console.log(
    `  [${t.i}] ${t.cls}\n      overflow=${t.overflow} (${t.scroll} vs ${t.client}) box ${t.wrapBox} / ${t.tblBox}\n` +
    `      wrap  ${t.wrapB}\n      table ${t.tblCls}\n            ${t.tblB}\n` +
    t.celle.map(c => `      ${c.tag}.${c.cls} ${c.b}`).join('\n'))
}
