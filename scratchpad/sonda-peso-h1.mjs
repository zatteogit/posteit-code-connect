// Il peso dell'h1 non si giudica dal valore dichiarato: si misura dalla LARGHEZZA
// del testo reso. Stessa stringa, stesso corpo, i due pesi candidati a confronto,
// piu' quello che la pagina rende davvero.
import { readdirSync, existsSync } from 'node:fs'; import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
const ROOT=new URL('..',import.meta.url).pathname, KIT=join(ROOT,'kit_posteit_current'), PORTA=8163
function chr(){for(const d of readdirSync('/opt/pw-browsers'))for(const c of [join('/opt/pw-browsers',d,'chrome-linux','chrome'),join('/opt/pw-browsers',d,'chrome-linux','headless_shell')])if(existsSync(c))return c}
const { chromium } = await import('playwright-core')
const s=spawn('python3',['-m','http.server',String(PORTA)],{cwd:KIT,stdio:'ignore'}); await new Promise(r=>setTimeout(r,700))
const b=await chromium.launch({executablePath:chr(),args:['--no-sandbox']})
execFileSync('python3',[join(ROOT,'tools','ssi_inline.py'),'/pages/posteit/scheda-concept-a01-elenco.shtml','__gate_pw.html'],{cwd:ROOT})
const pg=await b.newPage({viewport:{width:1200,height:900}})
await pg.goto(`http://localhost:${PORTA}/__gate_pw.html`,{waitUntil:'networkidle'})
await pg.evaluate(()=>document.fonts.ready)
const r=await pg.evaluate(async ()=>{
  const T='Offerta Luce e Gas'
  const h=document.querySelector('#content-abstract h1')
  const cs=getComputedStyle(h)
  const out={ dichiarato: cs.fontWeight, fs: cs.fontSize, famiglia: cs.fontFamily }
  // quali file Inter sono davvero caricati
  out.faceCaricati = Array.from(document.fonts).filter(f=>/Inter/i.test(f.family)).map(f=>f.family+' '+f.weight+' '+f.status)
  // larghezza della stessa stringa ai due pesi, misurata su canvas con lo stesso corpo
  const ctx=document.createElement('canvas').getContext('2d')
  for (const w of [400,500,600,700,800]) { ctx.font = w+' '+cs.fontSize+' Inter'; out['largh_'+w]= +ctx.measureText(T).width.toFixed(2) }
  // e la larghezza reale del titolo della pagina, con il suo testo sostituito
  const orig=h.textContent
  h.textContent=T
  await document.fonts.ready
  out.larghRealeH1 = +h.getBoundingClientRect().width.toFixed(2)
  // il titolo hugga? misuro con un cloni inline
  const span=document.createElement('span')
  span.style.cssText='font:'+cs.fontStyle+' '+cs.fontWeight+' '+cs.fontSize+'/'+cs.lineHeight+' '+cs.fontFamily+'; letter-spacing:'+cs.letterSpacing+'; white-space:nowrap; position:absolute; visibility:hidden'
  span.textContent=T; document.body.appendChild(span)
  await document.fonts.ready
  out.larghSpanComeH1 = +span.getBoundingClientRect().width.toFixed(2)
  h.textContent=orig
  return out
})
console.log(JSON.stringify(r,null,1))
await b.close(); s.kill()
