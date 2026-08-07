// Il prezzo dell'abstract VOL: che cosa rende il kit, e a che classe appartiene.
import { readdirSync, existsSync } from 'node:fs'; import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
const ROOT=new URL('..',import.meta.url).pathname, KIT=join(ROOT,'kit_posteit_current'), PORTA=8159
function chr(){for(const d of readdirSync('/opt/pw-browsers'))for(const c of [join('/opt/pw-browsers',d,'chrome-linux','chrome'),join('/opt/pw-browsers',d,'chrome-linux','headless_shell')])if(existsSync(c))return c}
const { chromium } = await import('playwright-core')
const s=spawn('python3',['-m','http.server',String(PORTA)],{cwd:KIT,stdio:'ignore'}); await new Promise(r=>setTimeout(r,700))
const b=await chromium.launch({executablePath:chr(),args:['--no-sandbox']})
for (const [et,u] of [['vol-01','/pages/posteit-area/form-generic/vol-01.shtml'],['form-01','/pages/posteit-area/form-generic/form-01.shtml']]) {
  const slug='__gate_pv_'+et.replace(/[^a-z0-9]/gi,'_')+'.html'
  try{execFileSync('python3',[join(ROOT,'tools','ssi_inline.py'),u,slug],{cwd:ROOT})}catch(e){console.log(et,'KO '+String(e.message).slice(0,60));continue}
  for (const w of [375,1200]) {
    const pg=await b.newPage({viewport:{width:w,height:900}})
    await pg.goto(`http://localhost:${PORTA}/${slug}`,{waitUntil:'networkidle'})
    const r=await pg.evaluate(()=>{
      const ab=document.querySelector('#content-abstract'); if(!ab) return ['#content-abstract assente']
      const out=[]
      for (const e of Array.from(ab.querySelectorAll('*')).filter(x=>x.children.length===0&&/€|\d+,\d\d/.test(x.textContent)).slice(0,6)) {
        const s=getComputedStyle(e)
        out.push(e.tagName+'.'+(e.className||'-').slice(0,30)+' "'+e.textContent.trim().slice(0,14)+'" '+s.fontSize+'/'+s.lineHeight+'/'+s.letterSpacing+' w'+s.fontWeight)
      }
      if(!out.length) out.push('nessun prezzo trovato · classi abstract: '+ab.className)
      return out
    })
    console.log('\n== '+et+' @ '+w+' =='); r.forEach(x=>console.log('  '+x))
    await pg.close()
  }
}
await b.close(); s.kill()
