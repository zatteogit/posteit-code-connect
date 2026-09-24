// Stress «senza detach» (23/09): quali FORME assume una voce radio/checkbox nel kit?
// Ogni forma distinta e' una cosa che chi compone deve poter ottenere dal componente
// Figma senza staccarlo. Firma per .form-group visibile: tipo di controllo, etichetta,
// aiuto, addon (icona/testo, prima/dopo), tooltip, contatore, stato, disabilitato.
import { readFileSync, writeFileSync, unlinkSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { preparaPagina, attendiImmagini } from './eager.mjs'
import { trovaChromium } from './chromium.mjs'
const ROOT = new URL('../..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8294
const LARG = [1334, 414]
const pagine = readFileSync(join(ROOT, 'scratchpad', 'pagine.tsv'), 'utf8').trim().split('\n').map(r => r.split('\t'))

const RACCOGLI = () => {
  const vis = e => { const s = getComputedStyle(e); if (s.display === 'none' || s.visibility === 'hidden') return false
    const b = e.getBoundingClientRect(); return b.width > 1 && b.height > 1 }
  const cls = e => String((e.className && e.className.baseVal !== undefined) ? e.className.baseVal : e.className || '')
  const out = {}
  for (const inp of document.querySelectorAll('input[type=radio], input[type=checkbox]')) {
    const voce = inp.closest('.form-check, .checkbox, .radio, .switch, label, li, .toggle') || inp.parentElement
    const lab = inp.id ? document.querySelector('label[for="' + inp.id + '"]') : inp.closest('label')
    const vivo = [voce, lab].filter(Boolean).find(vis)
    if (!vivo) continue
    const cont = lab || voce
    const k = [inp.type,
      'switch=' + (voce.closest('.switch, .form-switch') ? 1 : 0),
      'link=' + (cont.querySelector('a') ? 1 : 0),
      'grassetto=' + (cont.querySelector('strong, b') ? 1 : 0),
      'descr=' + ((voce.querySelector('small, .note, .help-block, p') && vis(voce.querySelector('small, .note, .help-block, p'))) ? 1 : 0),
      'icona=' + (cont.querySelector('.icon, svg, img') ? 1 : 0),
      'righe=' + (cont.getBoundingClientRect().height > 30 ? '2+' : 1),
      'dis=' + (inp.disabled ? 1 : 0),
      'errore=' + (voce.closest('.has-error') ? 1 : 0),
      'inline=' + (voce.closest('.form-inline, .radio-inline, .checkbox-inline') ? 1 : 0),
      'card=' + (voce.closest('.card-selection, .box-selection, .panel-selection, [class*=selection]') ? 1 : 0)].join(' | ')
    const d = (out[k] = out[k] || { n: 0, esempi: [] })
    d.n++
    if (d.esempi.length < 3) d.esempi.push((cont.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 40) + ' ‹' + cls(voce).slice(0, 40) + '›')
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
    const slug = `__tog_${nome.replace(/[^a-z0-9]/gi, '_')}.html`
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
writeFileSync(join(ROOT, 'scratchpad', 'detach', 'varianza-toggle.json'), JSON.stringify({ pagine: pagine.length, saltate, righe }, null, 1))
console.log('firme=' + righe.length + ' pagine=' + pagine.length + ' saltate=' + saltate.length)
for (const r of righe) console.log(String(r.pagine.length).padStart(3), String(r.n).padStart(4), r.firma, ' ·', r.esempi[0] || '')
