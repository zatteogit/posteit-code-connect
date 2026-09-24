// SONDA DEL BOTTONE DI SOLA ICONA E DEL TAG — le due verifiche che la prosa
// chiedeva e che nessuno aveva fatto (RESIDUI §112 g), piu' il disco della
// list-check.
//
// PERCHE' ESISTE. Due descrizioni di variabile dichiaravano una verifica mai
// eseguita: `component/button/icon/padding` chiudeva con «Verify value against
// production render» e `radius/large` con «verificarlo al ciclo dei tag». Una
// verifica dichiarata e non fatta non e' un dubbio: e' una cache che invecchia,
// e finche' non si misura i due token restano «da verificare» per sempre.
//
// CHE COSA MISURA, dal DOM RENDERIZZATO e non dal CSS
//   · ogni `.btn-cta`: scatola, padding risolto, bordo, raggio e scatola
//     dell'icona dentro — a quattro larghezze, perche' `.btn-responsive` cambia
//     taglia con la banda e il CSS da solo non lo dice;
//   · ogni `.tag`: raggio dichiarato, scatola e padding;
//   · lo `::before` di `.list-check li`: raggio, scatola e fondo.
//
// CHE COSA HA DETTO (19/09, giro 403)
//   · `.btn-cta` rende 52x52 con padding 2 / 13,008 e un'icona da 24; `.btn-xs`
//     e `.btn-xxs` 30x30 con padding 2; `.btn-responsive` **36 a 414 e 768, 52 a
//     1024 e 1334** — e in Figma quella taglia e' congelata a 36 (RESIDUI §113);
//   · `.tag` dichiara `border-radius: 1rem`, cioe' esattamente il 16 di
//     `radius/large`: la verifica chiude, il token e' giusto;
//   · il disco della list-check dichiara **24** su una scatola da 16, cioe' un
//     cerchio per saturazione: li' il carrier fedele e' `radius/full`.
//
// USO
//   node tools/gate/sonda_btn_icon.mjs
import { unlinkSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { chromium } from 'playwright-core'
import { preparaPagina, attendiImmagini } from './eager.mjs'
import { trovaChromium } from './chromium.mjs'

const ROOT = '/home/user/posteit-code-connect'
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8377
const LARG = [414, 768, 1024, 1334]
const PAGINE = [
  ['ui-elements-form', '/pages/ui-elements-form.shtml'],
  ['scheda-default', '/pages/posteit/scheda-default.shtml'],
  ['landing', '/pages/posteit-area/landing/landing.shtml'],
]

const RACCOGLI = () => {
  const r3 = n => Math.round(n * 1000) / 1000
  const box = e => { const b = e.getBoundingClientRect(); return [r3(b.width), r3(b.height)] }
  const px = v => r3(parseFloat(v) || 0)
  const out = { btnCta: {}, tag: {}, check: {} }
  const agg = (o, k) => { o[k] = (o[k] || 0) + 1 }

  for (const e of document.querySelectorAll('a.btn-cta, button.btn-cta, .btn-cta')) {
    const s = getComputedStyle(e)
    const [w, h] = box(e)
    if (!w || !h) continue
    const ico = e.querySelector('.icon, svg, img')
    const ib = ico ? box(ico) : null
    const cls = String(e.className || '').split(/\s+/).filter(c => /^btn/.test(c)).join('.')
    agg(out.btnCta, [
      cls,
      'box=' + w + 'x' + h,
      'pad=' + [s.paddingTop, s.paddingRight, s.paddingBottom, s.paddingLeft].map(px).join('/'),
      'bordo=' + px(s.borderTopWidth),
      'r=' + s.borderTopLeftRadius,
      'icona=' + (ib ? ib.join('x') : 'nessuna'),
    ].join(' | '))
  }

  for (const e of document.querySelectorAll('.tag')) {
    const s = getComputedStyle(e)
    const [w, h] = box(e)
    if (!w || !h) continue
    agg(out.tag, ['r=' + s.borderTopLeftRadius, 'box=' + w + 'x' + h,
      'pad=' + [s.paddingTop, s.paddingRight, s.paddingBottom, s.paddingLeft].map(px).join('/')].join(' | '))
  }

  for (const li of document.querySelectorAll('.list-check li, ul.list-check > li')) {
    const b = getComputedStyle(li, '::before')
    if (!b || b.content === 'none') continue
    agg(out.check, ['r=' + b.borderTopLeftRadius, 'w=' + px(b.width) + 'x' + px(b.height),
      'bg=' + b.backgroundColor].join(' | '))
  }
  return out
}

const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 900))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
const tot = { btnCta: {}, tag: {}, check: {} }
const saltate = []
const artefatti = []
try {
  for (const [nome, path] of PAGINE) {
    const slug = `__dv_${nome.replace(/[^a-z0-9]/gi, '_')}.html`
    try { execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), path, slug], { cwd: ROOT }) }
    catch (e) { saltate.push(nome + ': ssi ' + e.message); continue }
    artefatti.push(join(KIT, slug))
    for (const L of LARG) {
      const pg = await b.newPage({ viewport: { width: L, height: 1000 }, deviceScaleFactor: 1 })
      try {
        await preparaPagina(pg)
        await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 45000 })
        await attendiImmagini(pg)
        await pg.waitForTimeout(120)
        const r = await pg.evaluate(RACCOGLI)
        for (const fam of ['btnCta', 'tag', 'check'])
          for (const [k, v] of Object.entries(r[fam])) {
            const key = nome + '@' + L + ' ' + k
            tot[fam][key] = (tot[fam][key] || 0) + v
          }
      } catch (e) { saltate.push(nome + '@' + L + ': ' + e.message) }
      await pg.close()
    }
    process.stderr.write('· ' + nome + '\n')
  }
} finally {
  await b.close(); srv.kill()
  for (const f of artefatti) { try { unlinkSync(f) } catch (e) {} }
}
const stampa = (t, o) => { console.log('\n=== ' + t + ' (' + Object.keys(o).length + ' firme) ===')
  for (const [k, v] of Object.entries(o).sort()) console.log(String(v).padStart(4) + '×  ' + k) }
stampa('btn-cta', tot.btnCta)
stampa('.tag', tot.tag)
stampa('list-check ::before', tot.check)
if (saltate.length) console.log('\n⚠ SALTATE ' + saltate.length + '\n' + saltate.join('\n'))
