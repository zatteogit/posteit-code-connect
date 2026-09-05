// I BLOCCHI `main > .content` di una pagina: altezza e margine, per la scomposizione.
// USO  node scratchpad/sonda-blocchi-main.mjs --pagine=home,brand
import { readFileSync, writeFileSync } from 'node:fs'
import { execFileSync, spawn } from 'node:child_process'
import { preparaPagina, attendiImmagini } from '/home/user/posteit-code-connect/tools/gate/eager.mjs'
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs'
const ROOT = '/home/user/posteit-code-connect/'
const arg = (k, d) => (process.argv.find(a => a.startsWith(`--${k}=`)) || `=${d}`).split('=').slice(1).join('=')
const LARG = arg('larghezze', '414,768,1024,1334').split(',').map(Number)
const SOLO = arg('pagine', 'home,brand').split(',')
const pagine = readFileSync(ROOT + 'scratchpad/pagine.tsv', 'utf8').trim().split('\n')
  .map(r => r.split('\t')).filter(([n]) => SOLO.includes(n))
const RACCOGLI = () => {
  const r2 = n => Math.round(n * 100) / 100
  const out = []
  const main = document.querySelector('main')
  const doc = { h: r2(document.body.getBoundingClientRect().height) }
  for (const b of main.children) {
    const r = b.getBoundingClientRect(); const s = getComputedStyle(b)
    out.push({ cls: String(b.className||'').trim().slice(0,56), y: r2(r.y), h: r2(r.height),
      mar: [s.marginTop, s.marginRight, s.marginBottom, s.marginLeft].map(v=>r2(parseFloat(v))),
      pad: [s.paddingTop, s.paddingRight, s.paddingBottom, s.paddingLeft].map(v=>r2(parseFloat(v))) })
  }
  return { main: { y: r2(main.getBoundingClientRect().y), h: r2(main.getBoundingClientRect().height) }, doc, blocchi: out }
}
const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', '8257'], { cwd: ROOT + 'kit_posteit_current', stdio: 'ignore' })
await new Promise(r => setTimeout(r, 900))
const br = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
const out = {}
for (const [nome, path] of pagine) {
  const slug = `__blm_${nome.replace(/[^a-z0-9]/gi,'_')}.html`
  execFileSync('python3', [ROOT + 'tools/ssi_inline.py', path, slug], { cwd: ROOT })
  for (const L of LARG) {
    const pg = await br.newPage({ viewport: { width: L, height: 1000 }, deviceScaleFactor: 1 })
    await preparaPagina(pg)
    await pg.goto(`http://127.0.0.1:8257/${slug}`, { waitUntil: 'networkidle', timeout: 45000 })
    await attendiImmagini(pg); await pg.waitForTimeout(200)
    ;(out[nome] = out[nome] || {})[L] = await pg.evaluate(RACCOGLI)
    await pg.close()
  }
}
await br.close(); srv.kill()
writeFileSync(ROOT + 'scratchpad/blocchi-main-kit.json', JSON.stringify(out, null, 1))
for (const [p, per] of Object.entries(out)) for (const [L, v] of Object.entries(per)) {
  console.log(`\n=== ${p} @${L}  main h=${v.main.h}  doc=${v.doc.h}`)
  v.blocchi.forEach((b,i)=>console.log(`  ${String(i).padStart(2)} ${b.cls.slice(0,50).padEnd(52)} h=${String(b.h).padStart(9)} mar=${b.mar.join('/')}`))
}
