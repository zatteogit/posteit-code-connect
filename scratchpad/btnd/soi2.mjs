import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { preparaPagina, attendiImmagini } from '/home/user/posteit-code-connect/tools/gate/eager.mjs'
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs'
const ROOT='/home/user/posteit-code-connect', KIT=join(ROOT,'kit_posteit_current'), P=8251
const { chromium } = await import('playwright-core')
const srv = spawn('python3',['-m','http.server',String(P)],{cwd:KIT,stdio:'ignore'})
await new Promise(r=>setTimeout(r,700))
const b = await chromium.launch({executablePath:trovaChromium(),args:['--no-sandbox']})
execFileSync('python3',[join(ROOT,'tools','ssi_inline.py'),'/pages/posteit-area/form-generic/form-esito-01.shtml','__soi2.html'],{cwd:ROOT})
for (const L of [414,768,1024,1334]) {
  const pg = await b.newPage({viewport:{width:L,height:1000},deviceScaleFactor:1})
  await preparaPagina(pg); await pg.goto(`http://localhost:${P}/__soi2.html`,{waitUntil:'networkidle',timeout:45000}); await attendiImmagini(pg)
  const out = await pg.evaluate(()=>{
    const r2=n=>Math.round(n*100)/100, res=[]
    const tc=document.querySelector('#content-outcome .text-xs-center')
    const tb=tc.getBoundingClientRect()
    res.push(`text-xs-center ${r2(tb.width)}x${r2(tb.height)}`)
    for (const e of tc.children) {
      const q=e.getBoundingClientRect(), s=getComputedStyle(e)
      res.push(`  ${e.tagName.toLowerCase()}.${String(e.className).trim().split(/\s+/).join('.')} ${r2(q.width)}x${r2(q.height)} y=${r2(q.top-tb.top)} m=${s.marginTop}/${s.marginBottom}`)
    }
    return res
  })
  console.log('=== '+L); for(const o of out) console.log(o)
  await pg.close()
}
await b.close(); srv.kill()
