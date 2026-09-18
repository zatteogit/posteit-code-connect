import { unlinkSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { preparaPagina, attendiImmagini } from '../../tools/gate/eager.mjs'
import { trovaChromium } from '../../tools/gate/chromium.mjs'
const ROOT='/home/user/posteit-code-connect/', KIT=join(ROOT,'kit_posteit_current')
const PORTA=8321
const PAG=[['landing','/pages/posteit-area/landing/landing.shtml'],['premium','/pages/posteit-area/iniziative/premium/premium.shtml']]
const { chromium } = await import('playwright-core')
const srv=spawn('python3',['-m','http.server',String(PORTA)],{cwd:KIT,stdio:'ignore'})
await new Promise(r=>setTimeout(r,800))
const b=await chromium.launch({executablePath:trovaChromium(),args:['--no-sandbox']})
const art=[]
try{
for(const [nome,path] of PAG){
  const slug=`__blk_${nome}.html`
  execFileSync('python3',[join(ROOT,'tools','ssi_inline.py'),path,slug],{cwd:ROOT}); art.push(join(KIT,slug))
  for(const L of [414,768]){
    const pg=await b.newPage({viewport:{width:L,height:1000},deviceScaleFactor:1})
    await preparaPagina(pg)
    await pg.goto(`http://localhost:${PORTA}/${slug}`,{waitUntil:'networkidle',timeout:60000})
    await attendiImmagini(pg); await pg.waitForTimeout(200)
    const r=await pg.evaluate(()=>{
      const m=document.querySelector('main')||document.body
      const cls=e=>String(e.className||'').trim().split(/\s+/).slice(0,3).join('.')
      const out=[]
      let prev=null
      for(const c of m.children){
        const b=c.getBoundingClientRect(); const s=getComputedStyle(c)
        out.push({tag:c.tagName.toLowerCase(),cls:cls(c),y:Math.round(b.top*100)/100,h:Math.round(b.height*100)/100,
                  mt:s.marginTop,mb:s.marginBottom,
                  stacco: prev===null?null:Math.round((b.top-prev)*100)/100})
        prev=b.bottom
      }
      return {main:Math.round(m.getBoundingClientRect().height*100)/100, n:m.children.length, blocchi:out}
    })
    console.log('###',nome,L,'main=',r.main,'figli=',r.n)
    for(const x of r.blocchi) console.log(`  ${String(x.y).padStart(9)} h=${String(x.h).padStart(8)} stacco=${String(x.stacco).padStart(7)}  ${x.tag}.${x.cls}  mt=${x.mt} mb=${x.mb}`)
    await pg.close()
  }
}
} finally { await b.close(); srv.kill(); for(const f of art){try{unlinkSync(f)}catch(e){}} }
