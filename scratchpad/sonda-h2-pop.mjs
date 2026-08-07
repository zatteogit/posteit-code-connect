// L'h2 del kit: base contro display-pop, dichiarando ogni volta se l'antenato ce l'ha.
import { readdirSync, existsSync } from 'node:fs'; import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
const ROOT=new URL('..',import.meta.url).pathname, KIT=join(ROOT,'kit_posteit_current'), PORTA=8155
function chr(){for(const d of readdirSync('/opt/pw-browsers'))for(const c of [join('/opt/pw-browsers',d,'chrome-linux','chrome'),join('/opt/pw-browsers',d,'chrome-linux','headless_shell')])if(existsSync(c))return c}
const { chromium } = await import('playwright-core')
const s=spawn('python3',['-m','http.server',String(PORTA)],{cwd:KIT,stdio:'ignore'}); await new Promise(r=>setTimeout(r,700))
const b=await chromium.launch({executablePath:chr(),args:['--no-sandbox']})
const pagine=[['scheda-default','/pages/posteit/scheda-default.shtml'],['brand','/pages/posteit/brand.shtml'],['applicative','/pages/ui-elements-applicative-components.shtml']]
for (const [et,u] of pagine) {
  const slug='__gate_h2_'+et.replace(/[^a-z0-9]/gi,'_')+'.html'
  try{execFileSync('python3',[join(ROOT,'tools','ssi_inline.py'),u,slug],{cwd:ROOT})}catch(e){console.log(et,'KO');continue}
  for (const w of [768,992]) {
    const pg=await b.newPage({viewport:{width:w,height:900}})
    await pg.goto(`http://localhost:${PORTA}/${slug}`,{waitUntil:'networkidle'})
    const r=await pg.evaluate(()=>{
      const out=[]
      for (const h of Array.from(document.querySelectorAll('h2')).slice(0,14)) {
        const s=getComputedStyle(h)
        out.push({ testo:h.textContent.trim().slice(0,22), classi:h.className, pop:!!h.closest('.display-pop'), dentro:(h.closest('.main-pills,.panel-cards-detailed,.panel-cards-detailed-bg,.panel-cards-default-call,.panel-cards-trendy,.box-editable-area')||{}).className||'-', v:s.fontSize+'/'+s.lineHeight+'/'+s.letterSpacing+' w'+s.fontWeight })
      }
      return out
    })
    await pg.close(); console.log('\n== '+et+' @ '+w+' =='); r.forEach(x=>console.log('  pop='+(x.pop?'SI':'no'), (x.v+'').padEnd(26), x.testo, '|', (x.dentro+'').slice(0,40)))
  }
}
await b.close(); s.kill()
