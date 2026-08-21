import { INIT_EAGER, attendiImmagini } from '/home/user/posteit-code-connect/tools/gate/eager.mjs'
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs'
import { execFileSync, spawn } from 'node:child_process'
import { readFileSync } from 'node:fs'
const ROOT='/home/user/posteit-code-connect/'
const riga = readFileSync(ROOT+'scratchpad/pagine.tsv','utf8').trim().split('\n').map(r=>r.split('\t')).find(([n])=>n==='myposte-index')
const { chromium } = await import('playwright-core')
const srv = spawn('python3',['-m','http.server','8275'],{cwd:ROOT+'kit_posteit_current',stdio:'ignore'})
await new Promise(r=>setTimeout(r,800))
const b = await chromium.launch({executablePath:trovaChromium(),args:['--no-sandbox']})
execFileSync('python3',[ROOT+'tools/ssi_inline.py',riga[1],'__bb.html'],{cwd:ROOT})
for (const L of [414,768,1024,1334]) {
  const pg = await b.newPage({viewport:{width:L,height:1000},deviceScaleFactor:1})
  await pg.addInitScript(INIT_EAGER)
  await pg.goto(`http://127.0.0.1:8275/__bb.html`,{waitUntil:'networkidle'})
  await attendiImmagini(pg)
  const res = await pg.evaluate(() => {
    const cs=n=>getComputedStyle(n), rb=n=>{const r=n.getBoundingClientRect();return {x:Math.round(r.x*100)/100,y:Math.round(r.y*100)/100,w:Math.round(r.width*100)/100,h:Math.round(r.height*100)/100}}
    const bl=[...document.querySelectorAll('main > .content')][7]
    const track = bl.querySelector('.slick-h-scroll-items')
    const list = bl.querySelector('.slick-list')
    const dots = bl.querySelector('.slick-dots')
    const cards = [...bl.querySelectorAll('.slick-slide, .slick-h-scroll-items > div')]
    return { track: track?{...rb(track), cls:String(track.className), of:cs(track).overflow, m:cs(track).margin}:null,
      list: list?{...rb(list), of:cs(list).overflow, m:cs(list).margin, p:cs(list).padding}:null,
      dots: dots?{...rb(dots), n: dots.children.length, punti: [...dots.children].map(li=>{const b=li.querySelector('button'); return {cls:String(li.className), w: b?Math.round(b.getBoundingClientRect().width*100)/100:null, h: b?Math.round(b.getBoundingClientRect().height*100)/100:null}})}:null,
      n: cards.length,
      alberi: [...bl.querySelectorAll('.slick-slide')].slice(0,1).map(sl=>{ const o=[]; const wk=(n,d)=>{o.push(' '.repeat(d)+n.tagName+' .'+String(n.className||'').slice(0,40)+' | h '+Math.round(n.getBoundingClientRect().height*100)/100+' m '+cs(n).margin+' p '+cs(n).padding+' fs '+cs(n).fontSize+'/'+cs(n).lineHeight); if(d<9)[...n.children].forEach(c=>wk(c,d+1))}; wk(sl,0); return o.join('\n') }),
      slide: [...bl.querySelectorAll('.slick-slide')].map(sl=>{ const p=sl.querySelector('.panel'); const h=sl.querySelector('h3,h2,.cards-text-heading'); const im=sl.querySelector('img'); const ft=sl.querySelector('.panel-footer');
        return { cls: p?String(p.className).slice(0,60):null, box: p?rb(p):null, tit: h?h.textContent.trim().replace(/\s+/g,' ').slice(0,40):null, titBox: h?rb(h):null, img: im?{src:im.getAttribute('src'),...rb(im)}:null, foot: ft?rb(ft):null } }),
      cards: cards.slice(0,14).map(c=>({cls:String(c.className).slice(0,40), ...rb(c), inner: c.firstElementChild?{cls:String(c.firstElementChild.className).slice(0,50), ...rb(c.firstElementChild)}:null})) }
  })
  console.log('=== '+L+'\n'+JSON.stringify(res,null,1))
  await pg.close()
}
await b.close(); srv.kill()
