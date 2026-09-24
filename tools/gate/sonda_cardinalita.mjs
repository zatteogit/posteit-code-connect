// Stress «senza detach» (23/09): QUANTI item ripetuti ha, al massimo, ogni famiglia nel kit?
// Senza staccare, Figma lascia cambiare testi, varianti, property e istanze annidate, e
// NASCONDERE i figli; non lascia AGGIUNGERE, togliere o riordinare figli fuori da uno SLOT.
// Quindi il bisogno di stacco che il componente puo' creare e' la CARDINALITA' FISSA: un set
// con N figli ripetuti non-slot va bene solo se N >= il massimo che il kit rende. Questa sonda
// misura quel massimo per contenitore (pagine × 1334), e il join col file dice dove manca uno slot.
import { readFileSync, writeFileSync, unlinkSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { preparaPagina, attendiImmagini } from './eager.mjs'
import { trovaChromium } from './chromium.mjs'
const ROOT = new URL('../..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8295
const LARG = [1334]
const pagine = readFileSync(join(ROOT, 'scratchpad', 'pagine.tsv'), 'utf8').trim().split('\n').map(r => r.split('\t'))

const RACCOGLI = () => {
  const vis = e => { const s = getComputedStyle(e); if (s.display === 'none' || s.visibility === 'hidden') return false
    const b = e.getBoundingClientRect(); return b.width > 1 && b.height > 1 }
  // [etichetta, selettore del contenitore, selettore degli item DENTRO il contenitore]
  const CASI = [
    ['steps', '.steps', ':scope > li'],
    ['chip', '.container-switch', 'input'],
    ['accordion list-check', '.panel-group-accordion .panel-body ul.list-check', ':scope > li'],
    ['card bg-config list', '[class*="bg-config"] ul', ':scope > li'],
    ['comparison offer-box', '.panel-cards-comparison', '.offer-box'],
    ['comparison list', '.panel-cards-comparison ul', ':scope > li'],
    ['otp', '.input-group-otp, .form-otp .input-group', 'input'],
    ['pagination', 'ul.pagination', ':scope > li'],
    ['fedbar', '#content-fedbar ul', ':scope > li'],
    ['navbar azioni', '#content-navbar .navbar-right, #content-navbar ul.nav', ':scope > li'],
    ['offcanvas lista', '.offcanvas ul, [id*="-side"] ul', ':scope > li'],
    ['social-bar', 'ul.social-bar', ':scope > li'],
    ['footer accordion', 'footer .panel-group', ':scope > .panel'],
    ['boxed marks', '[class*="boxed"] [class*="mark"], [class*="boxed"] .logo-list', 'img, svg'],
  ]
  const out = {}
  for (const [et, cSel, iSel] of CASI) {
    for (const c of document.querySelectorAll(cSel)) {
      if (!vis(c)) continue
      let n = 0; try { n = [...c.querySelectorAll(iSel)].filter(vis).length } catch (e) { n = -1 }
      if (!n) continue
      const k = et + ' | ' + n
      const d = (out[k] = out[k] || { n: 0, esempi: [] }); d.n++
      if (d.esempi.length < 2) d.esempi.push((c.className && c.className.baseVal === undefined ? c.className : '').toString().slice(0, 40))
    }
  }
  return out
}

const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
const tot = {}, saltate = [], artefatti = []
try {
  for (const [nome, path] of pagine) {
    const slug = `__card_${nome.replace(/[^a-z0-9]/gi, '_')}.html`
    try { execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), path, slug], { cwd: ROOT, stdio: 'ignore' }) }
    catch (e) { saltate.push(nome + ': ssi'); continue }
    artefatti.push(join(KIT, slug))
    for (const L of LARG) {
      const pg = await b.newPage({ viewport: { width: L, height: 1000 } })
      try {
        await preparaPagina(pg)
        await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 45000 })
        await attendiImmagini(pg)
        const r = await pg.evaluate(RACCOGLI)
        for (const [k, v] of Object.entries(r)) {
          const d = (tot[k] = tot[k] || { n: 0, pagine: new Set(), larghezze: new Set(), esempi: [] })
          d.n += v.n; d.pagine.add(nome); d.larghezze.add(L)
          for (const e of v.esempi) if (d.esempi.length < 4 && !d.esempi.includes(e)) d.esempi.push(e)
        }
      } catch (e) { saltate.push(`${nome}@${L}: ${e.message.slice(0, 60)}`) }
      await pg.close()
    }
  }
} finally { await b.close(); srv.kill(); for (const f of artefatti) { try { unlinkSync(f) } catch (e) {} } }
const righe = Object.entries(tot).map(([k, v]) => ({ firma: k, n: v.n, pagine: [...v.pagine], larghezze: [...v.larghezze], esempi: v.esempi }))
  .sort((a, c) => c.pagine.length - a.pagine.length || c.n - a.n)
writeFileSync(join(ROOT, 'scratchpad', 'detach', 'cardinalita.json'), JSON.stringify({ pagine: pagine.length, saltate, righe }, null, 1))
console.log('firme=' + righe.length + ' pagine=' + pagine.length + ' saltate=' + saltate.length)
for (const r of righe) console.log(String(r.pagine.length).padStart(3), String(r.n).padStart(4), r.firma, ' ·', r.esempi[0] || '')
