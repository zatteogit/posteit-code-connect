import { spawn } from 'node:child_process'
import { chromium } from 'playwright-core'
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs'
import { preparaPagina } from '/home/user/posteit-code-connect/tools/gate/eager.mjs'
const srv = spawn('python3', ['-m','http.server','8093','--directory','/home/user/posteit-code-connect/kit_posteit_current'], {stdio:'ignore'})
await new Promise(r=>setTimeout(r,1200))
const br = await chromium.launch({executablePath: trovaChromium()})
const out={}
for (const w of [1334,1024]) {
  const pg = await br.newPage({viewport:{width:w,height:900}})
  await preparaPagina(pg)
  await pg.goto('http://127.0.0.1:8093/__f02.html', {waitUntil:'load'})
  await pg.evaluate(()=>window.scrollTo(0,document.body.scrollHeight)); await pg.waitForTimeout(800)
  out[w] = await pg.evaluate(()=>{
    const h=e=>e?Math.round(e.getBoundingClientRect().height*100)/100:null
    const sel=(s,root=document)=>[...root.querySelectorAll(s)]
    const main=document.querySelector('main')
    const blocks=sel('main > .content, main > [class*=abstract], main > section, main > div').map(b=>[b.className.slice(0,50),h(b)])
    const pills=document.querySelector('.main-pills')
    const r={ doc:h(document.documentElement), body:h(document.body), header:h(document.querySelector('header')), main:h(main), footer:h(document.querySelector('footer')), blocks,
      pills:h(pills), pillsPad:pills?getComputedStyle(pills).padding:null,
      inPills: pills? sel(':scope > *', pills).map(e=>[e.tagName+'.'+e.className.slice(0,30),h(e), getComputedStyle(e).marginTop, getComputedStyle(e).marginBottom]):null,
      h2: sel('.main-pills h2').map(e=>[e.textContent.trim().slice(0,20),h(e),getComputedStyle(e).fontSize,getComputedStyle(e).lineHeight,getComputedStyle(e).marginBottom]),
      p: sel('.main-pills p').map(e=>[e.textContent.trim().slice(0,20),h(e),getComputedStyle(e).fontSize,getComputedStyle(e).lineHeight,getComputedStyle(e).marginBottom]),
      h3: sel('.main-pills h3').map(e=>[e.textContent.trim().slice(0,20),h(e),getComputedStyle(e).fontSize,getComputedStyle(e).lineHeight,getComputedStyle(e).marginTop,getComputedStyle(e).marginBottom]),
      fg: sel('.form-group').map(e=>[e.className.slice(0,30),h(e),getComputedStyle(e).marginTop,getComputedStyle(e).marginBottom]),
      fieldset: sel('fieldset').map(e=>[e.className.slice(0,30),h(e)]),
      btn: sel('.btn-container, .btn-container-form, [class*=btn-container]').map(e=>[e.className.slice(0,40),h(e),getComputedStyle(e).paddingTop,getComputedStyle(e).paddingBottom,getComputedStyle(e).marginTop]),
      abstract: sel('[class*=abstract]').slice(0,4).map(e=>[e.className.slice(0,40),h(e)]),
      h1: sel('h1').map(e=>[e.textContent.trim().slice(0,20),h(e),getComputedStyle(e).fontSize,getComputedStyle(e).lineHeight]),
    }
    return r
  })
  await pg.close()
}
await br.close(); srv.kill()
console.log(JSON.stringify(out,null,1))
