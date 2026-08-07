import { readdirSync, existsSync } from 'node:fs'; import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
const ROOT = new URL('..', import.meta.url).pathname, KIT = join(ROOT,'kit_posteit_current'), PORTA=8107
function chr(){for(const d of readdirSync('/opt/pw-browsers'))for(const c of [join('/opt/pw-browsers',d,'chrome-linux','chrome'),join('/opt/pw-browsers',d,'chrome-linux','headless_shell')])if(existsSync(c))return c}
const { chromium } = await import('playwright-core')
const s = spawn('python3',['-m','http.server',String(PORTA)],{cwd:KIT,stdio:'ignore'}); await new Promise(r=>setTimeout(r,700))
const b = await chromium.launch({ executablePath: chr(), args:['--no-sandbox'] })
for (const [pag,sel] of [['/pages/posteit/home.shtml','#content-abstract-hero h1'],['/pages/posteit/approfondimento.shtml','#content-abstract h1'],['/pages/posteit/gamma.shtml','#content-abstract h1']]) {
  const slug='__gate_h1_'+pag.replace(/[^a-z0-9]/gi,'_')+'.html'
  try { execFileSync('python3',[join(ROOT,'tools','ssi_inline.py'),pag,slug],{cwd:ROOT}) } catch(e){ console.log(pag,'NO'); continue }
  const r=[]
  for (const L of [375,768,992,1200]) {
    const pg=await b.newPage({viewport:{width:L,height:900}}); await pg.goto(`http://localhost:${PORTA}/${slug}`,{waitUntil:'networkidle'})
    r.push(await pg.evaluate(sel=>{const e=document.querySelector(sel);if(!e)return '-';const s=getComputedStyle(e);return s.fontSize+'/'+s.lineHeight},sel)); await pg.close()
  }
  console.log(pag.padEnd(38), sel.padEnd(24), r.join('  '))
}
await b.close(); s.kill()
