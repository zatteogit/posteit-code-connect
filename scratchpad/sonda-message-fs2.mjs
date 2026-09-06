// I QUATTRO `.box-messages-medium` del secondo fieldset della pillola Message.
// Perche': quel fieldset e' l'unico figlio che diverge da Figma, e diverge a DUE
// bande su quattro (sm +48, lg +44) restando esatto a xs e md. Un difetto che
// salta due bande ha una soglia dentro, e la soglia si vede nei figli.
import { readFileSync, writeFileSync, rmSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { preparaPagina, attendiImmagini } from '../tools/gate/eager.mjs'
import { trovaChromium } from '../tools/gate/chromium.mjs'
const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8232, LARG = [414, 768, 1024, 1334]
const RACCOGLI = () => {
  const r2 = n => Math.round(n * 100) / 100
  const h2 = [...document.querySelectorAll('.main-pills-wrap > .row h2.area-heading')]
    .find(h => h.textContent.trim() === 'GenericForm - Message')
  const wrap = h2.closest('.main-pills-wrap')
  const fs = wrap.children[2]
  const walk = (n, d) => ({
    cls: (n.tagName.toLowerCase() + '.' + String(n.className || '')).slice(0, 46),
    h: r2(n.getBoundingClientRect().height), w: r2(n.getBoundingClientRect().width),
    mb: r2(parseFloat(getComputedStyle(n).marginBottom)),
    f: d < 3 ? [...n.children].map(c => walk(c, d + 1)) : undefined
  })
  return walk(fs, 0)
}
const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
const slug = '__msgfs2_uiform.html'
const out = {}
try {
  execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), '/pages/ui-elements-form.shtml', slug], { cwd: ROOT })
  for (const L of LARG) {
    const pg = await b.newPage({ viewport: { width: L, height: 1000 }, deviceScaleFactor: 1 })
    await preparaPagina(pg)
    await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 60000 })
    await attendiImmagini(pg)
    out[L] = await pg.evaluate(RACCOGLI)
    await pg.close()
  }
} finally { await b.close(); srv.kill(); try { rmSync(join(KIT, slug)) } catch {} }
const st = (n, ind) => { console.log(' '.repeat(ind) + `${n.cls}  ${n.w}x${n.h}` + (n.mb ? ` mb=${n.mb}` : ''))
  for (const c of (n.f || [])) st(c, ind + 2) }
for (const L of LARG) { console.log(`\n=== ${L}px`); st(out[L], 0) }
writeFileSync(join(ROOT, 'scratchpad', 'message-fs2-kit.json'), JSON.stringify(out, null, 1))
