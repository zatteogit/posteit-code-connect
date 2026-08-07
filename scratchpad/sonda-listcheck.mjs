import { readdirSync, existsSync } from 'node:fs'; import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
const ROOT = new URL('..', import.meta.url).pathname, KIT = join(ROOT,'kit_posteit_current'), PORTA=8112
function chr(){for(const d of readdirSync('/opt/pw-browsers'))for(const c of [join('/opt/pw-browsers',d,'chrome-linux','chrome'),join('/opt/pw-browsers',d,'chrome-linux','headless_shell')])if(existsSync(c))return c}
const { chromium } = await import('playwright-core')
const s = spawn('python3',['-m','http.server',String(PORTA)],{cwd:KIT,stdio:'ignore'}); await new Promise(r=>setTimeout(r,700))
const b = await chromium.launch({ executablePath: chr(), args:['--no-sandbox'] })
for (const p of ['a01-elenco','b01-elenco','b02-elenco-np']) {
  const slug=`__gate_lc_${p.replace(/-/g,'_')}.html`
  execFileSync('python3',[join(ROOT,'tools','ssi_inline.py'),`/pages/posteit/scheda-concept-${p}.shtml`,slug],{cwd:ROOT})
  const pg=await b.newPage({viewport:{width:1200,height:900}})
  await pg.goto(`http://localhost:${PORTA}/${slug}`,{waitUntil:'networkidle'})
  const r=await pg.evaluate(()=>Array.from(document.querySelectorAll('#content-abstract .list-check li')).map(li=>{
    const s=getComputedStyle(li); const a=li.querySelector('a')
    return { testo: li.textContent.trim().slice(0,28), colore: s.color, fs: s.fontSize+'/'+s.lineHeight,
      link: a ? getComputedStyle(a).color + ' underline=' + getComputedStyle(a).textDecorationLine : null,
      sfondo: s.backgroundColor }}))
  await pg.close(); console.log('\n'+p); r.forEach(x=>console.log('  ',JSON.stringify(x)))
}
await b.close(); s.kill()
