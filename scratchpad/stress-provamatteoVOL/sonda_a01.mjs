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
await pg.evaluate(()=>window.scrollTo(0,document.body.scrollHeight)); await pg.waitForTimeout(1000)
const out = await pg.evaluate(()=>{
  const h=e=>Math.round(e.getBoundingClientRect().height*10)/10
  const blocks=[...document.querySelectorAll('main > .content')].map(b=>b.className.slice(0,30)+':'+h(b))
  const mw=document.querySelector('main > .content-multiwrap, main > .content.content-multiwrap')
  const box=mw?mw.querySelector('.box-editable-area'):null
  const leaves=box?[...box.querySelectorAll('h3,p,li')].map(e=>{const s=getComputedStyle(e);return [e.tagName.toLowerCase()+'.'+String(e.className).slice(0,12), e.textContent.trim().slice(0,12), s.fontSize+'/'+s.lineHeight, h(e), 'mb'+s.marginBottom]}):null
  return {blocks, mwH:mw?h(mw):null, boxH:box?h(box):null, leaves}
})
await br.close(); srv.kill()
console.log(JSON.stringify(out))
