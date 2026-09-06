// La pillola [2] «GenericForm - Table» di `ui-elements-form`, misurata dal DOM
// alle quattro bande. Serve a decidere il MODELLO prima di comporre: quante
// tabelle, quante colonne ciascuna, e se le larghezze di colonna sono uguali —
// perche' Figma divide lo spazio libero fra i figli `FILL` in parti UGUALI, e
// una tabella `table-layout: auto` con colonne proporzionali al contenuto non e'
// esprimibile senza una variabile per modo sulla `width` di una main dedicata.
//
// Non tocca `kit-altezze.tsv` (a differenza di `scatta_pagine.mjs`).
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { rmSync, writeFileSync } from 'node:fs'
import { preparaPagina, attendiImmagini } from '../tools/gate/eager.mjs'
import { trovaChromium } from '../tools/gate/chromium.mjs'
const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8262
const slug = '__uiform_table.html'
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
      const r = e => { const b = e.getBoundingClientRect(); return { x: Math.round(b.x*100)/100, y: Math.round(b.y*100)/100, w: Math.round(b.width*100)/100, h: Math.round(b.height*100)/100 } }
      const px = v => Math.round(parseFloat(v)*100)/100
      const pill = [...document.querySelectorAll('main .main-pills')].find(p => (p.querySelector('h2')||{}).textContent?.includes('Table'))
      const desc = (e, d = 0) => {
        const cs = getComputedStyle(e)
        const o = { tag: e.tagName, cls: e.className || '', ...r(e),
          mar: [px(cs.marginTop), px(cs.marginRight), px(cs.marginBottom), px(cs.marginLeft)],
          pad: [px(cs.paddingTop), px(cs.paddingRight), px(cs.paddingBottom), px(cs.paddingLeft)] }
        if (cs.backgroundColor !== 'rgba(0, 0, 0, 0)') o.bg = cs.backgroundColor
        if (cs.borderTopWidth !== '0px' || cs.borderBottomWidth !== '0px' || cs.borderLeftWidth !== '0px')
          o.bord = [cs.borderTopWidth, cs.borderRightWidth, cs.borderBottomWidth, cs.borderLeftWidth].join('/') + ' ' + cs.borderTopColor
        if (cs.borderCollapse === 'collapse') o.collapse = 1
        if (e.tagName === 'TABLE') o.layout = cs.tableLayout
        const t = [...e.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent.trim()).join(' ').trim()
        if (t) { o.txt = t.slice(0, 60); o.fs = px(cs.fontSize); o.lh = px(cs.lineHeight); o.fw = cs.fontWeight; o.col = cs.color; o.ta = cs.textAlign }
        if (d < 4) o.figli = [...e.children].map(c => desc(c, d + 1))
        return o
      }
      // le dieci tabelle, con le colonne della prima riga
      const tabelle = [...pill.querySelectorAll('table')].map((t, i) => ({
        i, cls: t.className, ...r(t), layout: getComputedStyle(t).tableLayout,
        wrap: r(t.parentElement), wrapCls: t.parentElement.className,
        caption: t.querySelector('caption') ? { ...r(t.querySelector('caption')), cls: t.querySelector('caption').className } : null,
        righe: t.rows.length,
        colonne: [...(t.rows[0] ? t.rows[0].cells : [])].map(c => ({ tag: c.tagName, w: Math.round(c.getBoundingClientRect().width*100)/100, txt: c.textContent.trim().slice(0,18) })),
        hRighe: [...t.rows].map(x => Math.round(x.getBoundingClientRect().height*100)/100)
      }))
      return { pill: r(pill), albero: desc(pill), tabelle }
    })
    await pg.close()
  }
} finally { await b.close(); srv.kill(); try { rmSync(join(KIT, slug)) } catch {} }
writeFileSync(new URL('./uiform-table.json', import.meta.url), JSON.stringify(out, null, 1))
console.log('scritto scratchpad/uiform-table.json')
