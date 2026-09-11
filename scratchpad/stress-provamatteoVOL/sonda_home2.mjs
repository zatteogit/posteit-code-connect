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
  const leaves=(root)=>[...root.querySelectorAll('*')].filter(e=>e.children.length===0&&e.textContent.trim()&&getComputedStyle(e).display!=='none').map(e=>{const s=getComputedStyle(e);return [e.tagName.toLowerCase()+'.'+e.className.slice(0,16), e.textContent.trim().slice(0,14), s.fontSize+'/'+s.lineHeight, h(e), 'mb'+s.marginBottom]})
  const p1=blocks[2].querySelector('.panel'); const p2=blocks[4].querySelector('.panel')
  return { p1:{c:p1.className.slice(0,40), h:h(p1), leaves:leaves(p1).slice(0,20)}, p2:{c:p2.className.slice(0,40), h:h(p2), leaves:leaves(p2).slice(0,20)} }
})
await br.close(); srv.kill()
console.log(JSON.stringify(out))
