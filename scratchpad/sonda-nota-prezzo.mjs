// Il colore della nota e del prezzo dentro .abstract-advantage, dal DOM.
import { readdirSync, existsSync } from 'node:fs'; import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
const ROOT = new URL('..', import.meta.url).pathname, KIT = join(ROOT, 'kit_posteit_current'), PORTA = 8143
function chr(){for(const d of readdirSync('/opt/pw-browsers'))for(const c of [join('/opt/pw-browsers',d,'chrome-linux','chrome'),join('/opt/pw-browsers',d,'chrome-linux','headless_shell')])if(existsSync(c))return c}
const { chromium } = await import('playwright-core')
const s = spawn('python3',['-m','http.server',String(PORTA)],{cwd:KIT,stdio:'ignore'}); await new Promise(r=>setTimeout(r,700))
const b = await chromium.launch({ executablePath: chr(), args:['--no-sandbox'] })
for (const [u,et] of [['/pages/posteit/scheda-concept-a05-boxed.shtml','a05-boxed'],['/pages/posteit/scheda-concept-b04-boxed.shtml','b04-boxed'],['/pages/posteit/scheda-concept-a01-elenco.shtml','a01-elenco'],['/pages/posteit/scheda-concept-b01-elenco.shtml','b01-dark']]) {
  const slug='__gate_np_'+et.replace(/[^a-z0-9]/gi,'_')+'.html'
  try{execFileSync('python3',[join(ROOT,'tools','ssi_inline.py'),u,slug],{cwd:ROOT})}catch(e){console.log(et,'KO');continue}
  const pg=await b.newPage({viewport:{width:1200,height:900}})
  await pg.goto(`http://localhost:${PORTA}/${slug}`,{waitUntil:'networkidle'})
  const r=await pg.evaluate(()=>{
    const ab=document.querySelector('#content-abstract .abstract-advantage')
    if(!ab) return {assente:true}
    const g=el=>{const s=getComputedStyle(el);return {classi:el.className,testo:el.textContent.trim().slice(0,26),colore:s.color,fs:s.fontSize+'/'+s.lineHeight}}
    const out={dark:!!document.querySelector('#content-abstract.mode-dark')}
    const nota=ab.querySelector('.note, .nota, small, .text-note, [class*=note]')
    out.nota = nota?g(nota):null
    const prezzi=Array.from(ab.querySelectorAll('[class*=price], [class*=prezzo], .h3, strong')).slice(0,4).map(g)
    out.prezzi=prezzi
    out.tuttiTesti=Array.from(ab.querySelectorAll('*')).filter(e=>e.children.length===0&&e.textContent.trim()).slice(0,12).map(g)
    return out
  })
  await pg.close(); console.log('\n== '+et+' =='); console.log(JSON.stringify(r,null,1).slice(0,1800))
}
await b.close(); s.kill()
