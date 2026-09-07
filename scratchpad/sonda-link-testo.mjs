// SONDA — larghezza dell'INCHIOSTRO del testo «Quid nostrur» e scomposizione dell'.a (07/09).
// Serve a separare «manca il padding» da «il testo e' piu' largo».
import { join } from 'node:path'
import { rmSync } from 'node:fs'
import { execFileSync, spawn } from 'node:child_process'
import { preparaPagina, attendiImmagini } from '../tools/gate/eager.mjs'
import { trovaChromium } from '../tools/gate/chromium.mjs'
const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8391

const RACCOGLI = () => {
  const r2 = n => Math.round(n * 1000) / 1000
  const a = [...document.querySelectorAll('a.btn.btn-link')].find(x => /Quid nostrur/.test(x.textContent))
  if (!a) return { errore: 'link non trovato' }
  const s = getComputedStyle(a)
  const ra = a.getBoundingClientRect()
  const icona = a.querySelector('.icon'); const ri = icona.getBoundingClientRect()
  // il nodo di testo: primo figlio di tipo TEXT_NODE
  const tn = [...a.childNodes].find(n => n.nodeType === 3 && n.textContent.trim())
  const rg = document.createRange(); rg.selectNodeContents(tn)
  const rt = rg.getBoundingClientRect()
  // la sola parola, senza il whitespace attorno
  const t = tn.textContent
  const i0 = t.indexOf('Quid'), i1 = t.indexOf('nostrur') + 'nostrur'.length
  const rg2 = document.createRange(); rg2.setStart(tn, i0); rg2.setEnd(tn, i1)
  const rp = rg2.getBoundingClientRect()
  const btn = a.previousElementSibling
  const rb = btn ? btn.getBoundingClientRect() : null
  return {
    a: { x: r2(ra.x), w: r2(ra.width), h: r2(ra.height), pad: s.padding, fs: s.fontSize, lh: s.lineHeight, fw: s.fontWeight, ls: s.letterSpacing, ff: s.fontFamily },
    nodoTesto: { raw: JSON.stringify(t), x: r2(rt.x), w: r2(rt.width) },
    parola: { x: r2(rp.x), w: r2(rp.width) },
    icona: { x: r2(ri.x), w: r2(ri.width), m: getComputedStyle(icona).margin },
    bottone: rb ? { x: r2(rb.x), w: r2(rb.width), fine: r2(rb.x + rb.width) } : null,
    gapBordoBottone_inizioParola: rb ? r2(rp.x - (rb.x + rb.width)) : null,
    gapParola_icona: r2(ri.x - (rp.x + rp.width)),
    codaDopoIcona: r2((ra.x + ra.width) - (ri.x + ri.width)),
  }
}
const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 900))
const br = await chromium.launch({ executablePath: trovaChromium() })
const slug = '__lnktxt.html'
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), '/pages/ui-elements-form.shtml', slug], { cwd: ROOT, stdio: ['ignore','ignore','ignore'] })
const fuori = {}
try {
  for (const w of [768, 1024, 1334]) {
    const ctx = await br.newContext({ viewport: { width: w, height: 1000 } })
    const pg = await ctx.newPage(); await preparaPagina(pg)
    await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 60000 })
    await attendiImmagini(pg)
    fuori[w] = await pg.evaluate(RACCOGLI)
    await ctx.close()
  }
} finally { await br.close(); srv.kill(); try { rmSync(join(KIT, slug)) } catch {} }
console.log(JSON.stringify(fuori, null, 1))
