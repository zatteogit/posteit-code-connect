import { INIT_EAGER, attendiImmagini } from '/home/user/posteit-code-connect/tools/gate/eager.mjs'
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs'
import { execFileSync, spawn } from 'node:child_process'
import { readFileSync } from 'node:fs'
const ROOT='/home/user/posteit-code-connect/'
const riga = readFileSync(ROOT+'scratchpad/pagine.tsv','utf8').trim().split('\n').map(r=>r.split('\t')).find(([n])=>n==='myposte-index')
const { chromium } = await import('playwright-core')
const srv = spawn('python3',['-m','http.server','8243'],{cwd:ROOT+'kit_posteit_current',stdio:'ignore'})
await new Promise(r=>setTimeout(r,800))
const b = await chromium.launch({executablePath:trovaChromium(),args:['--no-sandbox']})
execFileSync('python3',[ROOT+'tools/ssi_inline.py',riga[1],'__ms.html'],{cwd:ROOT})
for (const L of [414,768,1024,1334]) {
  const pg = await b.newPage({viewport:{width:L,height:1000},deviceScaleFactor:1})
  await pg.addInitScript(INIT_EAGER)
  await pg.goto(`http://127.0.0.1:8243/__ms.html`,{waitUntil:'networkidle'})
  await attendiImmagini(pg)
  const r = await pg.evaluate(() => {
    const cs=n=>getComputedStyle(n), R=n=>n.getBoundingClientRect()
    const card=document.querySelector('#content-main .panel-cards-service')
    const di=card.parentElement, col=di.parentElement, row=col.parentElement
    const blocco=document.querySelector('#content-main')
    const head=blocco.querySelector('.row')
    return { card:{m:cs(card).margin, h:R(card).height},
             dashboardItem:{cls:di.className, m:cs(di).margin, h:R(di).height},
             col:{cls:col.className, p:cs(col).padding, m:cs(col).margin, h:R(col).height},
             row:{cls:row.className, m:cs(row).margin, h:R(row).height},
             intestazione:{cls:head.className, h:R(head).height, m:cs(head).margin},
             blocco:{h:R(blocco).height, p:cs(blocco).padding},
             wrap:(()=>{const w=blocco.querySelector('.content-wrap');return {h:R(w).height,p:cs(w).padding}})(),
             mainDiv:(()=>{const m=blocco.querySelector('#main');return m?{h:R(m).height,m:cs(m).margin,p:cs(m).padding}:null})() }
  })
  console.log(L, JSON.stringify(r))
  await pg.close()
}
await b.close(); srv.kill()
