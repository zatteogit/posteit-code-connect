import { spawn } from 'node:child_process'
import { chromium } from 'playwright-core'
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs'
import { preparaPagina } from '/home/user/posteit-code-connect/tools/gate/eager.mjs'
const srv = spawn('python3', ['-m','http.server','8093','--directory','/home/user/posteit-code-connect/kit_posteit_current'], {stdio:'ignore'})
await new Promise(r=>setTimeout(r,1200))
const br = await chromium.launch({executablePath: trovaChromium()})
const out={}
for (const w of [414,768,1024,1334]) {
  const pg = await br.newPage({viewport:{width:w,height:900}})
  await preparaPagina(pg)
  await pg.goto('http://127.0.0.1:8093/__f02.html', {waitUntil:'load'})
  out[w] = await pg.evaluate(()=>{
    const h=e=>e?Math.round(e.getBoundingClientRect().height*100)/100:null
    const cs=e=>{const s=getComputedStyle(e);return [s.fontSize,s.lineHeight,s.fontWeight,s.marginTop,s.marginBottom]}
    const q=s=>document.querySelector(s)
    return { abstract:h(q('main > .content')), heading:h(q('.abstract-heading')), h1:[h(q('.abstract-heading h1')),cs(q('.abstract-heading h1'))],
      subtitle:[h(q('.abstract-subtitle')),cs(q('.abstract-subtitle'))], subtitleP: q('.abstract-subtitle p')?[h(q('.abstract-subtitle p')),cs(q('.abstract-subtitle p'))]:null,
      subtitleHTML:q('.abstract-subtitle')?q('.abstract-subtitle').innerHTML.trim().slice(0,120):null,
      breadcrumb:[h(q('.breadcrumb, [class*=breadcrumb]')),cs(q('.breadcrumb, [class*=breadcrumb]'))],
      h2:[h(q('.main-pills h2')),cs(q('.main-pills h2'))], h3:[h(q('.main-pills h3')),cs(q('.main-pills h3'))], p:[h(q('.main-pills p')),cs(q('.main-pills p'))] }
  })
  await pg.close()
}
await br.close(); srv.kill()
console.log(JSON.stringify(out))
