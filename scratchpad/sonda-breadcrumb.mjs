// Chi decide che la .breadcrumb rende 0 a xs? CSS.getMatchedStylesForNode.
import { INIT_EAGER, attendiImmagini } from '/home/user/posteit-code-connect/tools/gate/eager.mjs'
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs'
import { execFileSync, spawn } from 'node:child_process'
import { readFileSync } from 'node:fs'
const ROOT='/home/user/posteit-code-connect/'
const righe = readFileSync(ROOT+'scratchpad/pagine.tsv','utf8').trim().split('\n').map(r=>r.split('\t'))
const { chromium } = await import('playwright-core')
const srv = spawn('python3',['-m','http.server','8231'],{cwd:ROOT+'kit_posteit_current',stdio:'ignore'})
await new Promise(r=>setTimeout(r,800))
const b = await chromium.launch({executablePath:trovaChromium(),args:['--no-sandbox']})
for (const p of ['profilo','glossario']) {
  const riga = righe.find(([n])=>n===p)
  const slug = `__bc_${p}.html`
  execFileSync('python3',[ROOT+'tools/ssi_inline.py',riga[1],slug],{cwd:ROOT})
  const pg = await b.newPage({viewport:{width:414,height:1000},deviceScaleFactor:1})
  await pg.addInitScript(INIT_EAGER)
  await pg.goto(`http://127.0.0.1:8231/${slug}`,{waitUntil:'networkidle'})
  await attendiImmagini(pg)
  const r = await pg.evaluate(() => {
    const ol = document.querySelector('#content-abstract .breadcrumb')
    if (!ol) return 'nessuna ol'
    const cs = getComputedStyle(ol)
    const lis = [...ol.querySelectorAll('li')].map(li => {
      const c = getComputedStyle(li)
      return `li.${li.className||'(nessuna)'} display=${c.display} h=${li.getBoundingClientRect().height} txt="${li.textContent.trim().slice(0,30)}"`
    })
    return { olDisplay: cs.display, olH: ol.getBoundingClientRect().height,
             olPad: cs.padding, olMargin: cs.margin, olOverflow: cs.overflow, lis }
  })
  console.log('===', p, '@414 ===')
  console.log(JSON.stringify(r,null,1))
  await pg.close()
}
await b.close(); srv.kill()
