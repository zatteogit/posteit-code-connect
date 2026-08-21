import { INIT_EAGER, attendiImmagini } from '/home/user/posteit-code-connect/tools/gate/eager.mjs'
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs'
import { execFileSync, spawn } from 'node:child_process'
import { readFileSync } from 'node:fs'
const ROOT='/home/user/posteit-code-connect/'
const riga = readFileSync(ROOT+'scratchpad/pagine.tsv','utf8').trim().split('\n').map(r=>r.split('\t')).find(([n])=>n==='myposte-index')
const { chromium } = await import('playwright-core')
const srv = spawn('python3',['-m','http.server','8247'],{cwd:ROOT+'kit_posteit_current',stdio:'ignore'})
await new Promise(r=>setTimeout(r,800))
const b = await chromium.launch({executablePath:trovaChromium(),args:['--no-sandbox']})
execFileSync('python3',[ROOT+'tools/ssi_inline.py',riga[1],'__ic.html'],{cwd:ROOT})
const pg = await b.newPage({viewport:{width:1334,height:1000},deviceScaleFactor:1})
await pg.addInitScript(INIT_EAGER)
await pg.goto('http://127.0.0.1:8247/__ic.html',{waitUntil:'networkidle'})
await attendiImmagini(pg)
console.log(JSON.stringify(await pg.evaluate(() => {
  const out=[]
  document.querySelectorAll('#content-main .panel-cards-service').forEach((p,i)=>{
    const sp=p.querySelector('.panel-heading .icon.icon-round')
    const svg=sp.querySelector('svg'), use=svg.querySelector('use')
    const cs=getComputedStyle(svg), csp=getComputedStyle(sp)
    out.push({i, icona:(use.getAttribute('xlink:href')||'').split('#')[1],
              svgFill:cs.fill, svgColor:cs.color, spanColor:csp.color, spanBg:csp.backgroundColor})
  })
  return out
}),null,0))
await pg.close(); await b.close(); srv.kill()
