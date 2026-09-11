import { spawn } from 'node:child_process'
import { chromium } from 'playwright-core'
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs'
import { preparaPagina } from '/home/user/posteit-code-connect/tools/gate/eager.mjs'
const srv = spawn('python3', ['-m','http.server','8093','--directory','/home/user/posteit-code-connect/kit_posteit_current'], {stdio:'ignore'})
await new Promise(r=>setTimeout(r,1200))
const br = await chromium.launch({executablePath: trovaChromium()})
const pg = await br.newPage({viewport:{width:1334,height:900}})
await preparaPagina(pg)
await pg.goto('http://127.0.0.1:8093/__home.html', {waitUntil:'load'})
await pg.evaluate(()=>window.scrollTo(0,document.body.scrollHeight)); await pg.waitForTimeout(1000)
const out = await pg.evaluate(()=>{
  const h=e=>Math.round(e.getBoundingClientRect().height*10)/10
  const blocks=[...document.querySelectorAll('main > .content')]
  const dump=(root,depth)=>{const o=[];(function w(x,d,p){for(const c of x.children){ if(getComputedStyle(c).display==='none') continue; const s=getComputedStyle(c); const leaf=c.children.length===0&&c.textContent.trim(); o.push(p+c.tagName.toLowerCase()+'.'+c.className.slice(0,18)+':'+h(c)+(leaf?' «'+c.textContent.trim().slice(0,12)+'» '+s.fontSize+'/'+s.lineHeight:'')+(s.marginBottom!=='0px'?' mb'+s.marginBottom:'')+(s.marginTop!=='0px'?' mt'+s.marginTop:'')); if(d<depth) w(c,d+1,p+' ')}})(root,0,'');return o}
  return { b2: dump(blocks[2],6).slice(0,70), b4: dump(blocks[4],6).slice(0,70) }
})
await br.close(); srv.kill()
console.log(JSON.stringify(out))
