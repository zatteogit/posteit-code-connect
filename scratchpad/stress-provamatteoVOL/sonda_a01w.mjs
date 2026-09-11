import { spawn } from 'node:child_process'
import { chromium } from 'playwright-core'
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs'
import { preparaPagina } from '/home/user/posteit-code-connect/tools/gate/eager.mjs'
const srv = spawn('python3', ['-m','http.server','8093','--directory','/home/user/posteit-code-connect/kit_posteit_current'], {stdio:'ignore'})
await new Promise(r=>setTimeout(r,1200))
const br = await chromium.launch({executablePath: trovaChromium()})
const pg = await br.newPage({viewport:{width:1334,height:900}})
await preparaPagina(pg)
await pg.goto('http://127.0.0.1:8093/__a01.html', {waitUntil:'load'})
const out = await pg.evaluate(()=>{
  const w=e=>Math.round(e.getBoundingClientRect().width*10)/10
  const p=[...document.querySelectorAll('.box-editable-area p')][0]
  const chain=[]; let x=p; while(x && x.tagName!=='MAIN'){ const s=getComputedStyle(x); chain.push([x.tagName.toLowerCase()+'.'+String(x.className).slice(0,28), w(x), 'p'+s.paddingLeft+'/'+s.paddingRight, 'm'+s.marginLeft+'/'+s.marginRight]); x=x.parentElement }
  return chain
})
await br.close(); srv.kill()
console.log(JSON.stringify(out))
