// Il divario fra hero/intro a lg (341) e il kit (365) sta nel blocco di testo,
// non nell'immagine. Qui si misura voce per voce: box, margini, e la riga del
// breadcrumb — il kit è `block`, non flex, quindi due margini adiacenti si
// FONDONO, e un gap di Figma non lo fa mai.
import { readdirSync, existsSync } from 'node:fs'; import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
const ROOT = new URL('..', import.meta.url).pathname, KIT = join(ROOT,'kit_posteit_current'), PORTA=8114
function chr(){for(const d of readdirSync('/opt/pw-browsers'))for(const c of [join('/opt/pw-browsers',d,'chrome-linux','chrome'),join('/opt/pw-browsers',d,'chrome-linux','headless_shell')])if(existsSync(c))return c}
const SONDA = () => {
  const px = v => { const n = parseFloat(v); return Number.isFinite(n) ? Math.round(n*100)/100 : 0 }
  const A = document.querySelector('#content-abstract')
  const g = (sel) => {
    const e = A.querySelector(sel); if (!e) return null
    const s = getComputedStyle(e), r = e.getBoundingClientRect()
    return { sel, w: px(r.width), h: px(r.height), y: px(r.y),
      mar: [s.marginTop,s.marginRight,s.marginBottom,s.marginLeft].map(px).join('/'),
      pad: [s.paddingTop,s.paddingRight,s.paddingBottom,s.paddingLeft].map(px).join('/'),
      fs: px(s.fontSize)+'/'+px(s.lineHeight), display: s.display }
  }
  const ab = A.querySelector('.abstract')
  const col = ab.closest('[class*="col-"]')
  const cr = col.getBoundingClientRect()
  return { sezione: { h: px(A.getBoundingClientRect().height), pad: getComputedStyle(A).padding },
    colonna: { cls: String(col.className||''), w: px(cr.width), h: px(cr.height), y: px(cr.y) },
    nodi: ['.abstract', '.abstract-heading', 'h1', '.abstract-subtitle', '.abstract-advantage', '.btn-container', '.btn'].map(g).filter(Boolean),
    bc: (() => { const b = A.querySelector('.breadcrumb'); if (!b) return null
      const c = b.closest('[class*="col-"]'), riga = c.parentElement
      const rr = riga.getBoundingClientRect(), s = getComputedStyle(riga)
      return { rigaH: px(rr.height), rigaY: px(rr.y), rigaMar: [s.marginTop,s.marginBottom].map(px).join('/'),
        bcH: px(b.getBoundingClientRect().height), bcMar: getComputedStyle(b).margin, bcPad: getComputedStyle(b).padding } })() }
}
const { chromium } = await import('playwright-core')
const s = spawn('python3',['-m','http.server',String(PORTA)],{cwd:KIT,stdio:'ignore'}); await new Promise(r=>setTimeout(r,700))
const b = await chromium.launch({ executablePath: chr(), args:['--no-sandbox'] })
for (const p of ['a04-base','b05-base']) {
  const slug=`__gate_bt_${p.replace(/-/g,'_')}.html`
  execFileSync('python3',[join(ROOT,'tools','ssi_inline.py'),`/pages/posteit/scheda-concept-${p}.shtml`,slug],{cwd:ROOT})
  for (const L of [375,768,992,1200]) {
    const pg=await b.newPage({viewport:{width:L,height:900}})
    await pg.goto(`http://localhost:${PORTA}/${slug}`,{waitUntil:'networkidle'})
    const r=await pg.evaluate(SONDA); await pg.close()
    console.log(`\n### ${p} @ ${L}   sezione h=${r.sezione.h} pad=${r.sezione.pad}   colonna «${r.colonna.cls}» ${r.colonna.w}x${r.colonna.h} y=${r.colonna.y}`)
    if (r.bc) console.log(`   riga-bc h=${r.bc.rigaH} y=${r.bc.rigaY} mar=${r.bc.rigaMar} | bc h=${r.bc.bcH} mar=${r.bc.bcMar} pad=${r.bc.bcPad}`)
    r.nodi.forEach(n=>console.log(`   ${n.sel.padEnd(20)} ${String(n.w).padStart(6)}x${String(n.h).padEnd(7)} y=${String(n.y).padEnd(8)} mar=${n.mar.padEnd(16)} pad=${n.pad.padEnd(12)} ${n.fs} ${n.display}`))
  }
}
await b.close(); s.kill()
