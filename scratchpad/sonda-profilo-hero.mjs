import { INIT_EAGER, attendiImmagini } from '/home/user/posteit-code-connect/tools/gate/eager.mjs'
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs'
import { execFileSync, spawn } from 'node:child_process'
import { readFileSync } from 'node:fs'
const ROOT='/home/user/posteit-code-connect/'
const riga = readFileSync(ROOT+'scratchpad/pagine.tsv','utf8').trim().split('\n').map(r=>r.split('\t')).find(([n])=>n==='profilo')
const { chromium } = await import('playwright-core')
const srv = spawn('python3',['-m','http.server','8233'],{cwd:ROOT+'kit_posteit_current',stdio:'ignore'})
await new Promise(r=>setTimeout(r,800))
const b = await chromium.launch({executablePath:trovaChromium(),args:['--no-sandbox']})
execFileSync('python3',[ROOT+'tools/ssi_inline.py',riga[1],'__hp.html'],{cwd:ROOT})
for (const L of [414,768,1024,1334]) {
  const pg = await b.newPage({viewport:{width:L,height:1000},deviceScaleFactor:1})
  await pg.addInitScript(INIT_EAGER)
  await pg.goto(`http://127.0.0.1:8233/__hp.html`,{waitUntil:'networkidle'})
  await attendiImmagini(pg)
  const r = await pg.evaluate(() => {
    const ab = document.querySelector('#content-abstract')
    const cs = getComputedStyle(ab)
    const after = getComputedStyle(ab,'::after'), before = getComputedStyle(ab,'::before')
    const pic = ab.querySelector('picture, img, svg')
    const svg = document.querySelector('#content-main svg[viewBox="0 0 50 50"]') || document.querySelector('svg[viewBox="0 0 50 50"]')
    const t = svg && svg.querySelector('text')
    return {
      abBg: cs.backgroundImage.slice(0,90), abBgPos: cs.backgroundPosition, abBgSize: cs.backgroundSize,
      after: {c:after.content, bg:after.backgroundImage.slice(0,80), w:after.width, h:after.height, bottom:after.bottom},
      before: {c:before.content, bg:before.backgroundImage.slice(0,60), w:before.width, h:before.height},
      picNell_hero: pic ? pic.tagName+' '+JSON.stringify(pic.getBoundingClientRect()) : 'NESSUNA',
      anello: svg ? { box: svg.getBoundingClientRect(), color: getComputedStyle(svg).color,
                      testo: t ? {chars:t.textContent, fill:t.getAttribute('fill'), fw:t.getAttribute('font-weight'), fs:t.getAttribute('font-size')} : null } : 'nessun svg 50'
    }
  })
  console.log('===',L,'==='); console.log(JSON.stringify(r,null,1))
  await pg.close()
}
await b.close(); srv.kill()
