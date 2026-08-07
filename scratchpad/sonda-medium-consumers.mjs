// I cinque consumatori di typography/heading/*/medium oltre a heading/medium:
// hanno anche loro la rampa a lg, o resterebbero a 24 mentre l'h2 sale a 28?
import { readdirSync, existsSync } from 'node:fs'; import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
const ROOT=new URL('..',import.meta.url).pathname, KIT=join(ROOT,'kit_posteit_current'), PORTA=8157
function chr(){for(const d of readdirSync('/opt/pw-browsers'))for(const c of [join('/opt/pw-browsers',d,'chrome-linux','chrome'),join('/opt/pw-browsers',d,'chrome-linux','headless_shell')])if(existsSync(c))return c}
const { chromium } = await import('playwright-core')
const s=spawn('python3',['-m','http.server',String(PORTA)],{cwd:KIT,stdio:'ignore'}); await new Promise(r=>setTimeout(r,700))
const b=await chromium.launch({executablePath:chr(),args:['--no-sandbox']})
const sel = {
  'modal title':'.modal-title, .modal-header h2, .modal-header .h2',
  'accordion heading':'.panel-title, .panel-heading .panel-title a',
  'price unit':'.price-unit, [class*=price] .h2, .prezzo',
  'offer value':'.previous-offer, .offer-value, [class*=offer]'
}
for (const [et,u] of [['scheda-default','/pages/posteit/scheda-default.shtml'],['components','/pages/ui-elements-components.shtml']]) {
  const slug='__gate_md_'+et.replace(/[^a-z0-9]/gi,'_')+'.html'
  try{execFileSync('python3',[join(ROOT,'tools','ssi_inline.py'),u,slug],{cwd:ROOT})}catch(e){console.log(et,'KO');continue}
  for (const w of [375,1200]) {
    const pg=await b.newPage({viewport:{width:w,height:900}})
    await pg.goto(`http://localhost:${PORTA}/${slug}`,{waitUntil:'networkidle'})
    const r=await pg.evaluate(sels=>{
      const out=[]
      for (const [et,q] of Object.entries(sels)) {
        const e=document.querySelector(q)
        if(!e){out.push(et+': assente');continue}
        const s=getComputedStyle(e)
        out.push(et+': '+s.fontSize+'/'+s.lineHeight+'/'+s.letterSpacing+' w'+s.fontWeight+' · '+e.tagName+'.'+e.className.slice(0,28)+' · pop='+(!!e.closest('.display-pop')))
      }
      return out
    }, sel)
    console.log('\n== '+et+' @ '+w+' =='); r.forEach(x=>console.log('  '+x))
    await pg.close()
  }
}
await b.close(); s.kill()
