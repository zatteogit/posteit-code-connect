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
  out[f] = await pg.evaluate(()=>{
    const h=e=>e?Math.round(e.getBoundingClientRect().height*100)/100:null
    const qa=s=>[...document.querySelectorAll(s)]
    return { doc:h(document.documentElement), header:h(document.querySelector('header')), footer:h(document.querySelector('footer')), main:h(document.querySelector('main')),
      blocks: qa('main > *').map(b=>({c:b.className.slice(0,36), h:h(b), kids:[...b.querySelectorAll(':scope > .container > .row > *, :scope > .container-fluid > .row > *, :scope > .row > *')].map(c=>c.className.slice(0,24)+':'+h(c)).slice(0,12)})) }
  })
  await pg.close()
}
await br.close(); srv.kill()
console.log(JSON.stringify(out))
