import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { rmSync } from 'node:fs'
import { preparaPagina, attendiImmagini } from '../tools/gate/eager.mjs'
import { trovaChromium } from '../tools/gate/chromium.mjs'
const ROOT='/home/user/posteit-code-connect', KIT=join(ROOT,'kit_posteit_current'), PORTA=8231, slug='__sonda_mp.html'
// pagina SENZA i tagli: uso il sorgente originale via git show
execFileSync('bash',['-c',`cd ${ROOT} && git stash list >/dev/null; true`])
execFileSync('python3',[join(ROOT,'tools','ssi_inline.py'),'/pages/ui-elements-form.shtml',slug],{cwd:ROOT})
const {chromium}=await import('playwright-core')
const srv=spawn('python3',['-m','http.server',String(PORTA)],{cwd:KIT,stdio:'ignore'})
await new Promise(r=>setTimeout(r,800))
const b=await chromium.launch({executablePath:trovaChromium(),args:['--no-sandbox']})
try{
 for(const w of [414,768,1024,1334]){
  const pg=await b.newPage({viewport:{width:w,height:1000}})
  await preparaPagina(pg)
  await pg.goto(`http://localhost:${PORTA}/${slug}`,{waitUntil:'networkidle',timeout:60000})
  await attendiImmagini(pg)
  const r=await pg.evaluate(()=>[...document.querySelectorAll('main .main-pills')].map((e,i)=>{
    const t=(e.querySelector('h2')||{}).textContent||''
    const s=getComputedStyle(e), b=e.getBoundingClientRect()
    return {i, t:t.trim().slice(0,34), h:Math.round(b.height*10000)/10000, mb:s.marginBottom}
  }))
  console.log(w, JSON.stringify(r))
  await pg.close()
 }
}finally{await b.close();srv.kill();try{rmSync(join(KIT,slug))}catch{}}
