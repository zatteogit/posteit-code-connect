import { INIT_EAGER, attendiImmagini } from '/home/user/posteit-code-connect/tools/gate/eager.mjs'
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs'
import { execFileSync, spawn } from 'node:child_process'
import { readFileSync } from 'node:fs'
const ROOT='/home/user/posteit-code-connect/'
const riga = readFileSync(ROOT+'scratchpad/pagine.tsv','utf8').trim().split('\n').map(r=>r.split('\t')).find(([n])=>n==='myposte-index')
const { chromium } = await import('playwright-core')
const srv = spawn('python3',['-m','http.server','8269'],{cwd:ROOT+'kit_posteit_current',stdio:'ignore'})
await new Promise(r=>setTimeout(r,800))
const b = await chromium.launch({executablePath:trovaChromium(),args:['--no-sandbox']})
execFileSync('python3',[ROOT+'tools/ssi_inline.py',riga[1],'__mp5.html'],{cwd:ROOT})
for (const L of [414,768,1024,1334]) {
  const pg = await b.newPage({viewport:{width:L,height:1000},deviceScaleFactor:1})
  await pg.addInitScript(INIT_EAGER)
  await pg.goto(`http://127.0.0.1:8269/__mp5.html`,{waitUntil:'networkidle'})
  await attendiImmagini(pg)
  const res = await pg.evaluate(() => {
    const cs=n=>getComputedStyle(n)
    const b=n=>n.getBoundingClientRect()
    const bl=[...document.querySelectorAll('main > .content')][7]
    const out=[]
    const walk=(n,d)=>{ const r=b(n); out.push(' '.repeat(d)+n.tagName+' .'+String(n.className||'').slice(0,44)+' | y '+Math.round(r.y)+' h '+Math.round(r.height*100)/100+' m '+cs(n).margin)
      if (d<9 && !/slick-slide|panel-wrap/.test(String(n.className))) [...n.children].forEach(c=>walk(c,d+1)) }
    walk(bl,0); return out.join('\n')
  })
  console.log('=== '+L+'\n'+res)
  await pg.close()
}
await b.close(); srv.kill()
