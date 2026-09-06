import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { preparaPagina, attendiImmagini } from '../../tools/gate/eager.mjs'
import { trovaChromium } from '../../tools/gate/chromium.mjs'
const ROOT='/home/user/posteit-code-connect', KIT=join(ROOT,'kit_posteit_current'), P=8244
const { chromium } = await import('playwright-core')
const srv = spawn('python3',['-m','http.server',String(P)],{cwd:KIT,stdio:'ignore'})
await new Promise(r=>setTimeout(r,700))
const b = await chromium.launch({executablePath:trovaChromium(),args:['--no-sandbox']})
const path = process.argv[2]
execFileSync('python3',[join(ROOT,'tools','ssi_inline.py'),path,'__so.html'],{cwd:ROOT})
for (const L of [414,768,1024,1334]) {
  const pg = await b.newPage({viewport:{width:L,height:1000},deviceScaleFactor:1})
  await preparaPagina(pg)
  await pg.goto(`http://localhost:${P}/__so.html`,{waitUntil:'networkidle',timeout:45000})
  await attendiImmagini(pg)
  const out = await pg.evaluate(()=>{
    const r2=n=>Math.round(n*100)/100, res=[]
    const root=document.querySelector('#content-outcome')||document.querySelector('.content-outcome')
    if(!root) return ['#content-outcome NON TROVATO']
    const rb=root.getBoundingClientRect()
    res.push(`root ${r2(rb.width)}x${r2(rb.height)} x=${r2(rb.left)}`)
    for (const sel of ['h1','h2','p','img','.btn-container','.btn']) {
      for (const e of root.querySelectorAll(sel)) {
        const s=getComputedStyle(e), q=e.getBoundingClientRect()
        if(!q.width) continue
        res.push(`${sel}${e.className?'.'+String(e.className).trim().split(/\s+/).join('.'):''} ${r2(q.width)}x${r2(q.height)} x=${r2(q.left-rb.left)} mw=${s.maxWidth} ta=${s.textAlign} «${(e.textContent||'').replace(/\s+/g,' ').trim().slice(0,26)}»`)
      }
    }
    return res
  })
  console.log('=== '+L); for(const o of out) console.log('  '+o)
  await pg.close()
}
await b.close(); srv.kill()
