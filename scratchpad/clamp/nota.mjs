// RESIDUI §102-e: misura la LINE BOX resa della nota sotto il titolo dell'abstract
// (`.fs-extrasmall` dentro `.abstract-heading`). Il CSS dichiara 18 (1.125rem
// !important) ma lo span e' INLINE: l'altezza della riga la decide la line box,
// cioe' il massimo fra lo strut del blocco e gli inline dentro (lezione §102-a).
import { unlinkSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { preparaPagina, attendiImmagini } from '../../tools/gate/eager.mjs'
import { trovaChromium } from '../../tools/gate/chromium.mjs'
const ROOT='/home/user/posteit-code-connect/', KIT=join(ROOT,'kit_posteit_current'), PORTA=8351
const pagine = readFileSync(join(ROOT,'scratchpad','pagine.tsv'),'utf8').trim().split('\n').map(r=>r.split('\t'))
const { chromium } = await import('playwright-core')
const srv=spawn('python3',['-m','http.server',String(PORTA)],{cwd:KIT,stdio:'ignore'})
await new Promise(r=>setTimeout(r,800))
const b=await chromium.launch({executablePath:trovaChromium(),args:['--no-sandbox']})
const art=[]; const firme={}
try{
for(const [nome,path] of pagine){
  const slug=`__nota_${nome.replace(/[^a-z0-9]/gi,'_')}.html`
  try{ execFileSync('python3',[join(ROOT,'tools','ssi_inline.py'),path,slug],{cwd:ROOT}) }catch(e){ continue }
  art.push(join(KIT,slug))
  for(const L of [414,1334]){
    const pg=await b.newPage({viewport:{width:L,height:1000},deviceScaleFactor:1})
    try{
      await preparaPagina(pg)
      await pg.goto(`http://localhost:${PORTA}/${slug}`,{waitUntil:'networkidle',timeout:45000})
      await attendiImmagini(pg)
      const r=await pg.evaluate(()=>{
        const out=[]
        for(const e of document.querySelectorAll('.fs-extrasmall')){
          const s=getComputedStyle(e); const b=e.getBoundingClientRect()
          const p=e.parentElement; const ps=getComputedStyle(p)
          out.push([p.tagName.toLowerCase()+'.'+String(p.className||'').split(/\s+/)[0], s.fontSize, s.lineHeight, ps.lineHeight, Math.round(b.height*100)/100, e.textContent.trim().length].join('|'))
        }
        return out
      })
      for(const k of r) firme[k]=(firme[k]||0)+1
    }catch(e){}
    await pg.close()
  }
}
} finally { await b.close(); srv.kill(); for(const f of art){try{unlinkSync(f)}catch(e){}} }
console.log('firme (genitore|fs|lh-span|lh-genitore|h-resa|caratteri) x n')
for(const [k,v] of Object.entries(firme).sort((a,b)=>b[1]-a[1])) console.log('  '+v+'  '+k)
