import { INIT_EAGER, attendiImmagini } from '/home/user/posteit-code-connect/tools/gate/eager.mjs'
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs'
import { execFileSync, spawn } from 'node:child_process'
import { readFileSync } from 'node:fs'
const ROOT='/home/user/posteit-code-connect/'
const riga = readFileSync(ROOT+'scratchpad/pagine.tsv','utf8').trim().split('\n').map(r=>r.split('\t')).find(([n])=>n==='myposte-index')
const { chromium } = await import('playwright-core')
const srv = spawn('python3',['-m','http.server','8263'],{cwd:ROOT+'kit_posteit_current',stdio:'ignore'})
await new Promise(r=>setTimeout(r,800))
const b = await chromium.launch({executablePath:trovaChromium(),args:['--no-sandbox']})
execFileSync('python3',[ROOT+'tools/ssi_inline.py',riga[1],'__mp.html'],{cwd:ROOT})
for (const L of [414,768,1024,1334]) {
  const pg = await b.newPage({viewport:{width:L,height:1000},deviceScaleFactor:1})
  await pg.addInitScript(INIT_EAGER)
  await pg.goto(`http://127.0.0.1:8263/__mp.html`,{waitUntil:'networkidle'})
  await attendiImmagini(pg)
  const res = await pg.evaluate(() => {
    const cs=n=>getComputedStyle(n), r=n=>Math.round(n.getBoundingClientRect().height*100)/100
    const bl=document.querySelector('#content-main')
    const walk=(n,d)=>({tag:n.tagName,cls:(n.className||'').slice(0,50),h:r(n),m:cs(n).margin,p:cs(n).padding,
      figli: d>0 ? [...n.children].map(c=>walk(c,d-1)) : []})
    return walk(bl,8)
  })
  console.log('=== '+L); console.log(JSON.stringify(res))
  await pg.close()
}
await b.close(); srv.kill()
