// Il titolo del carosello hero: e' un h2 con regole proprie. Misuro cosa rende davvero,
// perche' lo stile component/abstract/hero-heading serve LUI, non l'h1 dell'intro.
import { readdirSync, existsSync } from 'node:fs'; import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
const ROOT=new URL('..',import.meta.url).pathname, KIT=join(ROOT,'kit_posteit_current'), PORTA=8151
function chr(){for(const d of readdirSync('/opt/pw-browsers'))for(const c of [join('/opt/pw-browsers',d,'chrome-linux','chrome'),join('/opt/pw-browsers',d,'chrome-linux','headless_shell')])if(existsSync(c))return c}
const { chromium } = await import('playwright-core')
const s=spawn('python3',['-m','http.server',String(PORTA)],{cwd:KIT,stdio:'ignore'}); await new Promise(r=>setTimeout(r,700))
const b=await chromium.launch({executablePath:chr(),args:['--no-sandbox']})
execFileSync('python3',[join(ROOT,'tools','ssi_inline.py'),'/pages/posteit/home.shtml','__gate_hh.html'],{cwd:ROOT})
for (const w of [375,768,992,1200]) {
  const pg=await b.newPage({viewport:{width:w,height:900}})
  await pg.goto(`http://localhost:${PORTA}/__gate_hh.html`,{waitUntil:'networkidle'})
  const r=await pg.evaluate(()=>{
    const hero=document.querySelector('#content-abstract-hero')
    const tit=hero&&hero.querySelector('h1,h2,.h1,.h2')
    if(!tit) return null
    const s=getComputedStyle(tit)
    return { tag:tit.tagName, classi:tit.className, peso:s.fontWeight, fs:s.fontSize, lh:s.lineHeight, ls:s.letterSpacing, colore:s.color }
  })
  await pg.close(); console.log(w, JSON.stringify(r))
}
await b.close(); s.kill()
