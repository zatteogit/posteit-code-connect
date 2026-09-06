// Le due pillole Buttons di `ui-elements-form` ([10] Light, [11] Dark), misurate
// dal DOM alle quattro bande. Sono una vetrina regolare: h3 (+ 2 <p> di prosa nel
// dark), poi 17 sezioni «h4 + due .btn-container da 3 bottoni».
//
// Non tocca `kit-altezze.tsv` (a differenza di `scatta_pagine.mjs`).
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { rmSync, writeFileSync } from 'node:fs'
import { preparaPagina, attendiImmagini } from '../tools/gate/eager.mjs'
import { trovaChromium } from '../tools/gate/chromium.mjs'
const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8253
const slug = '__uiform_btn.html'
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
      const res = []
      document.querySelectorAll('.main-pills').forEach(pill => {
        const h3 = pill.querySelector('h3.area-heading')
        if (!h3 || !/^Buttons - /.test(h3.textContent.trim())) return
        const wrap = pill.querySelector('.main-pills-wrap')
        const riga = pill.querySelector('.main-pills-wrap > .row')
        const colonne = [...riga.children]
        const figli = colonne.flatMap((col, ic) => [...col.children].map(e => {
          const o = { tag: e.tagName, cls: e.className, ...box(e), mar: m(e), pad: p(e) }
          if (e.classList.contains('btn-container')) {
            o.btn = [...e.children].map(x => {
              const cs = getComputedStyle(x)
              return { t: x.tagName, cls: x.className, txt: x.textContent.trim().slice(0, 26), ...box(x),
                mar: m(x), pad: p(x), fs: cs.fontSize, lh: cs.lineHeight, fw: cs.fontWeight,
                bg: cs.backgroundColor, col: cs.color, bw: cs.borderTopWidth, bc: cs.borderTopColor,
                rad: cs.borderTopLeftRadius, di: cs.display, fl: cs.float, op: cs.opacity,
                svg: x.querySelector('svg') ? box(x.querySelector('svg')) : null }
            })
          } else o.txt = e.textContent.trim().slice(0, 60)
          o.col = ic; o.colCls = col.className
          return o
        }))
        res.push({ titolo: h3.textContent.trim(), pill: { ...box(pill), mar: m(pill), pad: p(pill),
          bg: getComputedStyle(pill).backgroundColor, bw: getComputedStyle(pill).borderTopWidth,
          bc: getComputedStyle(pill).borderTopColor },
          wrap: { ...box(wrap), pad: p(wrap) }, h3: { ...box(h3), mar: m(h3) },
          riga: { ...box(riga), mar: m(riga) },
          colonne: colonne.map(c => ({ cls: c.className, ...box(c), mar: m(c), pad: p(c) })), figli })
      })
      return res
    })
    console.log(W, out[W].map(r => r.titolo + ' h=' + r.pill.h + ' col=' + r.colonne.length + ' figli=' + r.figli.length).join(' | '))
    await pg.close()
  }
} finally { await b.close(); srv.kill(); try { rmSync(join(KIT, slug)) } catch {} }
writeFileSync(join(ROOT, 'scratchpad/uiform-btn.json'), JSON.stringify(out))
