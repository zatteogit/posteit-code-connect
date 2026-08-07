// Il «chip Ricevuta» della bacheca: nel kit è `box-rack bg-cyan` con dentro una
// `ul.list-file`, non un riquadro della famiglia advantage-detail-spec. Qui si
// misurano il contenitore, la voce, l'icona e il testo alle 4 larghezze.
import { readdirSync, existsSync } from 'node:fs'; import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
const ROOT = new URL('..', import.meta.url).pathname, KIT = join(ROOT,'kit_posteit_current'), PORTA=8116
function chr(){for(const d of readdirSync('/opt/pw-browsers'))for(const c of [join('/opt/pw-browsers',d,'chrome-linux','chrome'),join('/opt/pw-browsers',d,'chrome-linux','headless_shell')])if(existsSync(c))return c}
const SONDA = () => {
  const px = v => { const n = parseFloat(v); return Number.isFinite(n) ? Math.round(n*100)/100 : 0 }
  const col = v => { if (!v || /rgba\(0, 0, 0, 0\)/.test(v)) return null
    const m = /rgba?\(([^)]+)\)/.exec(v); if (!m) return v
    const p = m[1].split(',').map(parseFloat); const h = n => Math.round(n).toString(16).padStart(2,'0')
    return '#' + h(p[0]) + h(p[1]) + h(p[2]) }
  const box = document.querySelector('.box-rack.bg-cyan')
  if (!box) return null
  const g = (el, et) => { if (!el) return null
    const s = getComputedStyle(el), r = el.getBoundingClientRect()
    const pre = getComputedStyle(el, '::before')
    return { et, cls: String(el.className||''), w: px(r.width), h: px(r.height),
      pad: [s.paddingTop,s.paddingRight,s.paddingBottom,s.paddingLeft].map(px).join('/'),
      mar: [s.marginTop,s.marginRight,s.marginBottom,s.marginLeft].map(px).join('/'),
      bg: col(s.backgroundColor), raggio: s.borderRadius, bordo: s.borderTopWidth + ' ' + col(s.borderTopColor),
      testo: px(s.fontSize)+'/'+px(s.lineHeight)+'/'+s.fontWeight, colore: col(s.color), display: s.display,
      before: pre.content !== 'none' ? `${px(pre.width)}x${px(pre.height)} bg=${pre.backgroundImage.slice(0,60)} pos=${pre.left}/${pre.top} ${pre.position}` : null }
  }
  const li = box.querySelector('li')
  return [g(box,'box-rack'), g(box.querySelector('.box-body'),'box-body'), g(box.querySelector('ul'),'ul.list-file'),
    g(li,'li'), g(li && li.querySelector('a'),'a')].filter(Boolean)
}
const { chromium } = await import('playwright-core')
const s = spawn('python3',['-m','http.server',String(PORTA)],{cwd:KIT,stdio:'ignore'}); await new Promise(r=>setTimeout(r,700))
const b = await chromium.launch({ executablePath: chr(), args:['--no-sandbox'] })
execFileSync('python3',[join(ROOT,'tools','ssi_inline.py'),'/pages/posteit-area/private/myposte/bacheca.shtml','__gate_bacheca.html'],{cwd:ROOT})
for (const L of [375,768,992,1200]) {
  const pg=await b.newPage({viewport:{width:L,height:1000}})
  await pg.goto(`http://localhost:${PORTA}/__gate_bacheca.html`,{waitUntil:'networkidle'})
  const r=await pg.evaluate(SONDA); await pg.close()
  console.log(`\n### ${L}`)
  ;(r||[]).forEach(x=>console.log(`  ${x.et.padEnd(12)} ${String(x.w).padStart(7)}x${String(x.h).padEnd(6)} pad=${x.pad.padEnd(14)} mar=${x.mar.padEnd(14)} bg=${String(x.bg).padEnd(8)} r=${x.raggio.padEnd(6)} ${x.testo} ${x.colore} ${x.display}${x.before?'\n       ::before '+x.before:''}`))
}
await b.close(); s.kill()
