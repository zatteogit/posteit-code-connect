import { spawn } from 'node:child_process'
import { chromium } from 'playwright-core'
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs'
import { preparaPagina } from '/home/user/posteit-code-connect/tools/gate/eager.mjs'
const srv = spawn('python3', ['-m','http.server','8093','--directory','/home/user/posteit-code-connect/kit_posteit_current'], {stdio:'ignore'})
await new Promise(r=>setTimeout(r,1200))
const br = await chromium.launch({executablePath: trovaChromium()})
const pg = await br.newPage({viewport:{width:1334,height:900}})
await preparaPagina(pg)
await pg.goto('http://127.0.0.1:8093/__a03.html', {waitUntil:'load'})
await pg.evaluate(()=>window.scrollTo(0,document.body.scrollHeight)); await pg.waitForTimeout(1000)
const out = await pg.evaluate(()=>{
  const h=e=>e?Math.round(e.getBoundingClientRect().height*100)/100:null
  const cs=e=>{if(!e)return null;const s=getComputedStyle(e);return [s.fontSize,s.lineHeight,s.marginTop,s.marginBottom]}
  const q=s=>document.querySelector(s), qa=s=>[...document.querySelectorAll(s)]
  return { doc:h(document.documentElement), blocks: qa('main > *').map(b=>b.className.slice(0,40)+':'+h(b)),
    hero: { container:h(q('main > .content .container')), breadcrumbs:h(q('.breadcrumbs, .breadcrumb')), row:h(q('main > .content .row')),
      cols: qa('main > .content .row > [class*=col]').map(c=>c.className.slice(0,30)+':'+h(c)),
      heading:h(q('.abstract-heading')), h1:[h(q('.abstract-heading h1')),cs(q('.abstract-heading h1'))], subtitle:[h(q('.abstract-subtitle')),cs(q('.abstract-subtitle'))],
      adv:h(q('[class*=abstract-advantage]')), advKids: q('[class*=abstract-advantage]')? [...q('[class*=abstract-advantage]').children].map(c=>c.tagName.toLowerCase()+'.'+c.className.slice(0,24)+':'+h(c)+' '+JSON.stringify(cs(c))):null },
    multiwrap: qa('.content-multiwrap .content-wrap').map(w=>({h:h(w), kids:[...w.children].map(c=>c.className.slice(0,20)+':'+h(c))})),
    lastContent: qa('main > .content').slice(-1).map(b=>({h:h(b), kids:[...b.querySelectorAll('.row > *')].map(c=>c.className.slice(0,20)+':'+h(c))})) }
})
await br.close(); srv.kill()
console.log(JSON.stringify(out))
