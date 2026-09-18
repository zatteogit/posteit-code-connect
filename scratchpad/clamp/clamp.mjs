import { unlinkSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { preparaPagina, attendiImmagini } from '../../tools/gate/eager.mjs'
import { trovaChromium } from '../../tools/gate/chromium.mjs'
const ROOT='/home/user/posteit-code-connect/', KIT=join(ROOT,'kit_posteit_current'), PORTA=8331
const pagine = readFileSync(join(ROOT,'scratchpad','pagine.tsv'),'utf8').trim().split('\n').map(r=>r.split('\t'))
const { chromium } = await import('playwright-core')
const srv=spawn('python3',['-m','http.server',String(PORTA)],{cwd:KIT,stdio:'ignore'})
await new Promise(r=>setTimeout(r,800))
const b=await chromium.launch({executablePath:trovaChromium(),args:['--no-sandbox']})
const art=[]; const tot={tronca:0,intero:0,n:0}; const esempi=[]
try{
for(const [nome,path] of pagine){
  const slug=`__clamp_${nome.replace(/[^a-z0-9]/gi,'_')}.html`
  try{ execFileSync('python3',[join(ROOT,'tools','ssi_inline.py'),path,slug],{cwd:ROOT}) }catch(e){ continue }
  art.push(join(KIT,slug))
  for(const L of [414,768,1024,1334]){
    const pg=await b.newPage({viewport:{width:L,height:1000},deviceScaleFactor:1})
    try{
      await preparaPagina(pg)
      await pg.goto(`http://localhost:${PORTA}/${slug}`,{waitUntil:'networkidle',timeout:45000})
      await attendiImmagini(pg); await pg.waitForTimeout(100)
      const r=await pg.evaluate(()=>{
        const out={tronca:0,intero:0,n:0,esempi:[]}
        for(const e of document.querySelectorAll('.line-clamp')){
          out.n++
          const b=e.getBoundingClientRect()
          const troncato = e.scrollHeight > e.clientHeight + 1
          if(troncato) out.tronca++; else out.intero++
          const st=getComputedStyle(e,'::before')
          if(out.esempi.length<3) out.esempi.push({cls:e.className,sh:e.scrollHeight,ch:e.clientHeight,troncato,prima:st.content,align:getComputedStyle(e).textAlign})
        }
        return out
      })
      tot.tronca+=r.tronca; tot.intero+=r.intero; tot.n+=r.n
      if(r.esempi.length && esempi.length<6) esempi.push({nome,L,...r.esempi[0]})
    }catch(e){}
    await pg.close()
  }
}
} finally { await b.close(); srv.kill(); for(const f of art){try{unlinkSync(f)}catch(e){}} }
import { writeFileSync } from "node:fs"
writeFileSync("scratchpad/landing-71/clamp.json", JSON.stringify({tot,esempi},null,1))
console.log("TOT " + JSON.stringify(tot))
console.log(JSON.stringify(esempi,null,1))
