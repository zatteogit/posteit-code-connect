// Dump dell'albero di UN blocco `main > .content` di myposte-index, alle quattro bande.
// USO: node scratchpad/sonda-blocco-mp.mjs <indice> [profondita]
import { INIT_EAGER, attendiImmagini } from '/home/user/posteit-code-connect/tools/gate/eager.mjs'
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs'
import { execFileSync, spawn } from 'node:child_process'
import { readFileSync } from 'node:fs'
const ROOT='/home/user/posteit-code-connect/'
const IDX = Number(process.argv[2] ?? 3), PROF = Number(process.argv[3] ?? 6)
const riga = readFileSync(ROOT+'scratchpad/pagine.tsv','utf8').trim().split('\n').map(r=>r.split('\t')).find(([n])=>n==='myposte-index')
const { chromium } = await import('playwright-core')
const srv = spawn('python3',['-m','http.server','8292'],{cwd:ROOT+'kit_posteit_current',stdio:'ignore'})
await new Promise(r=>setTimeout(r,800))
const b = await chromium.launch({executablePath:trovaChromium(),args:['--no-sandbox']})
execFileSync('python3',[ROOT+'tools/ssi_inline.py',riga[1],'__bmq.html'],{cwd:ROOT})
for (const L of [414,768,1024,1334]) {
  const pg = await b.newPage({viewport:{width:L,height:1000},deviceScaleFactor:1})
  await pg.addInitScript(INIT_EAGER)
  await pg.goto(`http://127.0.0.1:8292/__bmq.html`,{waitUntil:'networkidle'})
  await attendiImmagini(pg)
  const res = await pg.evaluate(([IDX,PROF]) => {
    const cs=n=>getComputedStyle(n)
    const bl=[...document.querySelectorAll('main > .content')][IDX]
    const out=[]
    const wk=(n,d)=>{ const r=n.getBoundingClientRect()
      out.push(' '.repeat(d)+n.tagName+' .'+String(n.className||'').slice(0,46)+' | y '+Math.round(r.y)+' h '+Math.round(r.height*100)/100+' w '+Math.round(r.width*100)/100+' m '+cs(n).margin+' p '+cs(n).padding+(n.children.length?'':' « '+n.textContent.trim().replace(/\s+/g,' ').slice(0,40)))
      if (d<PROF) [...n.children].forEach(c=>wk(c,d+1)) }
    wk(bl,0); return out.join('\n')
  }, [IDX,PROF])
  console.log('=== '+L+'\n'+res)
  await pg.close()
}
await b.close(); srv.kill()
