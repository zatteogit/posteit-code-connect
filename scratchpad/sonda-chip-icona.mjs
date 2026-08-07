import { readdirSync, existsSync } from 'node:fs'; import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
const ROOT = new URL('..', import.meta.url).pathname, KIT = join(ROOT,'kit_posteit_current'), PORTA=8118
function chr(){for(const d of readdirSync('/opt/pw-browsers'))for(const c of [join('/opt/pw-browsers',d,'chrome-linux','chrome'),join('/opt/pw-browsers',d,'chrome-linux','headless_shell')])if(existsSync(c))return c}
const { chromium } = await import('playwright-core')
const s = spawn('python3',['-m','http.server',String(PORTA)],{cwd:KIT,stdio:'ignore'}); await new Promise(r=>setTimeout(r,700))
const b = await chromium.launch({ executablePath: chr(), args:['--no-sandbox'] })
execFileSync('python3',[join(ROOT,'tools','ssi_inline.py'),'/pages/posteit-area/private/myposte/bacheca.shtml','__gate_chip.html'],{cwd:ROOT})
const pg=await b.newPage({viewport:{width:1200,height:1000},deviceScaleFactor:4})
await pg.goto(`http://localhost:${PORTA}/__gate_chip.html`,{waitUntil:'networkidle'})
const r = await pg.evaluate(() => {
  const box = document.querySelector('.box-rack.bg-cyan')
  const a = box.querySelector('a'), li = a.closest('li')
  const s = getComputedStyle(a), sl = getComputedStyle(li)
  return { aBg: s.backgroundImage, aBgPos: s.backgroundPosition, aBgSize: s.backgroundSize, aBgRepeat: s.backgroundRepeat,
    liBg: sl.backgroundImage, liCls: li.className, aColore: s.color, aDecor: s.textDecorationLine,
    boxCls: box.className, testo: a.textContent.trim() }
})
console.log(JSON.stringify(r, null, 1))
const box = await pg.locator('.box-rack.bg-cyan').first()
await box.screenshot({ path: join(ROOT,'scratchpad','scatti-concept','chip-bacheca.png') })
await pg.close(); await b.close(); s.kill()
