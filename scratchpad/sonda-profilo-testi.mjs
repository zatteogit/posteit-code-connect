import { INIT_EAGER, attendiImmagini } from '/home/user/posteit-code-connect/tools/gate/eager.mjs'
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs'
import { execFileSync, spawn } from 'node:child_process'
import { readFileSync } from 'node:fs'
const ROOT='/home/user/posteit-code-connect/'
const riga = readFileSync(ROOT+'scratchpad/pagine.tsv','utf8').trim().split('\n').map(r=>r.split('\t')).find(([n])=>n==='profilo')
const { chromium } = await import('playwright-core')
const srv = spawn('python3',['-m','http.server','8235'],{cwd:ROOT+'kit_posteit_current',stdio:'ignore'})
await new Promise(r=>setTimeout(r,800))
const b = await chromium.launch({executablePath:trovaChromium(),args:['--no-sandbox']})
execFileSync('python3',[ROOT+'tools/ssi_inline.py',riga[1],'__pt.html'],{cwd:ROOT})
for (const L of [414,768,1024,1334]) {
  const pg = await b.newPage({viewport:{width:L,height:1000},deviceScaleFactor:1})
  await pg.addInitScript(INIT_EAGER)
  await pg.goto(`http://127.0.0.1:8235/__pt.html`,{waitUntil:'networkidle'})
  await attendiImmagini(pg)
  const r = await pg.evaluate(() => {
    const box = document.querySelector('.box-body p')
    const st = box.querySelector('strong')
    const br = box.querySelector('br')
    const p7 = document.querySelector('.col-sm-7 > p')
    const cs = getComputedStyle(box), css = getComputedStyle(st)
    return { boxH: box.getBoundingClientRect().height, boxW: box.getBoundingClientRect().width,
             boxFw: cs.fontWeight, boxFs: cs.fontSize+'/'+cs.lineHeight, boxCol: cs.color,
             strongFw: css.fontWeight, strongFs: css.fontSize, strongCol: css.color,
             brVisibile: br ? getComputedStyle(br).display : 'nessun br',
             testoBox: JSON.stringify(box.textContent),
             p7H: p7.getBoundingClientRect().height, p7: JSON.stringify(p7.textContent.slice(-24)),
             p7M: getComputedStyle(p7).marginTop+'/'+getComputedStyle(p7).marginBottom }
  })
  console.log('===',L,'===', JSON.stringify(r,null,1))
  await pg.close()
}
await b.close(); srv.kill()
