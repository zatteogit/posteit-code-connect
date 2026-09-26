// sonda_blocchi.mjs — altezze dei figli diretti di <main> su cinque pagine del kit, a larghezze date.
//   node tools/gate/sonda_blocchi.mjs 768,990,991 out.json
// Nata per il salto a 991 dei caroselli slick (CENSIMENTO §53).
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { unlinkSync, writeFileSync } from 'node:fs'
const ROOT='/home/user/posteit-code-connect/'
const { preparaPagina, attendiImmagini } = await import(ROOT+'tools/gate/eager.mjs')
const { trovaChromium } = await import(ROOT+'tools/gate/chromium.mjs')
const { chromium } = await import('playwright-core')
const KIT=join(ROOT,'kit_posteit_current')
const P={index:'/pages/posteit-area/private/myposte/index.shtml',conti:'/pages/posteit-area/private/myposte/bpol/conti.shtml',carte:'/pages/posteit-area/private/myposte/bpol/carte.shtml',brand:'/pages/posteit/brand.shtml',home:'/pages/posteit/home.shtml'}
const W=process.argv[2].split(',').map(Number);const out={}
const srv=spawn('python3',['-m','http.server','8278'],{cwd:KIT,stdio:'ignore'});await new Promise(r=>setTimeout(r,800))
const b=await chromium.launch({executablePath:trovaChromium(),args:['--no-sandbox']})
try{for(const [k,p] of Object.entries(P)){const slug='__bk_'+k+'.html';execFileSync('python3',[join(ROOT,'tools','ssi_inline.py'),p,slug],{cwd:ROOT});out[k]={}
 for(const L of W){const pg=await b.newPage({viewport:{width:L,height:1000}});await preparaPagina(pg)
 await pg.goto(`http://localhost:8278/${slug}`,{waitUntil:'networkidle',timeout:45000});await attendiImmagini(pg)
 out[k][L]=await pg.evaluate(()=>{const m=document.querySelector('main');return [...m.children].filter(e=>getComputedStyle(e).display!=='none').map(e=>[(e.id||e.className).toString().slice(0,40),Math.round(e.getBoundingClientRect().height*100)/100])})
 await pg.close()} try{unlinkSync(join(KIT,slug))}catch(e){}}}finally{await b.close();srv.kill()}
writeFileSync(process.argv[3],JSON.stringify(out))
