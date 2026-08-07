// Il focus ring degli input: nel kit e' una decorazione ORTOGONALE agli stati
// (come sui bottoni) o e' lo stato :focus stesso? Serve un caso positivo di
// controllo: forzo il focus e verifico che qualcosa cambi davvero.
import { readdirSync, existsSync } from 'node:fs'; import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
const ROOT=new URL('..',import.meta.url).pathname, KIT=join(ROOT,'kit_posteit_current'), PORTA=8167
function chr(){for(const d of readdirSync('/opt/pw-browsers'))for(const c of [join('/opt/pw-browsers',d,'chrome-linux','chrome'),join('/opt/pw-browsers',d,'chrome-linux','headless_shell')])if(existsSync(c))return c}
const { chromium } = await import('playwright-core')
const s=spawn('python3',['-m','http.server',String(PORTA)],{cwd:KIT,stdio:'ignore'}); await new Promise(r=>setTimeout(r,700))
const b=await chromium.launch({executablePath:chr(),args:['--no-sandbox']})
execFileSync('python3',[join(ROOT,'tools','ssi_inline.py'),'/pages/ui-elements-form.shtml','__gate_fi.html'],{cwd:ROOT})
const pg=await b.newPage({viewport:{width:1200,height:900}})
await pg.goto(`http://localhost:${PORTA}/__gate_fi.html`,{waitUntil:'networkidle'})
const leggi = sel => pg.evaluate(s2=>{
  const e=document.querySelector(s2); if(!e) return null
  const c=getComputedStyle(e)
  return { bordo:c.borderColor+' '+c.borderWidth+' '+c.borderStyle, outline:c.outlineColor+' '+c.outlineWidth+' '+c.outlineStyle, offset:c.outlineOffset, ombra:c.boxShadow.slice(0,60), bg:c.backgroundColor }
}, sel)
for (const [et,sel] of [['input testo','.form-control:not(select)'],['select','select.form-control']]) {
  const riposo = await leggi(sel)
  await pg.focus(sel).catch(()=>{})
  await pg.waitForTimeout(600)
  const focus = await leggi(sel)
  // caso positivo di controllo: il focus si sta attivando?
  const attivo = await pg.evaluate(s2=>document.activeElement===document.querySelector(s2), sel)
  console.log('\n== '+et+' ==')
  console.log(' riposo', JSON.stringify(riposo))
  console.log(' focus ', JSON.stringify(focus))
  console.log(' cambia?', JSON.stringify(riposo)!==JSON.stringify(focus), '| activeElement corretto:', attivo)
  await pg.evaluate(()=>document.activeElement && document.activeElement.blur())
}
await b.close(); s.kill()
