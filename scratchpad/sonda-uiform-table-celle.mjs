// Le dieci tabelle della pillola «GenericForm - Table» misurate CELLA PER CELLA
// alle quattro bande: tag, testo, fondo, peso, allineamento, altezza di riga —
// piu' le didascalie (caption e figcaption) e i contenitori.
//
// E' la misura da cui si compone: senza il fondo per cella non si sa quale
// `type` di riga usare, e il markup da solo non lo dice (il grigio dell'header
// puo' venire da `thead th` come da una regola sul `<th>`).
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { rmSync, writeFileSync } from 'node:fs'
import { preparaPagina, attendiImmagini } from '../tools/gate/eager.mjs'
import { trovaChromium } from '../tools/gate/chromium.mjs'
const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8266, slug = '__uiform_tabcelle.html'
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
    await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'load' })
    await attendiImmagini(pg)
    out[W] = await pg.evaluate(() => {
      const px = v => Math.round(parseFloat(v) * 100) / 100
      const r = e => { const b = e.getBoundingClientRect(); return [Math.round(b.x*100)/100, Math.round(b.y*100)/100, Math.round(b.width*100)/100, Math.round(b.height*100)/100] }
      const pill = [...document.querySelectorAll('main .main-pills')].find(p => (p.querySelector('h2') || {}).textContent?.includes('Table'))
      const celle = t => [...t.rows].map(row => ({
        h: Math.round(row.getBoundingClientRect().height * 100) / 100,
        sez: row.parentElement.tagName,
        c: [...row.cells].map(c => {
          const s = getComputedStyle(c)
          const svg = c.querySelector('svg use')
          return { tag: c.tagName, txt: c.textContent.replace(/\s+/g, ' ').trim().slice(0, 40),
            box: r(c), bg: s.backgroundColor, fw: s.fontWeight, ta: s.textAlign, va: s.verticalAlign,
            cls: c.className || undefined,
            icona: svg ? (svg.getAttribute('href') || '').split('#')[1] : undefined,
            iconaCol: svg ? getComputedStyle(svg.parentElement).fill || getComputedStyle(c.querySelector('.icon')).color : undefined }
        })
      }))
      const cap = e => { if (!e) return null; const s = getComputedStyle(e)
        return { cls: e.className, box: r(e), txt: e.textContent.replace(/\s+/g,' ').trim(),
          pad: [px(s.paddingTop),px(s.paddingRight),px(s.paddingBottom),px(s.paddingLeft)],
          mar: [px(s.marginTop),px(s.marginRight),px(s.marginBottom),px(s.marginLeft)],
          fs: px(s.fontSize), lh: px(s.lineHeight), fw: s.fontWeight, col: s.color,
          side: s.captionSide, bt: s.borderTopWidth, bb: s.borderBottomWidth, bc: s.borderTopColor,
          html: e.innerHTML.replace(/\s+/g,' ').trim().slice(0, 220) } }
      // colonne = i figli diretti della .row del fieldset
      const rowFs = pill.querySelector('fieldset > .row')
      const colonne = [...rowFs.children].map(col => {
        const s = getComputedStyle(col)
        const t = col.querySelector('table')
        const wrap = col.querySelector('.table-wrap')
        const fc = col.querySelector('figcaption')
        const fig = col.querySelector('figure')
        return { cls: col.className, box: r(col), mar: [px(s.marginTop),px(s.marginRight),px(s.marginBottom),px(s.marginLeft)],
          h3: col.querySelector('h3') ? { txt: col.querySelector('h3').textContent.trim(), box: r(col.querySelector('h3')) } : null,
          figure: fig ? { cls: fig.className, box: r(fig) } : null,
          figcaption: cap(fc),
          wrap: wrap ? { cls: wrap.className, box: r(wrap), of: getComputedStyle(wrap).overflowX,
                         bord: [getComputedStyle(wrap).borderTopWidth, getComputedStyle(wrap).borderBottomWidth].join('/'),
                         bc: getComputedStyle(wrap).borderTopColor } : null,
          tabella: t ? { cls: t.className, box: r(t), caption: cap(t.querySelector('caption')), righe: celle(t) } : null }
      })
      return { pill: r(pill), colonne }
    })
    await pg.close()
  }
} finally { await b.close(); srv.kill(); try { rmSync(join(KIT, slug)) } catch {} }
writeFileSync(new URL('./uiform-table-celle.json', import.meta.url), JSON.stringify(out, null, 1))
console.log('scritto scratchpad/uiform-table-celle.json')
