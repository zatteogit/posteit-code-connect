// Il peso dell'h1 dell'intro: misurato su piu' pagine concept e a quattro larghezze,
// non su una sola come avevo fatto. Insieme a size/line-height/letter-spacing.
import { readdirSync, existsSync } from 'node:fs'; import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
const ROOT=new URL('..',import.meta.url).pathname, KIT=join(ROOT,'kit_posteit_current'), PORTA=8149
function chr(){for(const d of readdirSync('/opt/pw-browsers'))for(const c of [join('/opt/pw-browsers',d,'chrome-linux','chrome'),join('/opt/pw-browsers',d,'chrome-linux','headless_shell')])if(existsSync(c))return c}
const { chromium } = await import('playwright-core')
const s=spawn('python3',['-m','http.server',String(PORTA)],{cwd:KIT,stdio:'ignore'}); await new Promise(r=>setTimeout(r,700))
const b=await chromium.launch({executablePath:chr(),args:['--no-sandbox']})
const pagine=[['a01-elenco','/pages/posteit/scheda-concept-a01-elenco.shtml'],['a06-promo','/pages/posteit/scheda-concept-a06-promo.shtml'],['b01-elenco','/pages/posteit/scheda-concept-b01-elenco.shtml'],['b05-base','/pages/posteit/scheda-concept-b05-base.shtml'],['scheda','/pages/posteit/scheda.shtml']]
for (const [et,u] of pagine) {
  const slug='__gate_h1_'+et.replace(/[^a-z0-9]/gi,'_')+'.html'
  try{execFileSync('python3',[join(ROOT,'tools','ssi_inline.py'),u,slug],{cwd:ROOT})}catch(e){console.log(et,'KO '+String(e.message).slice(0,50));continue}
  const righe=[]
  for (const w of [375,768,992,1200]) {
    const pg=await b.newPage({viewport:{width:w,height:900}})
    await pg.goto(`http://localhost:${PORTA}/${slug}`,{waitUntil:'networkidle'})
    const r=await pg.evaluate(()=>{
      const h=document.querySelector('#content-abstract h1, #content-abstract .h1')
      if(!h) return null
      const s=getComputedStyle(h)
      return { tag:h.tagName, classi:h.className, peso:s.fontWeight, famiglia:s.fontFamily.split(',')[0], fs:s.fontSize, lh:s.lineHeight, ls:s.letterSpacing }
    })
    await pg.close(); righe.push(w+': '+JSON.stringify(r))
  }
  console.log('\n== '+et+' =='); righe.forEach(x=>console.log(' ',x))
}
await b.close(); s.kill()
