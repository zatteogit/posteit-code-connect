// Misura «Contatta» di myposte-index e i .btn-link di posteid/bacheca: la voce
// 12-ter porta numeri presi da un giro precedente, e una voce di backlog con un
// numero dentro va ri-censita prima di eseguirla.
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
const CASI = [
  { slug: 'myposte-index', rel: '/pages/posteit-area/private/myposte/index.shtml', sel: 'a.btn.btn-default[title*="Contatta"]' },
  { slug: 'posteid', rel: '/pages/posteit-area/iniziative/posteid/posteid.shtml', sel: '.btn.btn-link' },
  { slug: 'bacheca', rel: '/pages/posteit-area/private/myposte/bacheca.shtml', sel: '.btn.btn-link' },
]
const LARG = [414, 768, 1024, 1334]
const MIME = { '.html':'text/html','.css':'text/css','.js':'text/javascript','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.svg':'image/svg+xml','.woff2':'font/woff2','.ttf':'font/ttf','.json':'application/json' }
const srv = createServer((req,res)=>{ const p=join(KIT,decodeURIComponent(req.url.split('?')[0]))
  if(!existsSync(p)||p.endsWith('/')){res.writeHead(404);return res.end()}
  res.writeHead(200,{'Content-Type':MIME[extname(p)]||'application/octet-stream'}); res.end(readFileSync(p)) })
await new Promise(r=>srv.listen(8098,r))
const browser = await chromium.launch({ executablePath: trovaChromium(), args:['--no-sandbox'] })
const out = {}
for (const c of CASI) {
  const tmp = `__ct_${c.slug.replace(/[^a-z0-9]/gi,'_')}.html`
  execFileSync('python3',[join(ROOT,'tools','ssi_inline.py'), c.rel, tmp],{cwd:ROOT})
  out[c.slug] = {}
  for (const w of LARG) {
    const ctx = await browser.newContext({ viewport:{width:w,height:1000} })
    const pg = await ctx.newPage(); await preparaPagina(pg)
    await pg.goto(`http://localhost:8098/${tmp}`,{waitUntil:'networkidle'}); await attendiImmagini(pg)
    out[c.slug][w] = await pg.evaluate(sel => [...document.querySelectorAll(sel)].map(e => {
      const r = e.getBoundingClientRect(), cs = getComputedStyle(e)
      const figli = [...e.children].map(k => { const kr = k.getBoundingClientRect(), kc = getComputedStyle(k)
        return { cls: k.className.toString().slice(0,40), w:+kr.width.toFixed(2), disp:kc.display,
                 ml:kc.marginLeft, mr:kc.marginRight, dx:+(kr.left-r.left).toFixed(2) } })
      return { txt: e.textContent.trim().slice(0,28), w:+r.width.toFixed(2), h:+r.height.toFixed(2),
               pad: cs.paddingLeft+'/'+cs.paddingRight, bw: cs.borderLeftWidth,
               fs: cs.fontSize+'/'+cs.lineHeight+' '+cs.fontWeight, figli }
    }).filter(r => r.w > 0), c.sel)
    await ctx.close()
  }
  unlinkSync(join(KIT,tmp))
}
await browser.close(); srv.close()
console.log(JSON.stringify(out,null,1))
