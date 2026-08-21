import { INIT_EAGER, attendiImmagini } from '/home/user/posteit-code-connect/tools/gate/eager.mjs'
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs'
import { execFileSync, spawn } from 'node:child_process'
import { readFileSync, writeFileSync } from 'node:fs'
const ROOT='/home/user/posteit-code-connect/'
const riga = readFileSync(ROOT+'scratchpad/pagine.tsv','utf8').trim().split('\n').map(r=>r.split('\t')).find(([n])=>n==='myposte-index')
const { chromium } = await import('playwright-core')
const srv = spawn('python3',['-m','http.server','8253'],{cwd:ROOT+'kit_posteit_current',stdio:'ignore'})
await new Promise(r=>setTimeout(r,800))
const b = await chromium.launch({executablePath:trovaChromium(),args:['--no-sandbox']})
execFileSync('python3',[ROOT+'tools/ssi_inline.py',riga[1],'__cs3.html'],{cwd:ROOT})
const OUT={}
for (const L of [414,768,1024,1334]) {
  const pg = await b.newPage({viewport:{width:L,height:1000},deviceScaleFactor:1})
  await pg.addInitScript(INIT_EAGER)
  await pg.goto(`http://127.0.0.1:8253/__cs3.html`,{waitUntil:'networkidle'})
  await attendiImmagini(pg)
  const res = await pg.evaluate(() => {
    const r = n => { const b=n.getBoundingClientRect(); return {x:Math.round(b.x*100)/100,y:Math.round(b.y*100)/100,w:Math.round(b.width*100)/100,h:Math.round(b.height*100)/100} }
    const cs = n => getComputedStyle(n)
    const cards = [...document.querySelectorAll('#content-main .dashboard-item .panel-cards-service')]
    return cards.map((p,i)=>{
      const box = p.querySelector('.box-rack')
      if (!box) return {i, box:null}
      const walk = n => ({ tag:n.tagName, cls:n.className, ...r(n), m:cs(n).margin, pad:cs(n).padding,
        fs:cs(n).fontSize+'/'+cs(n).lineHeight, fw:cs(n).fontWeight, disp:cs(n).display,
        txt: n.children.length? null : n.textContent.trim().slice(0,40),
        figli: [...n.children].map(walk) })
      return {i, titolo:p.querySelector('.cards-text-heading').textContent.trim().replace(/\s+/g,' '), box: walk(box)}
    })
  })
  0
  OUT[L]=res.filter(x=>x.box)
  await pg.close()
}
writeFileSync(ROOT+'scratchpad/kit-box-summary.json', JSON.stringify(OUT))
await b.close(); srv.kill()
