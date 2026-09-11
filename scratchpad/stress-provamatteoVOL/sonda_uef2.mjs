import { spawn } from 'node:child_process'
import { chromium } from 'playwright-core'
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs'
import { preparaPagina } from '/home/user/posteit-code-connect/tools/gate/eager.mjs'
const srv = spawn('python3', ['-m','http.server','8093','--directory','/home/user/posteit-code-connect/kit_posteit_current'], {stdio:'ignore'})
await new Promise(r=>setTimeout(r,1200))
const br = await chromium.launch({executablePath: trovaChromium()})
const pg = await br.newPage({viewport:{width:414,height:900}})
await preparaPagina(pg)
await pg.goto('http://127.0.0.1:8093/__uef.html', {waitUntil:'load'})
await pg.evaluate(()=>window.scrollTo(0,document.body.scrollHeight)); await pg.waitForTimeout(800)
const out = await pg.evaluate(()=>{
  const h=e=>Math.round(e.getBoundingClientRect().height)
  const pills=[...document.querySelectorAll('main .main-pills')]
  const dump=(root,depth)=>{const o=[];(function w(x,d,p){for(const c of x.children){o.push(p+c.tagName.toLowerCase()+'.'+c.className.slice(0,22)+':'+h(c)+(c.tagName==='LABEL'||c.tagName==='LEGEND'?' «'+c.textContent.trim().slice(0,30)+'»':''));if(d<depth)w(c,d+1,p+'  ')}})(root,0,'');return o}
  return { p9: dump(pills[8].querySelector('.row'),3).slice(0,60), p10: dump(pills[9].querySelector('.row'),3).slice(0,40), p7: dump(pills[6].querySelector('fieldset'),2).slice(0,30) }
})
await br.close(); srv.kill()
console.log(JSON.stringify(out,null,0))
