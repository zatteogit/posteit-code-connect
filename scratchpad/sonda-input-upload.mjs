// `.input-upload` — il caricamento a documento SINGOLO, misurato dal kit.
// La pagina che lo rende e' `ui-elements-form.shtml`, che oggi sta fuori dal
// ciclo (RESIDUI voce 14-ter): si serve e si misura come le altre.
import { execFileSync, spawn } from 'node:child_process'
import { preparaPagina, attendiImmagini } from '/home/user/posteit-code-connect/tools/gate/eager.mjs'
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs'
const ROOT = '/home/user/posteit-code-connect/'
const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', '8267'], { cwd: ROOT + 'kit_posteit_current', stdio: 'ignore' })
await new Promise(r => setTimeout(r, 900))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
execFileSync('python3', [ROOT + 'tools/ssi_inline.py', 'pages/ui-elements-form.shtml', '__iu.html'], { cwd: ROOT })
for (const L of [414, 768, 1024, 1334]) {
  const pg = await b.newPage({ viewport: { width: L, height: 1000 } })
  await preparaPagina(pg)
  await pg.goto('http://127.0.0.1:8267/__iu.html', { waitUntil: 'networkidle', timeout: 45000 })
  await attendiImmagini(pg)
  const r = await pg.evaluate(() => {
    const r2 = n => Math.round(n * 100) / 100
    const bx = e => { const b = e.getBoundingClientRect(); return r2(b.width) + 'x' + r2(b.height) }
    const u = document.querySelector('.input-upload')
    if (!u) return null
    const grp = u.closest('.form-group')
    const lab = u.querySelector('.control-label'), span = lab && lab.querySelector('span')
    const inp = u.querySelector('input[type=text]'), add = u.querySelector('.input-group-addon')
    const svg = add && add.querySelector('svg'), ig = u.querySelector('.input-group')
    const btn = grp && grp.closest('.row') && grp.closest('.row').querySelector('.btn')
    const st = e => { const s = getComputedStyle(e); return {
      box: bx(e), fs: r2(parseFloat(s.fontSize)), lh: s.lineHeight, fw: s.fontWeight, col: s.color,
      bb: s.borderBottomWidth + ' ' + s.borderBottomColor,
      pad: [s.paddingTop, s.paddingRight, s.paddingBottom, s.paddingLeft].map(v => r2(parseFloat(v))).join('/') } }
    const lista = document.querySelector('.list-file')
    return { formGroup: grp && bx(grp), inputUpload: bx(u), inputGroup: ig && bx(ig),
      label: lab && st(lab), span: span && st(span), input: inp && st(inp),
      addon: add && st(add), svg: svg && bx(svg),
      bottone: btn && { ...st(btn), testo: btn.textContent.trim(), x: r2(btn.getBoundingClientRect().x) },
      xInput: inp && r2(inp.getBoundingClientRect().x), xAddon: add && r2(add.getBoundingClientRect().x),
      lista: lista && { box: bx(lista), voci: lista.querySelectorAll('li').length,
        prima: lista.querySelector('li') && bx(lista.querySelector('li')) } }
  })
  console.log('== ' + L + '\n' + JSON.stringify(r, null, 1))
  await pg.close()
}
await b.close(); srv.kill()
