// Ogni <a> che rende dentro un contenitore .mode-dark: colore, decorazione, e la classe
// che ce lo mette. Confronto con gli stessi <a> in contesto chiaro.
import { readdirSync, existsSync } from 'node:fs'; import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
const ROOT = new URL('..', import.meta.url).pathname, KIT = join(ROOT, 'kit_posteit_current'), PORTA = 8171
function chr() { for (const d of readdirSync('/opt/pw-browsers')) for (const c of [join('/opt/pw-browsers', d, 'chrome-linux', 'chrome'), join('/opt/pw-browsers', d, 'chrome-linux', 'headless_shell')]) if (existsSync(c)) return c }
const { chromium } = await import('playwright-core')
const s = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' }); await new Promise(r => setTimeout(r, 700))
const b = await chromium.launch({ executablePath: chr(), args: ['--no-sandbox'] })
const pagine = ['scheda-concept-b01-elenco','scheda-concept-b02-base','scheda-concept-b03-tabella','scheda-concept-b04-boxed','scheda-concept-b05-elenco-np','scheda-concept-a01-elenco','home','scheda']
for (const nome of pagine) {
  const slug = '__gate_ld_' + nome + '.html'
  try { execFileSync('python3', [join(ROOT,'tools','ssi_inline.py'), '/pages/posteit/' + nome + '.shtml', slug], { cwd: ROOT }) } catch { console.log(nome, 'KO'); continue }
  const pg = await b.newPage({ viewport: { width: 1200, height: 900 } })
  await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle' })
  const r = await pg.evaluate(() => {
    const out = { dark: [], chiaro: [] }
    for (const a of Array.from(document.querySelectorAll('a'))) {
      const rb = a.getBoundingClientRect()
      if (!rb.width || !rb.height) continue          // non reso
      const c = getComputedStyle(a)
      const dark = !!a.closest('.mode-dark')
      const voce = { classi: (a.className || '(nessuna)').slice(0, 46),
        testo: a.textContent.trim().replace(/\s+/g,' ').slice(0, 24),
        colore: c.color, deco: c.textDecorationLine, antenato: (a.parentElement.className || '').slice(0, 34) }
      out[dark ? 'dark' : 'chiaro'].push(voce)
    }
    // dedup per firma
    const uniq = v => { const m = new Map(); for (const x of v) { const k = x.classi + '|' + x.colore + '|' + x.deco; if (!m.has(k)) m.set(k, { ...x, n: 0 }); m.get(k).n++ } return [...m.values()] }
    return { dark: uniq(out.dark), chiaro: uniq(out.chiaro).slice(0, 6), nDark: out.dark.length, nChiaro: out.chiaro.length }
  })
  await pg.close()
  console.log('\n== ' + nome + ' == a resi: ' + r.nDark + ' dark / ' + r.nChiaro + ' chiari')
  r.dark.forEach(x => console.log('  DARK  ', JSON.stringify(x)))
  if (!r.dark.length) r.chiaro.slice(0,3).forEach(x => console.log('  chiaro', JSON.stringify(x)))
}
await b.close(); s.kill()
