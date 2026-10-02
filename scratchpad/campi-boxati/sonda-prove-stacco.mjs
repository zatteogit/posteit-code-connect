// Prova «stacco fra i campi 16 o 24» (commento Figma del 02/10): misure e scatti del pezzo di prova del modulo.
//   (modulo su :8091)  NODE_PATH=$(npm root -g) node scratchpad/campi-boxati/sonda-prove-stacco.mjs
// Per ogni larghezza e ogni stacco: altezza del pezzo, stacchi reali fra le unità (inchiostro → inchiostro), stacco
// interno box → messaggio/nota; a 414 × 896 (e 414 × 748, la finestra con le barre di Safari) quanti campi stanno interi
// nella prima schermata e dove cade «Continua», su una pagina che ha solo intestazione, titolo della sezione e il pezzo.
// Scatti affiancati a scala 1: consegna/nuova-ui-moduli/scatti/prove-stacco-<larghezza>.png. Misure in misure-prove-stacco.json.
import { createRequire } from 'node:module'; import { join, dirname } from 'node:path'; import { writeFileSync, mkdirSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { trovaChromium } from '../../tools/gate/chromium.mjs'
const require = createRequire(join(process.env.NODE_PATH || '', 'x')); const { chromium } = require('playwright')
const QUI = dirname(new URL(import.meta.url).pathname), REPO = join(QUI, '..', '..'), SC = join(REPO, 'consegna/nuova-ui-moduli/scatti'), TMP = join(QUI, 'scatti/prove-stacco')
mkdirSync(TMP, { recursive: true })
const b = await chromium.launch({ executablePath: trovaChromium() }), out = {}
const MODI = ['24', '16', '16-24']
for (const w of [360, 414, 768, 1024, 1440]) {
  const pg = await b.newPage({ viewport: { width: w, height: 896 }, deviceScaleFactor: 1 })
  await pg.goto('http://localhost:8091/prova.html', { waitUntil: 'networkidle' })
  await pg.addStyleTag({ content: '.fascia-prova,.back-to-top{display:none!important} *{animation:none!important;transition:none!important}' })
  out[w] = {}
  for (const m of MODI) {
    await pg.click(`input[name=prova-stacco][value="${m}"]`, { force: true })
    await pg.waitForTimeout(150)
    out[w][m] = await pg.evaluate(() => {
      const P = document.getElementById('pst-pezzo'), R = e => e.getBoundingClientRect()
      const vis = e => { const r = R(e); return r.width > 0 && r.height > 0 && getComputedStyle(e).visibility !== 'hidden' }
      const unita = [...P.querySelectorAll('.form-group-boxed, fieldset, .btn-container')]
      const ink = u => { const f = [...u.querySelectorAll('*')].filter(e => vis(e) && !e.matches('span, svg, use, img, rect, polygon')); const rs = (f.length ? f : [u]).map(R); return { top: Math.min(...rs.map(r => r.top)), bot: Math.max(...rs.map(r => r.bottom)), l: R(u).left, r: R(u).right, id: u.id || (u.querySelector('[id]') || {}).id || u.className } }
      const I = unita.map(ink), st = []
      I.forEach(a => { const s = I.filter(c => c !== a && c.top >= a.bot - 1 && c.l < a.r - 1 && c.r > a.l + 1).sort((x, y) => x.top - y.top)[0]; if (s) st.push([a.id, s.id, Math.round((s.top - a.bot) * 100) / 100]) })
      const interni = [...P.querySelectorAll('.form-group-boxed > .help-block, .form-group-boxed > .note')].map(n => Math.round((R(n).top - R(n.previousElementSibling).bottom) * 100) / 100)
      return { altezza: Math.round(R(P).height * 100) / 100, stacchi: st, interni }
    })
    const el = await pg.$('#pst-pezzo'); await el.scrollIntoViewIfNeeded()
    await el.screenshot({ path: join(TMP, `${w}-${m}.png`) })
  }
  // prima schermata a xs: intestazione e titolo della pagina, titolo della sezione e il pezzo (via il riepilogo degli
  // errori, le altre sezioni e i blocchi del confronto)
  if (w === 414) for (const h of [896, 748]) for (const m of MODI) {
    const p2 = await b.newPage({ viewport: { width: 414, height: h }, deviceScaleFactor: 1 })
    await p2.goto('http://localhost:8091/prova.html', { waitUntil: 'networkidle' })
    await p2.addStyleTag({ content: '.fascia-prova,.back-to-top{display:none!important} *{animation:none!important;transition:none!important}' })
    await p2.click(`input[name=prova-stacco][value="${m}"]`, { force: true })
    out[w]['prima-' + h + '-' + m] = await p2.evaluate(h => {
      document.querySelectorAll('.main-pills').forEach(s => { if (!s.classList.contains('prova-stacco')) s.style.display = 'none' })
      document.querySelectorAll('.btn-container').forEach(c => { if (!c.closest('#pst-pezzo')) c.style.display = 'none' })
      document.querySelectorAll('details.confronto-sez').forEach(d => d.style.display = 'none'); document.getElementById('riepilogo-errori').closest('.row').style.display = 'none'
      const S = document.querySelector('.prova-stacco'); S.querySelectorAll('.prova-intro, [data-prova-stacco], .prova-stacco-misura').forEach(e => e.style.display = 'none')
      document.getElementById('pst-pezzo').style.borderTop = '0'
      scrollTo(0, 0)
      const R = e => e.getBoundingClientRect()
      const campi = [...document.querySelectorAll('#pst-pezzo .form-group-boxed > .form-control, #pst-pezzo fieldset.form-choices')]
      const interi = campi.filter(c => R(c).bottom <= h).length
      const titolo = R(S.querySelector('h2'));
      const btn = R(document.querySelector('#pst-pezzo .btn-primary'))
      return { titoloSezione: Math.round(titolo.top), campiInteri: interi, su: campi.length, primoCampo: Math.round(R(campi[0]).top), bottoneTop: Math.round(btn.top), bottoneBottom: Math.round(btn.bottom), bottoneVisibile: btn.bottom <= h }
    }, h)
    await p2.close()
  }
  await pg.close()
}
await b.close()
writeFileSync(join(QUI, 'misure-prove-stacco.json'), JSON.stringify(out, null, 1))
execFileSync('python3', ['-c', `
from PIL import Image, ImageDraw, ImageFont
import glob, os
F='/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'; f=ImageFont.truetype(F,14) if os.path.exists(F) else ImageFont.load_default()
NOME={'24':'24 · come il KIT HTML attuale','16':'16 · come l’app dei consulenti','16-24':'16 a xs, 24 da sm'}
for w in [360,414,768,1024,1440]:
    modi=['24','16','16-24'] if w<768 else ['24','16']
    ims=[Image.open('${TMP}/%d-%s.png'%(w,m)).convert('RGB') for m in modi]
    G=24; H=max(i.height for i in ims)+40; W=sum(i.width for i in ims)+G*(len(ims)+1)
    t=Image.new('RGB',(W,H),'#ffffff'); d=ImageDraw.Draw(t); x=G
    for m,i in zip(modi,ims):
        d.text((x,10),NOME[m]+' · alto %d'%i.height,fill='#0047bb',font=f); t.paste(i,(x,36)); d.line([(x+i.width+G//2,0),(x+i.width+G//2,H)],fill='#c6c6c9'); x+=i.width+G
    t.save('${SC}/prove-stacco-%d.png'%w); print(w,t.size)
`], { stdio: 'inherit' })
for (const [w, o] of Object.entries(out)) for (const [m, v] of Object.entries(o)) console.log(w, m, JSON.stringify(v.stacchi ? { altezza: v.altezza, stacchi: [...new Set(v.stacchi.map(s => s[2]))], interni: [...new Set(v.interni)] } : v))
