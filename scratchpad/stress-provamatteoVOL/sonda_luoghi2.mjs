import { spawn } from 'node:child_process'
import { chromium } from 'playwright-core'
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs'
import { preparaPagina } from '/home/user/posteit-code-connect/tools/gate/eager.mjs'
const srv = spawn('python3', ['-m','http.server','8093','--directory','/home/user/posteit-code-connect/kit_posteit_current'], {stdio:'ignore'})
await new Promise(r=>setTimeout(r,1200))
const br = await chromium.launch({executablePath: trovaChromium()})
const out={}
for (const f of ['__luoghi.html','__home.html']) {
  const pg = await br.newPage({viewport:{width:1334,height:900}})
  await preparaPagina(pg)
  await pg.goto('http://127.0.0.1:8093/'+f, {waitUntil:'load'})
  await pg.evaluate(()=>window.scrollTo(0,document.body.scrollHeight)); await pg.waitForTimeout(1000)
  out[f] = await pg.evaluate((isHome)=>{
    const h=e=>e?Math.round(e.getBoundingClientRect().height*100)/100:null
    const cs=e=>{const s=getComputedStyle(e);return s.fontSize+'/'+s.lineHeight+' ls'+s.letterSpacing}
    const blocks=[...document.querySelectorAll('main > .content')]
    const res={ blocks: blocks.map(b=>{const s=getComputedStyle(b); return {c:b.className.slice(0,30), h:h(b), mt:s.marginTop, mb:s.marginBottom, kids:[...b.children].map(c=>c.className.slice(0,16)+':'+h(c)).slice(0,4)}}) }
    if(!isHome){ const last=blocks[blocks.length-1]; res.texts=[...last.querySelectorAll('h1,h2,h3,h4,h5,p,a,span,li,strong')].filter(e=>e.children.length===0 && e.textContent.trim()).map(e=>[e.tagName.toLowerCase()+'.'+e.className.slice(0,18), e.textContent.trim().slice(0,18), cs(e), h(e)]).slice(0,40) }
    return res
  }, f==='__home.html')
  await pg.close()
}
await br.close(); srv.kill()
console.log(JSON.stringify(out))
