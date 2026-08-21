import { INIT_EAGER, attendiImmagini } from '/home/user/posteit-code-connect/tools/gate/eager.mjs'
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs'
import { execFileSync, spawn } from 'node:child_process'
import { readFileSync } from 'node:fs'
const ROOT='/home/user/posteit-code-connect/'
const riga = readFileSync(ROOT+'scratchpad/pagine.tsv','utf8').trim().split('\n').map(r=>r.split('\t')).find(([n])=>n==='myposte-index')
const { chromium } = await import('playwright-core')
const srv = spawn('python3',['-m','http.server','8301'],{cwd:ROOT+'kit_posteit_current',stdio:'ignore'})
await new Promise(r=>setTimeout(r,800))
const b = await chromium.launch({executablePath:trovaChromium(),args:['--no-sandbox']})
execFileSync('python3',[ROOT+'tools/ssi_inline.py',riga[1],'__b8s.html'],{cwd:ROOT})
for (const L of [414,1334]) {
  const pg = await b.newPage({viewport:{width:L,height:1000},deviceScaleFactor:1})
  await pg.addInitScript(INIT_EAGER)
  await pg.goto(`http://127.0.0.1:8301/__b8s.html`,{waitUntil:'networkidle'})
  await attendiImmagini(pg)
  const r = await pg.evaluate(() => {
    const bl=[...document.querySelectorAll('main > .content')][8]
    const cs=n=>{const c=getComputedStyle(n); return {fs:c.fontSize, lh:c.lineHeight, fw:c.fontWeight, col:c.color, ta:c.textAlign}}
    const q=s=>bl.querySelector(s)
    return { h2: cs(q('h2')), h3: cs(q('h3')), p: cs(q('p')), a: cs(q('.btn')),
      btnBox: (()=>{const a=q('.btn'); const b=a.getBoundingClientRect(); return {w:Math.round(b.width*100)/100,h:Math.round(b.height*100)/100, pad:getComputedStyle(a).padding, br:getComputedStyle(a).borderRadius, bg:getComputedStyle(a).backgroundColor}})(),
      txt: { h2:q('h2').textContent.trim(), h3:q('h3').textContent.trim(), p:q('p').textContent.trim(), a:q('.btn').textContent.trim() } }
  })
  console.log(L, JSON.stringify(r))
  await pg.close()
}
await b.close(); srv.kill()
