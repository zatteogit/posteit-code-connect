import { INIT_EAGER, attendiImmagini } from '/home/user/posteit-code-connect/tools/gate/eager.mjs'
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs'
import { execFileSync, spawn } from 'node:child_process'
import { readFileSync } from 'node:fs'
const ROOT='/home/user/posteit-code-connect/'
const righe = readFileSync(ROOT+'scratchpad/pagine.tsv','utf8').trim().split('\n').map(r=>r.split('\t'))
const PAG=['profilo','assistenza-recupero-credenziali','hub-indice','hub-scheda','posteid','appuntamenti-home','approfondimento','documentale','glossario','bacheca-messaggio']
const { chromium } = await import('playwright-core')
const srv = spawn('python3',['-m','http.server','8239'],{cwd:ROOT+'kit_posteit_current',stdio:'ignore'})
await new Promise(r=>setTimeout(r,800))
const b = await chromium.launch({executablePath:trovaChromium(),args:['--no-sandbox']})
console.log('pagina'.padEnd(34)+'xs'.padEnd(10)+'sm'.padEnd(10)+'md'.padEnd(10)+'lg')
for (const p of PAG) {
  const riga = righe.find(([n])=>n===p); if(!riga){console.log(p,'assente');continue}
  const slug=`__ha_${p}.html`
  execFileSync('python3',[ROOT+'tools/ssi_inline.py',riga[1],slug],{cwd:ROOT})
  const out=[]
  for (const L of [414,768,1024,1334]) {
    const pg = await b.newPage({viewport:{width:L,height:900},deviceScaleFactor:1})
    await pg.addInitScript(INIT_EAGER)
    await pg.goto(`http://127.0.0.1:8239/${slug}`,{waitUntil:'networkidle'})
    await attendiImmagini(pg)
    const r = await pg.evaluate(() => {
      const h=document.querySelector('#content-abstract .abstract-heading')
      if(!h) return 'assente'
      return getComputedStyle(h).textAlign
    })
    out.push(r); await pg.close()
  }
  console.log(p.padEnd(34)+out.map(o=>o.padEnd(10)).join(''))
}
await b.close(); srv.kill()
