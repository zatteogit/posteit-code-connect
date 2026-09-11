import { spawn } from 'node:child_process'
import { chromium } from 'playwright-core'
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs'
import { preparaPagina } from '/home/user/posteit-code-connect/tools/gate/eager.mjs'
const srv = spawn('python3', ['-m','http.server','8093','--directory','/home/user/posteit-code-connect/kit_posteit_current'], {stdio:'ignore'})
await new Promise(r=>setTimeout(r,1200))
const br = await chromium.launch({executablePath: trovaChromium()})
const out={}
for (const f of ['__a03.html','__home.html','__luoghi.html']) {
  const pg = await br.newPage({viewport:{width:1334,height:900}})
  await preparaPagina(pg)
  try { await pg.goto('http://127.0.0.1:8093/'+f, {waitUntil:'load'}) } catch(e){ out[f]='ERR '+e.message; await pg.close(); continue }
  await pg.evaluate(()=>window.scrollTo(0,document.body.scrollHeight)); await pg.waitForTimeout(1000)
  out[f] = await pg.evaluate(()=>{
    const h=e=>e?Math.round(e.getBoundingClientRect().height*100)/100:null, w=e=>e?Math.round(e.getBoundingClientRect().width*100)/100:null
    const q=s=>document.querySelector(s), qa=s=>[...document.querySelectorAll(s)]
    const h1=q('main h1'); const s=h1?getComputedStyle(h1):null
    return { doc:h(document.documentElement), blocks: qa('main > *').map(b=>b.className.slice(0,36)+':'+h(b)),
      h1: h1? {html:h1.innerHTML.trim().slice(0,80), w:w(h1), h:h(h1), fs:s.fontSize, lh:s.lineHeight, fw:s.fontWeight, ff:s.fontFamily.slice(0,30), ls:s.letterSpacing, colW:w(h1.closest('[class*=col-]')), colClass:h1.closest('[class*=col-]')?.className.slice(0,40)} : null,
      inkW: h1? (()=>{const r=document.createRange(); r.selectNodeContents(h1); const rects=[...r.getClientRects()]; return rects.map(x=>Math.round(x.width))})() : null }
  })
  await pg.close()
}
await br.close(); srv.kill()
console.log(JSON.stringify(out))
