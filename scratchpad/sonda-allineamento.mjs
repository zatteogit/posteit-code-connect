// `text-align` e composizione di `.abstract-advantage` sulle 11 pagine concept.
// La nota «a xs testo sotto e centrato» del 06/08 va verificata: lo screenshot
// del kit a 375 mostra titolo e sottotitolo allineati a SINISTRA in tutti e due
// i concept, e prezzo/bottone AFFIANCATI (`col-xs-6` + `col-xs-6`), non
// impilati col bottone centrato.
import { readdirSync, existsSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'

const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8109
const LARGHEZZE = [375, 768, 992, 1200]
const PAGINE = ['a01-elenco', 'a02-elenco-np', 'a03-tabella', 'a04-base', 'a05-boxed', 'a06-promo', 'b01-elenco', 'b05-base']

function trovaChromium() {
  for (const d of readdirSync('/opt/pw-browsers')) {
    for (const c of [join('/opt/pw-browsers', d, 'chrome-linux', 'chrome'), join('/opt/pw-browsers', d, 'chrome-linux', 'headless_shell')]) {
      if (existsSync(c)) return c
    }
  }
  throw new Error('Chromium non trovato')
}

const SONDA = () => {
  const r2 = n => Math.round(n * 10) / 10
  const A = document.querySelector('#content-abstract')
  const B = A.getBoundingClientRect()
  const box = el => { const r = el.getBoundingClientRect(); return `${r2(r.x - B.x)},${r2(r.y - B.y)} ${r2(r.width)}x${r2(r.height)}` }
  const ta = el => el ? getComputedStyle(el).textAlign : null
  const adv = A.querySelector('.abstract-advantage')
  const celle = adv ? [...adv.querySelector('.row').children].map(c => ({ cls: c.className, box: box(c), ta: ta(c) })) : []
  const btn = A.querySelector('.btn-container')
  return {
    h1: { ta: ta(A.querySelector('h1')), box: box(A.querySelector('h1')) },
    sub: A.querySelector('.abstract-subtitle') ? { ta: ta(A.querySelector('.abstract-subtitle')), box: box(A.querySelector('.abstract-subtitle')) } : null,
    abstract: ta(A.querySelector('.abstract')),
    advantage: adv ? { ta: ta(adv), box: box(adv) } : null,
    btnContainer: btn ? { cls: btn.className, ta: ta(btn), box: box(btn) } : null,
    celle,
  }
}

const risultati = {}
const { chromium } = await import('playwright-core')
const server = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 700))
const browser = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
try {
  for (const p of PAGINE) {
    const slug = `__gate_concept_${p.replace(/-/g, '_')}.html`
    execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), `/pages/posteit/scheda-concept-${p}.shtml`, slug], { cwd: ROOT })
    risultati[p] = {}
    for (const L of LARGHEZZE) {
      const page = await browser.newPage({ viewport: { width: L, height: 900 }, deviceScaleFactor: 1 })
      await page.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'domcontentloaded' })
      await page.waitForTimeout(300)
      risultati[p][L] = await page.evaluate(SONDA)
      await page.close()
    }
    console.error('misurata', p)
  }
} finally { await browser.close(); server.kill() }

writeFileSync(join(ROOT, 'scratchpad', 'allineamento.json'), JSON.stringify(risultati, null, 1))
for (const p of PAGINE) {
  console.log('\n=== ' + p)
  for (const L of LARGHEZZE) {
    const r = risultati[p][L]
    console.log(` ${String(L).padEnd(5)} h1=${r.h1.ta} sub=${r.sub && r.sub.ta} adv=${r.advantage && r.advantage.ta} btn=${r.btnContainer && r.btnContainer.ta} «${r.btnContainer && r.btnContainer.cls}»`)
    for (const c of r.celle) console.log(`        · ${c.box.padEnd(22)} ta=${String(c.ta).padEnd(6)} ${c.cls}`)
  }
}
