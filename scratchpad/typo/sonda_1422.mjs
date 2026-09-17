// Da dove viene il 14/22: l'ancora della firma piu' popolosa senza stile.
import { readFileSync, unlinkSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { preparaPagina } from '../../tools/gate/eager.mjs'
import { trovaChromium } from '../../tools/gate/chromium.mjs'
const ROOT = new URL('../..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8291
const pagine = readFileSync(join(ROOT, 'scratchpad', 'pagine.tsv'), 'utf8').trim().split('\n').map(r => r.split('\t')).slice(0, 6)
const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 700))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
const art = []
const firme = {}
try {
  for (const [nome, path] of pagine) {
    const slug = `__t1422_${nome.replace(/[^a-z0-9]/gi, '_')}.html`
    try { execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), path, slug], { cwd: ROOT }) } catch (e) { continue }
    art.push(join(KIT, slug))
    const pg = await b.newPage({ viewport: { width: 1334, height: 1000 } })
    await preparaPagina(pg)
    await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 45000 })
    const r = await pg.evaluate(() => {
      const cls = e => String(e.className || '').trim()
      const out = []
      for (const e of document.querySelectorAll('*')) {
        let scrive = false
        for (const n of e.childNodes) if (n.nodeType === 3 && n.nodeValue && n.nodeValue.trim()) { scrive = true; break }
        if (!scrive) continue
        const s = getComputedStyle(e)
        if (Math.abs(parseFloat(s.fontSize) - 14) > 0.1 || Math.abs(parseFloat(s.lineHeight) - 22) > 0.1) continue
        // la catena: chi dichiara il 22?
        const catena = []
        let x = e
        for (let i = 0; i < 5 && x; i++, x = x.parentElement) {
          const cs = getComputedStyle(x)
          catena.push(x.tagName.toLowerCase() + (cls(x) ? '.' + cls(x).split(/\s+/).slice(0, 2).join('.') : '') + ' ' + parseFloat(cs.fontSize) + '/' + cs.lineHeight)
        }
        out.push({ testo: (e.textContent || '').trim().slice(0, 28), catena: catena.join('  <  ') })
      }
      return out
    })
    for (const x of r) { const k = x.catena; (firme[k] = firme[k] || { n: 0, testi: [] }); firme[k].n++; if (firme[k].testi.length < 2) firme[k].testi.push(x.testo) }
    await pg.close()
    process.stderr.write(`· ${nome}\n`)
  }
} finally { await b.close(); srv.kill(); for (const f of art) { try { unlinkSync(f) } catch (e) {} } }
const ord = Object.entries(firme).sort((a, c) => c[1].n - a[1].n).slice(0, 8)
console.log(ord.map(([k, v]) => `n=${v.n}  «${v.testi[0]}»\n    ${k}`).join('\n'))
