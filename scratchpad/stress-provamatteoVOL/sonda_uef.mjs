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
  return { doc:h(document.documentElement), main:h(document.querySelector('main')), blocks:[...document.querySelectorAll('main > *')].map(b=>b.className.slice(0,30)+':'+h(b)),
    pills: pills.map(p=>({h:h(p), kids:[...p.querySelector('.main-pills-wrap, :scope > *')?.children||[]].map(c=>(c.tagName.toLowerCase()+'.'+c.className.slice(0,14))+':'+h(c))})) }
})
await br.close(); srv.kill()
console.log(JSON.stringify(out))
