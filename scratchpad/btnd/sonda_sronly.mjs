// Che cosa il kit nasconde ai vedenti ma rende ai lettori di schermo: e' la
// generalizzazione del precedente `form-fieldset legend=sr-only`, dove Figma
// DISEGNA un elemento che il kit nasconde.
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
const pagine = readFileSync(join(ROOT, 'scratchpad/pagine.tsv'), 'utf8').trim().split('\n')
  .map(l => l.split('\t')).filter(a => a.length >= 2)
const MIME = { '.html':'text/html','.css':'text/css','.js':'text/javascript','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.svg':'image/svg+xml','.woff2':'font/woff2','.ttf':'font/ttf','.json':'application/json' }
const srv = createServer((req,res)=>{ const p=join(KIT,decodeURIComponent(req.url.split('?')[0]))
  if(!existsSync(p)||p.endsWith('/')){res.writeHead(404);return res.end()}
  res.writeHead(200,{'Content-Type':MIME[extname(p)]||'application/octet-stream'}); res.end(readFileSync(p)) })
await new Promise(r=>srv.listen(8097,r))
const browser = await chromium.launch({ executablePath: trovaChromium(), args:['--no-sandbox'] })
const agg = {}
const tmps = []
try {
  for (const [slug, rel] of pagine) {
    const tmp = `__sr_${slug.replace(/[^a-z0-9]/gi,'_')}.html`; tmps.push(tmp)
    try { execFileSync('python3',[join(ROOT,'tools','ssi_inline.py'), rel, tmp],{cwd:ROOT}) } catch { continue }
    const ctx = await browser.newContext({ viewport:{width:1334,height:1000} })
    const pg = await ctx.newPage(); await preparaPagina(pg)
    await pg.goto(`http://localhost:8097/${tmp}`,{waitUntil:'networkidle'}); await attendiImmagini(pg)
    const r = await pg.evaluate(() => {
      const res = []
      for (const e of document.querySelectorAll('[class*="sr-only"],[class*="sr-xs-only"],[class*="visually-hidden"]')) {
        const cls = e.className.toString()
        const rr = e.getBoundingClientRect()
        res.push({ tag: e.tagName.toLowerCase(), cls: cls.slice(0,60),
          txt: (e.textContent||'').trim().slice(0,40),
          reso: rr.width > 2 && rr.height > 2,
          padre: e.parentElement ? e.parentElement.className.toString().slice(0,40) : '' })
      }
      return res
    })
    await ctx.close()
    for (const x of r) {
      const k = x.tag + ' | ' + x.cls.split(/\s+/).filter(c=>/sr-|visually/.test(c)).join(' ') + ' | ' + (x.reso ? 'RESO' : 'nascosto')
      agg[k] = agg[k] || { n: 0, pagine: new Set(), esempi: new Set() }
      agg[k].n++; agg[k].pagine.add(slug); if (agg[k].esempi.size < 3) agg[k].esempi.add(x.txt || '(vuoto)')
    }
  }
} finally {
  await browser.close(); srv.close()
  for (const t of tmps) { const p = join(KIT, t); if (existsSync(p)) unlinkSync(p) }
}
const out = Object.entries(agg).sort((a,b)=>b[1].n-a[1].n)
  .map(([k,v])=>({ k, n: v.n, pagine: v.pagine.size, esempi: [...v.esempi] }))
console.log(JSON.stringify(out, null, 1))
