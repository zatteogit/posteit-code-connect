// Il fondo di Concept B nel kit, a 768: la striscia dell'onda (::after, 29px)
// sopra il gradiente. Serve per confrontarla con quella di Figma invece di
// giudicarla a occhio.
import { readdirSync, existsSync, mkdirSync } from 'node:fs'; import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
const ROOT = new URL('..', import.meta.url).pathname, KIT = join(ROOT,'kit_posteit_current'), PORTA=8122
const OUT = join(ROOT,'scratchpad','scatti-concept'); mkdirSync(OUT,{recursive:true})
function chr(){for(const d of readdirSync('/opt/pw-browsers'))for(const c of [join('/opt/pw-browsers',d,'chrome-linux','chrome'),join('/opt/pw-browsers',d,'chrome-linux','headless_shell')])if(existsSync(c))return c}
const { chromium } = await import('playwright-core')
const s = spawn('python3',['-m','http.server',String(PORTA)],{cwd:KIT,stdio:'ignore'}); await new Promise(r=>setTimeout(r,700))
const b = await chromium.launch({ executablePath: chr(), args:['--no-sandbox'] })
execFileSync('python3',[join(ROOT,'tools','ssi_inline.py'),'/pages/posteit/scheda-concept-b05-base.shtml','__gate_onda.html'],{cwd:ROOT})
const pg=await b.newPage({viewport:{width:768,height:1000},deviceScaleFactor:1})
await pg.goto(`http://localhost:${PORTA}/__gate_onda.html`,{waitUntil:'networkidle'})
await pg.evaluate(()=>document.querySelectorAll('img').forEach(i=>i.loading='eager'))
await pg.waitForTimeout(500)
const box = await pg.locator('#content-abstract').boundingBox()
console.log('sezione', JSON.stringify(box))
await pg.screenshot({ path: join(OUT,'kit-onda-768.png'), clip:{x:0,y:box.y+box.height-45,width:768,height:45} })
await pg.close(); await b.close(); s.kill(); console.log('ok')
