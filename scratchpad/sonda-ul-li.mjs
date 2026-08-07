// La regola pop di .abstract-advantage sta sull'UL: verifico che l'LI conservi la sua interlinea.
import { readdirSync, existsSync } from 'node:fs'; import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
const ROOT=new URL('..',import.meta.url).pathname, KIT=join(ROOT,'kit_posteit_current'), PORTA=8147
function chr(){for(const d of readdirSync('/opt/pw-browsers'))for(const c of [join('/opt/pw-browsers',d,'chrome-linux','chrome'),join('/opt/pw-browsers',d,'chrome-linux','headless_shell')])if(existsSync(c))return c}
const { chromium } = await import('playwright-core')
const s=spawn('python3',['-m','http.server',String(PORTA)],{cwd:KIT,stdio:'ignore'}); await new Promise(r=>setTimeout(r,700))
const b=await chromium.launch({executablePath:chr(),args:['--no-sandbox']})
for (const [u,et] of [['/pages/posteit/scheda-concept-a01-elenco.shtml','a01'],['/pages/posteit/scheda-concept-b01-elenco.shtml','b01-dark'],['/pages/posteit/scheda-concept-a02-elenco-np.shtml','a02-np']]) {
  const slug='__gate_ul_'+et.replace(/[^a-z0-9]/gi,'_')+'.html'
  try{execFileSync('python3',[join(ROOT,'tools','ssi_inline.py'),u,slug],{cwd:ROOT})}catch(e){console.log(et,'KO');continue}
  for (const w of [375,768,992,1200]) {
    const pg=await b.newPage({viewport:{width:w,height:900}})
    await pg.goto(`http://localhost:${PORTA}/${slug}`,{waitUntil:'networkidle'})
    const r=await pg.evaluate(()=>{
      const ul=document.querySelector('#content-abstract .abstract-advantage .list-check')
      if(!ul) return {assente:true}
      const li=ul.querySelector('li')
      const g=e=>{const s=getComputedStyle(e);return s.fontSize+'/'+s.lineHeight}
      return { ul:g(ul), li:g(li), classiPagina:(document.querySelector('#content-abstract')||{}).className }
    })
    await pg.close(); console.log(et, w, JSON.stringify(r))
  }
}
await b.close(); s.kill()
