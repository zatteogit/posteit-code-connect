// Isolare le due sagome: ::before da solo, ::after da solo, e la coppia. Poi
// campionare la riga di pixel dove il bianco incontra l'immagine, per avere la
// curva come numeri e non come impressione.
import { readdirSync, existsSync, mkdirSync } from 'node:fs'; import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
const ROOT = new URL('..', import.meta.url).pathname, KIT = join(ROOT,'kit_posteit_current'), PORTA=8108
const OUT = join(ROOT,'scratchpad','scatti-concept'); mkdirSync(OUT,{recursive:true})
function chr(){for(const d of readdirSync('/opt/pw-browsers'))for(const c of [join('/opt/pw-browsers',d,'chrome-linux','chrome'),join('/opt/pw-browsers',d,'chrome-linux','headless_shell')])if(existsSync(c))return c}
const { chromium } = await import('playwright-core')
const s = spawn('python3',['-m','http.server',String(PORTA)],{cwd:KIT,stdio:'ignore'}); await new Promise(r=>setTimeout(r,700))
const b = await chromium.launch({ executablePath: chr(), args:['--no-sandbox'] })
const slug='__gate_concept_b01_elenco.html'
execFileSync('python3',[join(ROOT,'tools','ssi_inline.py'),'/pages/posteit/scheda-concept-b01-elenco.shtml',slug],{cwd:ROOT})
const casi = {
  'coppia': '',
  'solo-before': '#content-abstract.concept-b .picture-wrap::after{display:none!important}',
  'solo-after':  '#content-abstract.concept-b .picture-wrap::before{display:none!important}',
  'nessuna':     '#content-abstract.concept-b .picture-wrap::before,#content-abstract.concept-b .picture-wrap::after{display:none!important}',
}
for (const [nome,css] of Object.entries(casi)) {
  const pg=await b.newPage({viewport:{width:375,height:1000},deviceScaleFactor:2})
  await pg.goto(`http://localhost:${PORTA}/${slug}`,{waitUntil:'networkidle'})
  if(css) await pg.addStyleTag({content:css})
  await pg.evaluate(()=>document.querySelectorAll('img').forEach(i=>i.loading='eager'))
  await pg.waitForTimeout(500)
  const box = await pg.locator('#content-abstract').boundingBox()
  await pg.screenshot({ path: join(OUT,`ellissi-${nome}.png`), clip:{x:0,y:box.y+box.height-130,width:375,height:130} })
  await pg.close()
}
await b.close(); s.kill(); console.log('ok')
