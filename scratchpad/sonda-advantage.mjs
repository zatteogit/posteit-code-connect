// .abstract-advantage: il contenitore che in hero/intro ospita lo SLOT. Non è
// uno dei cinque riempimenti — è il box che li tiene — e finora l'ho costruito
// a occhio (paddingTop 8). Qui si misura sulle 11 pagine, con le sue due
// varianti di classe (`abstract-advantage` e `.abstract-advantage-list`), più
// i figli diretti, che dicono quale spaziatura è del contenitore e quale del
// contenuto.
import { readdirSync, existsSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current'), PORTA = 8110
const LARGHEZZE = [375, 768, 992, 1200]
const PAGINE = ['a01-elenco','a02-elenco-np','a03-tabella','a04-base','a05-boxed','a06-promo','b01-elenco','b02-elenco-np','b03-tabella','b04-boxed','b05-base']
function chr(){for(const d of readdirSync('/opt/pw-browsers'))for(const c of [join('/opt/pw-browsers',d,'chrome-linux','chrome'),join('/opt/pw-browsers',d,'chrome-linux','headless_shell')])if(existsSync(c))return c}
const SONDA = () => {
  const px = v => { const n = parseFloat(v); return Number.isFinite(n) ? Math.round(n*100)/100 : 0 }
  const A = document.querySelector('#content-abstract .abstract-advantage')
  if (!A) return null
  const s = getComputedStyle(A), r = A.getBoundingClientRect()
  const figli = Array.from(A.children).map(c => {
    const cs = getComputedStyle(c), cr = c.getBoundingClientRect()
    return { cls: String(c.className||''), tag: c.tagName.toLowerCase(),
      w: px(cr.width), h: px(cr.height),
      mar: [cs.marginTop,cs.marginRight,cs.marginBottom,cs.marginLeft].map(px).join('/'),
      pad: [cs.paddingTop,cs.paddingRight,cs.paddingBottom,cs.paddingLeft].map(px).join('/') }
  })
  return { cls: String(A.className||''), w: px(r.width), h: px(r.height),
    pad: [s.paddingTop,s.paddingRight,s.paddingBottom,s.paddingLeft].map(px).join('/'),
    mar: [s.marginTop,s.marginRight,s.marginBottom,s.marginLeft].map(px).join('/'),
    display: s.display + ' ' + s.flexDirection, gap: s.rowGap + '/' + s.columnGap, figli }
}
const { chromium } = await import('playwright-core')
const srv = spawn('python3',['-m','http.server',String(PORTA)],{cwd:KIT,stdio:'ignore'}); await new Promise(r=>setTimeout(r,700))
const b = await chromium.launch({ executablePath: chr(), args:['--no-sandbox'] })
const out = {}
try {
  for (const p of PAGINE) {
    const slug = `__gate_adv_${p.replace(/-/g,'_')}.html`
    execFileSync('python3',[join(ROOT,'tools','ssi_inline.py'),`/pages/posteit/scheda-concept-${p}.shtml`,slug],{cwd:ROOT})
    out[p] = {}
    for (const L of LARGHEZZE) {
      const pg = await b.newPage({ viewport:{width:L,height:900} })
      await pg.goto(`http://localhost:${PORTA}/${slug}`,{waitUntil:'networkidle'})
      out[p][L] = await pg.evaluate(SONDA); await pg.close()
    }
  }
} finally { await b.close(); srv.kill() }
writeFileSync(join(ROOT,'scratchpad','advantage.json'), JSON.stringify(out,null,1))
for (const p of PAGINE) {
  const r = LARGHEZZE.map(L => out[p][L])
  if (!r[0]) { console.log(p.padEnd(15),'—'); continue }
  console.log('\n'+p.padEnd(15)+' «'+r[0].cls+'»')
  for (const k of ['pad','mar','display','gap','h']) {
    const v = r.map(x => String(x[k]))
    console.log('   ' + (v.every(y=>y===v[0])?' ':'▲') + ' ' + k.padEnd(8) + v.map(y=>y.padEnd(18)).join(''))
  }
  console.log('    figli: ' + r[0].figli.map(f => `${f.tag}.${f.cls.split(' ')[0]||''} m=${f.mar}`).join('  |  '))
}
