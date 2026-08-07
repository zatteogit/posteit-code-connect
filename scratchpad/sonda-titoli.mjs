// .title-large contro .title-extralarge (e h2 contro h1) alle quattro larghezze.
// Costruisco i casi da fuori: inietto gli elementi in una pagina vera, cosi' ogni classe esiste.
import { readdirSync, existsSync } from 'node:fs'; import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
const ROOT=new URL('..',import.meta.url).pathname, KIT=join(ROOT,'kit_posteit_current'), PORTA=8153
function chr(){for(const d of readdirSync('/opt/pw-browsers'))for(const c of [join('/opt/pw-browsers',d,'chrome-linux','chrome'),join('/opt/pw-browsers',d,'chrome-linux','headless_shell')])if(existsSync(c))return c}
const { chromium } = await import('playwright-core')
const s=spawn('python3',['-m','http.server',String(PORTA)],{cwd:KIT,stdio:'ignore'}); await new Promise(r=>setTimeout(r,700))
const b=await chromium.launch({executablePath:chr(),args:['--no-sandbox']})
execFileSync('python3',[join(ROOT,'tools','ssi_inline.py'),'/pages/posteit/scheda-concept-a01-elenco.shtml','__gate_tit.html'],{cwd:ROOT})
for (const w of [375,768,992,1200]) {
  const pg=await b.newPage({viewport:{width:w,height:900}})
  await pg.goto(`http://localhost:${PORTA}/__gate_tit.html`,{waitUntil:'networkidle'})
  const r=await pg.evaluate(()=>{
    const host=document.createElement('div'); host.id='banco'
    const casi=[['h1',''],['h2',''],['h3',''],['div','title-extralarge'],['div','title-large'],['div','title-medium'],['div','title-small'],['div','fs-large'],['div','fs-medium'],['div','fs-small']]
    for(const [tag,cls] of casi){const e=document.createElement(tag); if(cls)e.className=cls; e.textContent='Ag'; e.dataset.k=(tag+' .'+cls).trim(); host.appendChild(e)}
    document.body.appendChild(host)
    return Array.from(host.children).map(e=>{const s=getComputedStyle(e);return {k:e.dataset.k, fs:s.fontSize, lh:s.lineHeight, ls:s.letterSpacing, peso:s.fontWeight}})
  })
  console.log('\n== '+w+' =='); r.forEach(x=>console.log('  '+x.k.padEnd(22), x.fs+'/'+x.lh+'/'+x.ls, 'w='+x.peso))
  await pg.close()
}
await b.close(); s.kill()
