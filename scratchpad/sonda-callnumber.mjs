// .callnumber-elem: il link del numero di telefono. Il CSS dice 20/28 w600;
// la sottolineatura la decide la regola base di `a`, quindi va misurata.
import { readdirSync, existsSync } from 'node:fs'; import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
const ROOT=new URL('..',import.meta.url).pathname, KIT=join(ROOT,'kit_posteit_current'), PORTA=8165
function chr(){for(const d of readdirSync('/opt/pw-browsers'))for(const c of [join('/opt/pw-browsers',d,'chrome-linux','chrome'),join('/opt/pw-browsers',d,'chrome-linux','headless_shell')])if(existsSync(c))return c}
const { chromium } = await import('playwright-core')
const s=spawn('python3',['-m','http.server',String(PORTA)],{cwd:KIT,stdio:'ignore'}); await new Promise(r=>setTimeout(r,700))
const b=await chromium.launch({executablePath:chr(),args:['--no-sandbox']})
for (const [et,u] of [['cards','/pages/ui-elements-cards.shtml'],['scheda-default','/pages/posteit/scheda-default.shtml']]) {
  const slug='__gate_cn_'+et+'.html'
  try{execFileSync('python3',[join(ROOT,'tools','ssi_inline.py'),u,slug],{cwd:ROOT})}catch(e){console.log(et,'KO');continue}
  for (const w of [375,1200]) {
    const pg=await b.newPage({viewport:{width:w,height:900}})
    await pg.goto(`http://localhost:${PORTA}/${slug}`,{waitUntil:'networkidle'})
    const r=await pg.evaluate(()=>{
      const e=document.querySelector('.callnumber-elem'); if(!e) return 'assente'
      const s=getComputedStyle(e)
      return s.fontSize+'/'+s.lineHeight+'/'+s.letterSpacing+' w'+s.fontWeight+' '+s.textDecorationLine+' '+s.color
    })
    console.log(et, w, r); await pg.close()
  }
}
await b.close(); s.kill()
