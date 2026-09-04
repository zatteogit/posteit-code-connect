// L'accordion del wizard VOL: la spunta di passo completato e le due altezze.
import { execFileSync } from 'node:child_process'
import { join, dirname, extname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright-core'
import { trovaChromium } from '../../tools/gate/chromium.mjs'
import { preparaPagina, attendiImmagini } from '../../tools/gate/eager.mjs'
import { createServer } from 'node:http'
import { readFileSync, existsSync, unlinkSync } from 'node:fs'
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..')
const KIT = join(ROOT, 'kit_posteit_current')
const MIME = { '.html':'text/html','.css':'text/css','.js':'text/javascript','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml','.woff2':'font/woff2','.ttf':'font/ttf' }
const srv = createServer((q,r)=>{ const p=join(KIT,decodeURIComponent(q.url.split('?')[0]))
  if(!existsSync(p)||p.endsWith('/')){r.writeHead(404);return r.end()}
  r.writeHead(200,{'Content-Type':MIME[extname(p)]||'application/octet-stream'}); r.end(readFileSync(p)) })
await new Promise(r=>srv.listen(8096,r))
const browser = await chromium.launch({ executablePath: trovaChromium(), args:['--no-sandbox'] })
const tmp='__acc_vol.html'
try {
  execFileSync('python3',[join(ROOT,'tools','ssi_inline.py'),'/pages/posteit-area/form-generic/vol-01.shtml',tmp],{cwd:ROOT})
  const out={}
  for (const w of [414,1334]) {
    const ctx=await browser.newContext({viewport:{width:w,height:1000}})
    const pg=await ctx.newPage(); await preparaPagina(pg)
    await pg.goto(`http://localhost:8096/${tmp}`,{waitUntil:'networkidle'}); await attendiImmagini(pg)
    out[w]=await pg.evaluate(()=>{
      const res=[]
      for (const g of document.querySelectorAll('.panel-group-pills, .pills-wrap-accordion')) {
        for (const t of g.querySelectorAll('.accordion-toggle')) {
          const r=t.getBoundingClientRect(), cs=getComputedStyle(t)
          const panel=t.closest('.panel')
          const succ=t.querySelector('.icon-success')
          const sr=succ?succ.getBoundingClientRect():null
          const use=succ?succ.querySelector('use'):null
          res.push({ txt:(t.textContent||'').trim().slice(0,30), w:+r.width.toFixed(2), h:+r.height.toFixed(2),
            pad:cs.padding, fs:cs.fontSize+'/'+cs.lineHeight+' '+cs.fontWeight,
            aperto: t.getAttribute('aria-expanded')==='true' || !t.classList.contains('collapsed'),
            panelH: panel?+panel.getBoundingClientRect().height.toFixed(2):null,
            check: succ?{w:+sr.width.toFixed(2),h:+sr.height.toFixed(2), fill:getComputedStyle(succ.querySelector('svg')||succ).fill,
              href:use?(use.getAttribute('xlink:href')||use.getAttribute('href')||'').split('#')[1]:null, ml:getComputedStyle(succ).marginLeft, mr:getComputedStyle(succ).marginRight}:null })
        }
      }
      return res
    })
    await ctx.close()
  }
  console.log(JSON.stringify(out,null,1))
} finally { await browser.close(); srv.close(); const p=join(KIT,tmp); if(existsSync(p)) unlinkSync(p) }
