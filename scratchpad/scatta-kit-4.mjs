// Il kit reso alle quattro larghezze, elemento #content-abstract, per il
// confronto visivo con le anteprime della board. a01 (elenco, concept A),
// a06 (promo) e b01 (concept B) — i tre concept.
import { readdirSync, existsSync, mkdirSync } from 'node:fs'; import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
const ROOT = new URL('..', import.meta.url).pathname, KIT = join(ROOT,'kit_posteit_current'), PORTA=8124
const OUT = join(ROOT,'scratchpad','kit4'); mkdirSync(OUT,{recursive:true})
function chr(){for(const d of readdirSync('/opt/pw-browsers'))for(const c of [join('/opt/pw-browsers',d,'chrome-linux','chrome'),join('/opt/pw-browsers',d,'chrome-linux','headless_shell')])if(existsSync(c))return c}
const { chromium } = await import('playwright-core')
const s = spawn('python3',['-m','http.server',String(PORTA)],{cwd:KIT,stdio:'ignore'}); await new Promise(r=>setTimeout(r,700))
const b = await chromium.launch({ executablePath: chr(), args:['--no-sandbox'] })
for (const p of ['a01-elenco','a06-promo','b01-elenco']) {
  const slug=`__gate_k4_${p.replace(/-/g,'_')}.html`
  execFileSync('python3',[join(ROOT,'tools','ssi_inline.py'),`/pages/posteit/scheda-concept-${p}.shtml`,slug],{cwd:ROOT})
  for (const L of [375,768,992,1200]) {
    const pg=await b.newPage({viewport:{width:L,height:1200}})
    await pg.goto(`http://localhost:${PORTA}/${slug}`,{waitUntil:'networkidle'})
    await pg.evaluate(()=>document.querySelectorAll('img').forEach(i=>i.loading='eager'))
    await pg.waitForTimeout(500)
    // scatto l'AREA della sezione più 120px sopra, perché in Concept A l'immagine sborda
    const box = await pg.locator('#content-abstract').boundingBox()
    const y0 = Math.max(0, box.y-120)
    await pg.screenshot({ path: join(OUT,`${p}-${L}.png`), clip:{x:0,y:y0,width:L,height:box.height+(box.y-y0)+20} })
    await pg.close()
  }
  console.error('fatto', p)
}
await b.close(); s.kill()
