// Colore delle icone della fedbar (.fedbar-object) a riposo: il commento del
// 04/09 dice «colore icone errato» sui due bottoni assistenza e bacheca.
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
  { slug: 'home', rel: '/pages/posteit/home.shtml' },
  { slug: 'myposte-index', rel: '/pages/posteit-area/private/myposte/index.shtml' },
  { slug: 'appuntamenti-home', rel: '/pages/posteit-area/appuntamenti/appuntamenti-home.shtml' },
]
const LARG = [414, 1334]
const MIME = { '.html':'text/html','.css':'text/css','.js':'text/javascript','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.svg':'image/svg+xml','.woff2':'font/woff2','.ttf':'font/ttf','.json':'application/json' }
const srv = createServer((req,res)=>{ const p=join(KIT,decodeURIComponent(req.url.split('?')[0]))
  if(!existsSync(p)||p.endsWith('/')){res.writeHead(404);return res.end()}
  res.writeHead(200,{'Content-Type':MIME[extname(p)]||'application/octet-stream'}); res.end(readFileSync(p)) })
await new Promise(r=>srv.listen(8099,r))
const browser = await chromium.launch({ executablePath: trovaChromium(), args:['--no-sandbox'] })
const out = {}
const tmps = []
try {
  for (const c of CASI) {
    const tmp = `__fb_${c.slug}.html`; tmps.push(tmp)
    execFileSync('python3',[join(ROOT,'tools','ssi_inline.py'), c.rel, tmp],{cwd:ROOT})
    out[c.slug] = {}
    for (const w of LARG) {
      const ctx = await browser.newContext({ viewport:{width:w,height:1000} })
      const pg = await ctx.newPage(); await preparaPagina(pg)
      await pg.goto(`http://localhost:8099/${tmp}`,{waitUntil:'networkidle'}); await attendiImmagini(pg)
      out[c.slug][w] = await pg.evaluate(() => {
        const res = []
        for (const e of document.querySelectorAll('#content-fedbar .fedbar-object, #content-fedbar .pi-targetarea, .navbar-object')) {
          const r = e.getBoundingClientRect(); if (!r.width) continue
          const svg = e.querySelector('svg'), use = e.querySelector('use')
          const cs = getComputedStyle(e)
          res.push({ cls: e.className.toString().slice(0,46), txt: e.textContent.trim().slice(0,20),
            w:+r.width.toFixed(2), h:+r.height.toFixed(2), color: cs.color,
            svgFill: svg ? getComputedStyle(svg).fill : null,
            useFill: use ? getComputedStyle(use).fill : null,
            href: use ? (use.getAttribute('xlink:href')||use.getAttribute('href')||'').split('#')[1] : null })
        }
        return res
      })
      await ctx.close()
    }
  }
} finally {
  await browser.close(); srv.close()
  for (const t of tmps) { const p = join(KIT, t); if (existsSync(p)) unlinkSync(p) }
}
console.log(JSON.stringify(out, null, 1))
