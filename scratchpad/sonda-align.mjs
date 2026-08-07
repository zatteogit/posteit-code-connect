import { readdirSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current'), PORTA = 8106
function chr(){for(const d of readdirSync('/opt/pw-browsers')){for(const c of [join('/opt/pw-browsers',d,'chrome-linux','chrome'),join('/opt/pw-browsers',d,'chrome-linux','headless_shell')]) if(existsSync(c)) return c}}
const { chromium } = await import('playwright-core')
const s = spawn('python3',['-m','http.server',String(PORTA)],{cwd:KIT,stdio:'ignore'}); await new Promise(r=>setTimeout(r,700))
const b = await chromium.launch({ executablePath: chr(), args:['--no-sandbox'] })
for (const p of ['a04-base','a06-promo','b01-elenco','b05-base']) {
  const slug = `__gate_concept_${p.replace(/-/g,'_')}.html`
  execFileSync('python3',[join(ROOT,'tools','ssi_inline.py'),`/pages/posteit/scheda-concept-${p}.shtml`,slug],{cwd:ROOT})
  const out=[]
  for (const L of [375,768,992,1200]) {
    const pg = await b.newPage({ viewport:{width:L,height:900} })
    await pg.goto(`http://localhost:${PORTA}/${slug}`,{waitUntil:'networkidle'})
    out.push(await pg.evaluate(() => {
      const g = (sel) => { const e = document.querySelector('#content-abstract ' + sel); if(!e) return '-'; const s=getComputedStyle(e); return s.textAlign+' '+s.color+' fs'+s.fontSize+'/'+s.lineHeight }
      return { h1: g('h1'), sub: g('.abstract-subtitle'), btn: g('.btn-container'), head: g('.abstract-heading') }
    }))
    await pg.close()
  }
  console.log('\n'+p); [375,768,992,1200].forEach((L,i)=>console.log('  '+L, JSON.stringify(out[i])))
}
await b.close(); s.kill()
