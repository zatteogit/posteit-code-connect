import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { preparaPagina, attendiImmagini } from '/home/user/posteit-code-connect/tools/gate/eager.mjs'
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs'
const ROOT='/home/user/posteit-code-connect', KIT=join(ROOT,'kit_posteit_current'), P=8231
const { chromium } = await import('playwright-core')
const srv = spawn('python3',['-m','http.server',String(P)],{cwd:KIT,stdio:'ignore'})
await new Promise(r=>setTimeout(r,700))
const b = await chromium.launch({executablePath:trovaChromium(),args:['--no-sandbox']})
execFileSync('python3',[join(ROOT,'tools','ssi_inline.py'),'/pages/posteit-area/private/myposte/bpol/conti.shtml','__si_conti.html'],{cwd:ROOT})
for (const L of [768,1334]) {
  const pg = await b.newPage({viewport:{width:L,height:1000},deviceScaleFactor:1})
  await preparaPagina(pg)
  await pg.goto(`http://localhost:${P}/__si_conti.html`,{waitUntil:'networkidle',timeout:45000})
  await attendiImmagini(pg)
  const out = await pg.evaluate(()=>{
    const r2=n=>Math.round(n*100)/100, res=[]
    for (const e of document.querySelectorAll('.btn-default')) {
      const t=(e.textContent||'').replace(/\s+/g,' ').trim()
      if(!/Copia|Scarica|Condividi/.test(t)) continue
      const s=getComputedStyle(e), b=e.getBoundingClientRect()
      if(!b.width) continue
      const figli=[...e.children].map(c=>{const cb=c.getBoundingClientRect(),cs=getComputedStyle(c)
        return `${c.tagName.toLowerCase()}.${String(c.className.baseVal!==undefined?c.className.baseVal:c.className).trim().split(/\s+/).join('.')} ${r2(cb.width)}x${r2(cb.height)} mr=${cs.marginRight} ml=${cs.marginLeft}`})
      res.push({t:t.slice(0,40), w:r2(b.width), padL:s.paddingLeft, padR:s.paddingRight,
        fs:s.fontSize, ff:s.fontFamily.split(',')[0], figli, html:e.innerHTML.replace(/\s+/g,' ').slice(0,180)})
    }
    return res
  })
  console.log('=== '+L); for(const o of out) console.log(JSON.stringify(o))
  await pg.close()
}
await b.close(); srv.kill()
