import { INIT_EAGER, attendiImmagini } from '/home/user/posteit-code-connect/tools/gate/eager.mjs'
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs'
import { execFileSync, spawn } from 'node:child_process'
import { readFileSync } from 'node:fs'
const ROOT='/home/user/posteit-code-connect/'
const pagine = readFileSync(ROOT+'scratchpad/pagine.tsv','utf8').trim().split('\n').map(r=>r.split('\t'))
const { chromium } = await import('playwright-core')
const srv = spawn('python3',['-m','http.server','8281'],{cwd:ROOT+'kit_posteit_current',stdio:'ignore'})
await new Promise(r=>setTimeout(r,800))
const b = await chromium.launch({executablePath:trovaChromium(),args:['--no-sandbox']})
for (const nome of ['landing','premium','scheda-default','brand']) {
  const riga = pagine.find(([n])=>n===nome); if (!riga) continue
  execFileSync('python3',[ROOT+'tools/ssi_inline.py',riga[1],`__cp_${nome}.html`],{cwd:ROOT})
  for (const L of [414]) {
    const pg = await b.newPage({viewport:{width:L,height:1000},deviceScaleFactor:1})
    await pg.addInitScript(INIT_EAGER)
    await pg.goto(`http://127.0.0.1:8281/__cp_${nome}.html`,{waitUntil:'networkidle'})
    await attendiImmagini(pg)
    const r = await pg.evaluate(() => [...document.querySelectorAll('.panel-cards-picture')].map(p=>{
      const f=p.querySelector('.panel-footer'); const bc=p.querySelector('.btn-container')
      return { card: Math.round(p.getBoundingClientRect().height*100)/100, foot: f?Math.round(f.getBoundingClientRect().height*100)/100:null,
        bcCls: bc?String(bc.className):null, bcM: bc?getComputedStyle(bc).margin:null, bcH: bc?Math.round(bc.getBoundingClientRect().height*100)/100:null }
    }))
    console.log(nome, L, JSON.stringify(r))
    await pg.close()
  }
}
await b.close(); srv.kill()
