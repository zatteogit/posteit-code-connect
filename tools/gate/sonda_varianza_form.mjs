// Stress «senza detach» (23/09): quali FORME assume un controllo di form nel kit?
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
const PORTA = 8291
const LARG = [1334, 414]
const pagine = readFileSync(join(ROOT, 'scratchpad', 'pagine.tsv'), 'utf8').trim().split('\n').map(r => r.split('\t'))

const RACCOGLI = () => {
  const vis = e => { const s = getComputedStyle(e); if (s.display === 'none' || s.visibility === 'hidden') return false
    const b = e.getBoundingClientRect(); return b.width > 1 && b.height > 1 }
  const cls = e => String((e.className && e.className.baseVal !== undefined) ? e.className.baseVal : e.className || '')
  const out = {}
  for (const g of document.querySelectorAll('.form-group')) {
    if (!vis(g)) continue
    const ctrl = g.querySelector('input:not([type=hidden]):not([type=radio]):not([type=checkbox]), select, textarea')
    const chk = g.querySelectorAll('input[type=radio], input[type=checkbox]')
    let tipo = 'altro'
    if (g.closest('.form-otp') || g.querySelector('.input-group-otp')) tipo = 'otp'
    else if (ctrl && ctrl.tagName === 'SELECT') tipo = 'select'
    else if (ctrl && ctrl.tagName === 'TEXTAREA') tipo = 'textarea'
    else if (ctrl) tipo = 'input:' + (ctrl.getAttribute('type') || 'text')
    else if (chk.length) tipo = (chk[0].type) + '×' + (chk.length > 3 ? '4+' : chk.length)
    const lab = [...g.querySelectorAll('label, legend, .label-like')].find(e => vis(e) && !/sr-only/.test(cls(e)))
    const labIcona = lab && lab.querySelector('.icon, img, svg') ? 1 : 0
    const aiuto = [...g.querySelectorAll('.help-block, small, .form-text, .supporting-text')].filter(vis)
    const ig = g.querySelector('.input-group')
    const addon = ig ? [...ig.querySelectorAll('.input-group-addon, .input-group-btn')].filter(vis).map(a => {
      const pos = a.compareDocumentPosition(ctrl || a) & Node.DOCUMENT_POSITION_FOLLOWING ? 'prima' : 'dopo'
      const cosa = a.querySelector('button, .btn') ? 'bottone' : a.querySelector('.icon, svg, img') ? 'icona' : 'testo'
      return pos + '-' + cosa }) : []
    const icoCtrl = ctrl ? [...(ctrl.parentElement ? ctrl.parentElement.querySelectorAll(':scope > .icon, :scope > button, :scope > .form-control-feedback') : [])].filter(vis).length : 0
    const tooltip = g.querySelector('[data-toggle=tooltip], [data-toggle=popover], .icon-info, .tooltip-trigger') ? 1 : 0
    const contatore = g.querySelector('.counter, .char-counter, [class*=counter]') ? 1 : 0
    const stato = /has-error/.test(cls(g)) ? 'errore' : /has-success/.test(cls(g)) ? 'valido' : /has-warning/.test(cls(g)) ? 'avviso' : '-'
    const dis = (ctrl && (ctrl.disabled || ctrl.readOnly)) || /disabled/.test(cls(g)) ? 1 : 0
    const k = [tipo, 'lab=' + (lab ? 1 : 0) + (labIcona ? '+ico' : ''), 'aiuto=' + aiuto.length,
      'addon=' + (addon.join(',') || '-'), 'icoInCampo=' + icoCtrl, 'tooltip=' + tooltip, 'cont=' + contatore,
      'stato=' + stato, 'dis=' + dis, 'abs=' + (/form-group-abs/.test(cls(g)) ? 1 : 0)].join(' | ')
    const d = (out[k] = out[k] || { n: 0, esempi: [] })
    d.n++
    if (d.esempi.length < 3) d.esempi.push((lab ? lab.textContent.trim().slice(0, 30) : '') + ' ‹' + cls(g).slice(0, 50) + '›')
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
    const slug = `__var_${nome.replace(/[^a-z0-9]/gi, '_')}.html`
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
writeFileSync(join(ROOT, 'scratchpad', 'detach', 'varianza-form.json'), JSON.stringify({ pagine: pagine.length, saltate, righe }, null, 1))
console.log('firme=' + righe.length + ' pagine=' + pagine.length + ' saltate=' + saltate.length)
for (const r of righe) console.log(String(r.pagine.length).padStart(3), String(r.n).padStart(4), r.firma, ' ·', r.esempi[0] || '')
