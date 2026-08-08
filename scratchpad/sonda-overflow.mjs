// CHI RITAGLIA, NEL KIT. In Figma un antenato con `clipsContent` taglia anche
// l'OMBRA dei discendenti; in CSS `overflow:hidden` fa lo stesso. Quindi la
// domanda non è «va tolto il clip» ma «quali di questi elementi hanno davvero
// overflow nascosto nel kit». Si legge dal DOM renderizzato, non dal CSS.
import { readdirSync, existsSync } from 'node:fs'; import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
const ROOT = new URL('..', import.meta.url).pathname, KIT = join(ROOT,'kit_posteit_current'), P=8181
const chr=()=>{for(const d of readdirSync('/opt/pw-browsers'))for(const c of [join('/opt/pw-browsers',d,'chrome-linux','chrome'),join('/opt/pw-browsers',d,'chrome-linux','headless_shell')])if(existsSync(c))return c}
const { chromium } = await import('playwright-core')
const s = spawn('python3',['-m','http.server',String(P)],{cwd:KIT,stdio:'ignore'}); await new Promise(r=>setTimeout(r,700))
const b = await chromium.launch({ executablePath: chr(), args:['--no-sandbox'] })
const SEL = ['main','main > .content','.content-wrap','.container','.row','[class*="col-"]',
             '.slick-list','.slick-track','.panel','.main-pills-wrap','.row-space','.row-group']
const out = {}
for (const [nome,path] of [['home','/pages/posteit/home.shtml'],['a01','/pages/posteit/scheda-concept-a01-elenco.shtml'],['scheda-default','/pages/posteit/scheda-default.shtml']]) {
  const slug = `__ovf_${nome}.html`
  execFileSync('python3',[join(ROOT,'tools','ssi_inline.py'),path,slug],{cwd:ROOT})
  const pg = await b.newPage({ viewport:{width:1334,height:1000} })
  await pg.goto(`http://localhost:${P}/${slug}`,{waitUntil:'networkidle'})
  out[nome] = await pg.evaluate(sels => {
    const r = {}
    for (const s of sels) {
      const els = [...document.querySelectorAll(s)]
      const m = {}
      for (const e of els) {
        const cs = getComputedStyle(e)
        const k = `${cs.overflowX}/${cs.overflowY}`
        m[k] = (m[k]||0)+1
      }
      r[s] = { n: els.length, overflow: m }
    }
    return r
  }, SEL)
  await pg.close()
}
await b.close(); s.kill()
for (const [pag,v] of Object.entries(out)) {
  console.log('==',pag)
  for (const [sel,d] of Object.entries(v)) console.log(`  ${sel.padEnd(24)} n=${String(d.n).padStart(4)}  ${JSON.stringify(d.overflow)}`)
}
