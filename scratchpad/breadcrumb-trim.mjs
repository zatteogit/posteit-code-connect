// Misura precisa del trim-b: quanto scende la riga di un <li> con span troncato.
import { readdirSync, existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { INIT_EAGER, attendiImmagini } from '../tools/gate/eager.mjs'
const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const chrome = () => { for (const d of readdirSync('/opt/pw-browsers')) for (const c of [join('/opt/pw-browsers',d,'chrome-linux','chrome'), join('/opt/pw-browsers',d,'chrome-linux','headless_shell')]) if (existsSync(c)) return c; throw new Error('no chromium') }
const pagine = readFileSync(join(ROOT,'scratchpad','pagine.tsv'),'utf8').trim().split('\n').map(r=>r.split('\t'))
const bersagli = process.argv.slice(2)
const { chromium } = await import('playwright-core')
const srv = spawn('python3',['-m','http.server','8231'],{cwd:KIT,stdio:'ignore'})
await new Promise(r=>setTimeout(r,800))
const b = await chromium.launch({ executablePath: chrome(), args:['--no-sandbox'] })
for (const nome of bersagli) {
  const riga = pagine.find(([n])=>n===nome); if (!riga) { console.log(nome,'ASSENTE'); continue }
  const slug = `__bc_${nome.replace(/[^a-z0-9]/gi,'_')}.html`
  execFileSync('python3',[join(ROOT,'tools','ssi_inline.py'),riga[1],slug],{cwd:ROOT})
  for (const L of [414,768,1024,1334]) {
    const pg = await b.newPage({ viewport:{width:L,height:1000}, deviceScaleFactor:1 })
    await pg.addInitScript(INIT_EAGER)
    await pg.goto(`http://localhost:8231/${slug}`,{waitUntil:'networkidle',timeout:45000})
    await attendiImmagini(pg)
    const r = await pg.evaluate(() => {
      const o = document.querySelector('ol.breadcrumb'); if (!o) return null
      const ob = o.getBoundingClientRect()
      const li = [...o.children].map(l => {
        const lb = l.getBoundingClientRect()
        const s = l.querySelector('span')
        const sb = s && s.getBoundingClientRect()
        const cs = s && getComputedStyle(s)
        return { h: lb.height, dy: lb.y - ob.y,
                 span: sb ? { h: sb.height, dy: sb.y - lb.y, w: sb.width, disp: cs.display, va: cs.verticalAlign, maxw: cs.maxWidth, txt: s.textContent.trim() } : null }
      })
      return { h: ob.height, li }
    })
    if (!r) { console.log(`${nome} @${L}  nessun .breadcrumb`); await pg.close(); continue }
    console.log(`${nome} @${L}  ol h=${r.h}`)
    for (const l of r.li) console.log(`    li h=${l.h} dy=${l.dy}` + (l.span?`  span h=${l.span.h} dy=${l.span.dy} w=${l.span.w} ${l.span.disp}/${l.span.va} max=${l.span.maxw} «${l.span.txt}»`:''))
    await pg.close()
  }
}
await b.close(); srv.kill()
