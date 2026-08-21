import { INIT_EAGER, attendiImmagini } from '/home/user/posteit-code-connect/tools/gate/eager.mjs'
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs'
import { execFileSync, spawn } from 'node:child_process'
import { readFileSync } from 'node:fs'
const ROOT='/home/user/posteit-code-connect/'
const riga = readFileSync(ROOT+'scratchpad/pagine.tsv','utf8').trim().split('\n').map(r=>r.split('\t')).find(([n])=>n==='profilo')
const { chromium } = await import('playwright-core')
const srv = spawn('python3',['-m','http.server','8237'],{cwd:ROOT+'kit_posteit_current',stdio:'ignore'})
await new Promise(r=>setTimeout(r,800))
const b = await chromium.launch({executablePath:trovaChromium(),args:['--no-sandbox']})
execFileSync('python3',[ROOT+'tools/ssi_inline.py',riga[1],'__pp.html'],{cwd:ROOT})
for (const L of [414,768,1024,1334]) {
  const pg = await b.newPage({viewport:{width:L,height:1000},deviceScaleFactor:1})
  await pg.addInitScript(INIT_EAGER)
  await pg.goto(`http://127.0.0.1:8237/__pp.html`,{waitUntil:'networkidle'})
  await attendiImmagini(pg)
  const r = await pg.evaluate(() => {
    const ab=document.querySelector('#content-abstract')
    const a=getComputedStyle(ab,'::after'), bx=ab.getBoundingClientRect()
    return { bloccoH: bx.height, bloccoBottom: bx.bottom,
             after:{content:a.content, display:a.display, img:(a.backgroundImage.match(/[^/]+\.png/)||['-'])[0],
                    w:a.width, h:a.height, bottom:a.bottom, pos:a.backgroundPosition, size:a.backgroundSize, rep:a.backgroundRepeat} }
  })
  console.log(L, JSON.stringify(r))
  await pg.close()
}
await b.close(); srv.kill()
