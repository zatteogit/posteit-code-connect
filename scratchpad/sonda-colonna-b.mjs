// La colonna che ospita le bolle: catena di antenati e scatola, kit-side.
import { readdirSync, existsSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { INIT_EAGER, attendiImmagini } from '../tools/gate/eager.mjs'
const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const arg = (k, d) => (process.argv.find(a => a.startsWith(`--${k}=`)) || `=${d}`).split('=').slice(1).join('=')
const PORTA = Number(arg('porta', 8288))
const LARG = arg('larghezze', '414,768,1024,1334').split(',').map(Number)
const PAGINE = arg('pagine', 'b01,b02,b03,b04,menu').split(',')
const chrome = () => { for (const d of readdirSync('/opt/pw-browsers'))
  for (const c of [join('/opt/pw-browsers', d, 'chrome-linux', 'chrome'), join('/opt/pw-browsers', d, 'chrome-linux', 'headless_shell')])
    if (existsSync(c)) return c; throw new Error('Chromium non trovato') }
const righe = readFileSync(join(ROOT, 'scratchpad', 'pagine.tsv'), 'utf8').trim().split('\n').map(r => r.split('\t'))
const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: chrome(), args: ['--no-sandbox'] })
const esito = {}
for (const nome of PAGINE) {
  const riga = righe.find(([n]) => n === nome); if (!riga) continue
  const slug = `__colb_${nome.replace(/[^a-z0-9]/gi, '_')}.html`
  execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), riga[1], slug], { cwd: ROOT })
  esito[nome] = {}
  for (const L of LARG) {
    const pg = await b.newPage({ viewport: { width: L, height: 1000 }, deviceScaleFactor: 1 })
    await pg.addInitScript(INIT_EAGER)
    await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 45000 })
    await attendiImmagini(pg)
    await pg.addStyleTag({ content: '*,*::before,*::after{animation:none!important;transition:none!important}' })
    await pg.waitForTimeout(200)
    esito[nome][L] = await pg.evaluate(() => {
      const r2 = n => Math.round(n * 100) / 100
      const cls = e => String(e.className || '').trim()
      const g = document.querySelector('.animation-objgroup')
      if (!g) return { nessunGruppo: true }
      const catena = []; let p = g.parentElement
      for (let i = 0; i < 6 && p; i++) {
        const bb = p.getBoundingClientRect(), cs = getComputedStyle(p)
        catena.push({ tag: p.tagName.toLowerCase(), cls: cls(p).slice(0, 60),
          w: r2(bb.width), h: r2(bb.height), x: r2(bb.x), y: r2(bb.y + scrollY),
          pos: cs.position, minH: cs.minHeight, overflow: cs.overflow })
        p = p.parentElement
      }
      const bg = g.getBoundingClientRect()
      const foto = document.querySelector('#content-abstract-hero picture img') || document.querySelector('.picture-wrap img')
      const bf = foto ? foto.getBoundingClientRect() : null
      return { gruppo: { w: r2(bg.width), h: r2(bg.height), x: r2(bg.x), y: r2(bg.y + scrollY) },
        foto: bf ? { w: r2(bf.width), h: r2(bf.height), x: r2(bf.x), y: r2(bf.y + scrollY) } : null, catena }
    })
    await pg.close()
  }
}
await b.close(); srv.kill()
writeFileSync(join(ROOT, 'scratchpad', 'colonna-b-kit.json'), JSON.stringify(esito, null, 1))
console.log('ok')
