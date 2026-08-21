import { INIT_EAGER, attendiImmagini } from '/home/user/posteit-code-connect/tools/gate/eager.mjs'
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs'
import { execFileSync, spawn } from 'node:child_process'
import { readFileSync, writeFileSync } from 'node:fs'
const ROOT='/home/user/posteit-code-connect/'
const riga = readFileSync(ROOT+'scratchpad/pagine.tsv','utf8').trim().split('\n').map(r=>r.split('\t')).find(([n])=>n==='myposte-index')
const { chromium } = await import('playwright-core')
const srv = spawn('python3',['-m','http.server','8241'],{cwd:ROOT+'kit_posteit_current',stdio:'ignore'})
await new Promise(r=>setTimeout(r,800))
const b = await chromium.launch({executablePath:trovaChromium(),args:['--no-sandbox']})
execFileSync('python3',[ROOT+'tools/ssi_inline.py',riga[1],'__cs.html'],{cwd:ROOT})
const out={}
for (const L of [414,768,1024,1334]) {
  const pg = await b.newPage({viewport:{width:L,height:1000},deviceScaleFactor:1})
  await pg.addInitScript(INIT_EAGER)
  await pg.goto(`http://127.0.0.1:8241/__cs.html`,{waitUntil:'networkidle'})
  await attendiImmagini(pg)
  out[L] = await pg.evaluate(() => {
    const r = n => { const b=n.getBoundingClientRect(); return {x:Math.round(b.x*100)/100,y:Math.round(b.y*100)/100,w:Math.round(b.width*100)/100,h:Math.round(b.height*100)/100} }
    const cs = n => getComputedStyle(n)
    const blocco = document.querySelector('#content-main')
    const celle = [...blocco.querySelectorAll('.dashboard-item')]
    return {
      blocco: r(blocco),
      riga: (()=>{ const rw = blocco.querySelector('.row .row') || blocco.querySelector('.row'); return rw?r(rw):null })(),
      celle: celle.map(d => {
        const cella = d.parentElement
        const p = d.querySelector('.panel-cards-service')
        const wrap = p.querySelector('.panel-wrap')
        const head = p.querySelector('.panel-heading')
        const body = p.querySelector('.panel-body')
        const foot = p.querySelector('.panel-footer')
        const h3 = p.querySelector('.cards-text-heading')
        const ico = p.querySelector('.panel-heading .icon.icon-round')
        const svg = ico && ico.querySelector('svg')
        const box = p.querySelector('.box-rack')
        return {
          cellaCls: cella.className, cella: r(cella),
          cls: p.className, card: r(p),
          bg: cs(p).backgroundColor, radius: cs(p).borderRadius, bordo: cs(p).borderTopWidth+' '+cs(p).borderTopColor,
          ombra: cs(p).boxShadow.slice(0,40),
          wrap: {...r(wrap), pad: cs(wrap).padding, minH: cs(wrap).minHeight},
          head: {...r(head), pad: cs(head).padding},
          body: {...r(body), pad: cs(body).padding, m: cs(body).margin},
          contenuto: body ? [...body.children].map(c=>({cls:c.className, ...r(c), m:cs(c).margin})) : [],
          foot: foot ? {...r(foot), pad: cs(foot).padding} : null,
          h3: h3 ? {txt:h3.textContent.trim(), ...r(h3), fs:cs(h3).fontSize+'/'+cs(h3).lineHeight, fw:cs(h3).fontWeight} : null,
          ico: ico ? {...r(ico), bg:cs(ico).backgroundColor, radius:cs(ico).borderRadius} : null,
          svg: svg ? r(svg) : null,
          box: box ? {cls:box.className, ...r(box), pad:cs(box).padding, radius:cs(box).borderRadius, bg:cs(box).backgroundColor} : null,
          cta: (()=>{ const a=p.querySelector('.panel-footer a'); return a?{txt:a.textContent.trim().replace(/\s+/g,' ').slice(0,30), ...r(a)}:null })()
        }
      })
    }
  })
  await pg.close()
}
writeFileSync(ROOT+'scratchpad/kit-cards-service.json', JSON.stringify(out,null,1))
console.log('scritto', Object.keys(out).map(L=>`${L}: ${out[L].celle.length} card`).join(' | '))
await b.close(); srv.kill()
