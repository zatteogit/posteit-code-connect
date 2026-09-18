import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { unlinkSync } from 'node:fs'
import { preparaPagina, attendiImmagini } from '/home/user/posteit-code-connect/tools/gate/eager.mjs'
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs'
const ROOT='/home/user/posteit-code-connect', KIT=join(ROOT,'kit_posteit_current'), P=8411
const { chromium } = await import('playwright-core')
execFileSync('python3',[join(ROOT,'tools','ssi_inline.py'),'/pages/posteit/scheda-concept-a01-elenco.shtml','__lc.html'],{cwd:ROOT})
const srv=spawn('python3',['-m','http.server',String(P)],{cwd:KIT,stdio:'ignore'})
await new Promise(r=>setTimeout(r,800))
const b=await chromium.launch({executablePath:trovaChromium(),args:['--no-sandbox']})
try{
  const pg=await b.newPage({viewport:{width:1334,height:1000}})
  await preparaPagina(pg); await pg.goto(`http://localhost:${P}/__lc.html`,{waitUntil:'networkidle'}); await attendiImmagini(pg)
  console.log(JSON.stringify(await pg.evaluate(()=>{
    const r=[]
    for (const li of document.querySelectorAll('.list-check li, ul[class*=list] li')) {
      for (const pz of ['::before','::after']) {
        const s=getComputedStyle(li,pz)
        if(s.content==='none'||s.content==='normal') continue
        r.push({cls:li.parentElement.className, pz, content:s.content, bg:s.backgroundColor, bgi:s.backgroundImage.slice(0,60), w:s.width,h:s.height,r:s.borderRadius})
      }
      if(r.length>6) break
    }
    return r
  }),null,1))
  await pg.close()
} finally { await b.close(); srv.kill(); try{unlinkSync(join(KIT,'__lc.html'))}catch(e){} }
