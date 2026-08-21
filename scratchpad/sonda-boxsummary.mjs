import { INIT_EAGER, attendiImmagini } from '/home/user/posteit-code-connect/tools/gate/eager.mjs'
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs'
import { execFileSync, spawn } from 'node:child_process'
import { readFileSync } from 'node:fs'
const ROOT='/home/user/posteit-code-connect/'
const riga = readFileSync(ROOT+'scratchpad/pagine.tsv','utf8').trim().split('\n').map(r=>r.split('\t')).find(([n])=>n==='myposte-index')
const { chromium } = await import('playwright-core')
const srv = spawn('python3',['-m','http.server','8245'],{cwd:ROOT+'kit_posteit_current',stdio:'ignore'})
await new Promise(r=>setTimeout(r,800))
const b = await chromium.launch({executablePath:trovaChromium(),args:['--no-sandbox']})
execFileSync('python3',[ROOT+'tools/ssi_inline.py',riga[1],'__bs.html'],{cwd:ROOT})
for (const L of [414,1334]) {
  const pg = await b.newPage({viewport:{width:L,height:1000},deviceScaleFactor:1})
  await pg.addInitScript(INIT_EAGER)
  await pg.goto(`http://127.0.0.1:8245/__bs.html`,{waitUntil:'networkidle'})
  await attendiImmagini(pg)
  const r = await pg.evaluate(() => {
    const cs=n=>getComputedStyle(n), R=n=>n.getBoundingClientRect()
    const box=document.querySelector('#content-main .box-rack.box-summary')
    const bb=box.querySelector('.box-body')
    const row=bb.querySelector('.row')
    const col=row.querySelector('[class*=col-]')
    const fg=box.querySelector('.form-group')
    const lab=box.querySelector('.label-like')
    const val=box.querySelector('.form-control-static')
    return { box:{h:R(box).h||R(box).height, p:cs(box).padding, m:cs(box).margin},
             boxBody:{h:R(bb).height, p:cs(bb).padding, minH:cs(bb).minHeight},
             row:{h:R(row).height, m:cs(row).margin}, col:{h:R(col).height, p:cs(col).padding},
             fg:{h:R(fg).height, p:cs(fg).padding, m:cs(fg).margin},
             lab:{h:R(lab).height, fs:cs(lab).fontSize+'/'+cs(lab).lineHeight, d:cs(lab).display, m:cs(lab).margin},
             val:{h:R(val).height, fs:cs(val).fontSize+'/'+cs(val).lineHeight, m:cs(val).margin, p:cs(val).padding, fw:cs(val).fontWeight} }
  })
  console.log(L, JSON.stringify(r))
  await pg.close()
}
await b.close(); srv.kill()
