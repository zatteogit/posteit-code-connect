// Altezze di forma di `ui-elements-form`: documento, header, main, footer, hero,
// il blocco `.content` e le pillole. Sonda dedicata perche' `scatta_pagine.mjs`
// riscrive `kit-altezze.tsv` come effetto collaterale, e quella e' base derivata.
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { rmSync } from 'node:fs'
import { preparaPagina, attendiImmagini } from '../tools/gate/eager.mjs'
import { trovaChromium } from '../tools/gate/chromium.mjs'
const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8251
const slug = '__uiform_forma.html'
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), '/pages/ui-elements-form.shtml', slug], { cwd: ROOT })
const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
try {
  for (const W of [414, 768, 1024, 1334]) {
    const pg = await b.newPage({ viewport: { width: W, height: 1000 } })
    await preparaPagina(pg)
    await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 60000 })
    await attendiImmagini(pg)
    const r = await pg.evaluate(() => {
      const n = x => Math.round(x * 10000) / 10000
      const h = e => e ? n(e.getBoundingClientRect().height) : null
      const fondo = Math.max(...[...document.body.children].map(e => e.getBoundingClientRect().bottom))
      const main = document.querySelector('main')
      const blocchi = main ? [...main.children] : []
      const content = blocchi.find(e => e.classList.contains('content') && !e.id)
        || blocchi.filter(e => e.classList.contains('content')).pop()
      const pill = content ? [...content.querySelectorAll(':scope .main-pills')] : []
      const cs = content && getComputedStyle(content)
      return { documento: n(fondo), header: h(document.querySelector('header, .navbar')),
        main: h(main), footer: h(document.querySelector('footer')),
        blocchiMain: blocchi.map(e => (e.id || e.className).slice(0, 30) + '=' + h(e)),
        content: h(content), contentPb: cs && cs.paddingBottom,
        nPillole: pill.length,
        sommaPillole: n(pill.reduce((s, p) => s + p.getBoundingClientRect().height, 0)),
        mbPillola: pill.length ? getComputedStyle(pill[0]).marginBottom : null }
    })
    console.log(W, JSON.stringify(r))
    await pg.close()
  }
} finally { await b.close(); srv.kill(); try { rmSync(join(KIT, slug)) } catch {} }
