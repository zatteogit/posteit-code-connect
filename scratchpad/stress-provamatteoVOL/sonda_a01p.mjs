import { spawn } from 'node:child_process'
import { chromium } from 'playwright-core'
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs'
import { preparaPagina } from '/home/user/posteit-code-connect/tools/gate/eager.mjs'
const srv = spawn('python3', ['-m','http.server','8093','--directory','/home/user/posteit-code-connect/kit_posteit_current'], {stdio:'ignore'})
await new Promise(r=>setTimeout(r,1200))
const br = await chromium.launch({executablePath: trovaChromium()})
const pg = await br.newPage({viewport:{width:1334,height:900}})
await preparaPagina(pg)
await pg.goto('http://127.0.0.1:8093/__a01.html', {waitUntil:'load'})
const out = await pg.evaluate(()=>{
  const ps=[...document.querySelectorAll('.box-editable-area p')].slice(0,2)
  return ps.map(p=>{const s=getComputedStyle(p); const r=document.createRange(); r.selectNodeContents(p); const rects=[...r.getClientRects()].map(x=>Math.round(x.width)); return {text:p.textContent.trim(), len:p.textContent.trim().length, fs:s.fontSize, lh:s.lineHeight, ls:s.letterSpacing, fw:s.fontWeight, ff:s.fontFamily.slice(0,20), h:p.getBoundingClientRect().height, lines:rects}})
})
await br.close(); srv.kill()
console.log(JSON.stringify(out))
