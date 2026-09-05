// I TEMPI DELLE BOLLE, DAL DOM — la cascata risolve i duplicati per me.
// ⚠ Non si usa `sonda_dom.mjs`: quella inietta `animation: none !important`
// per congelare la pagina, e spegne proprio la quantita' da misurare.
import { readFileSync, writeFileSync } from 'node:fs'
import { execFileSync, spawn } from 'node:child_process'
import { preparaPagina } from '/home/user/posteit-code-connect/tools/gate/eager.mjs'
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs'
const ROOT = '/home/user/posteit-code-connect/'
const pagine = readFileSync(ROOT + 'scratchpad/pagine.tsv', 'utf8').trim().split('\n').map(r => r.split('\t'))
const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', '8261'], { cwd: ROOT + 'kit_posteit_current', stdio: 'ignore' })
await new Promise(r => setTimeout(r, 900))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
const out = {}
for (const [nome, path] of pagine) {
  const slug = `__bol_${nome.replace(/[^a-z0-9]/gi, '_')}.html`
  execFileSync('python3', [ROOT + 'tools/ssi_inline.py', path, slug], { cwd: ROOT })
  const pg = await b.newPage({ viewport: { width: 1334, height: 1000 }, deviceScaleFactor: 1 })
  await preparaPagina(pg)
  await pg.goto(`http://127.0.0.1:8261/${slug}`, { waitUntil: 'networkidle', timeout: 45000 })
  const r = await pg.evaluate(() => {
    const res = []
    for (const g of document.querySelectorAll('.animation-objgroup')) {
      const cls = String(g.className)
      const span = [...g.querySelectorAll('span')].map((s, i) => {
        const c = getComputedStyle(s)
        return { i: i + 1, dur: c.animationDuration, del: c.animationDelay,
                 ease: c.animationTimingFunction, it: c.animationIterationCount,
                 nome: c.animationName, w: s.offsetWidth, h: s.offsetHeight }
      })
      res.push({ cls, span })
    }
    // e ogni altro elemento con un'animazione viva
    const altri = []
    for (const e of document.querySelectorAll('*')) {
      const c = getComputedStyle(e)
      if (c.animationName && c.animationName !== 'none' && c.animationDuration !== '0s')
        if (!e.closest('.animation-objgroup'))
          altri.push({ sel: e.tagName.toLowerCase() + '.' + String(e.className).slice(0, 40),
                       nome: c.animationName, dur: c.animationDuration, del: c.animationDelay,
                       ease: c.animationTimingFunction, it: c.animationIterationCount })
    }
    return { gruppi: res, altri }
  })
  if (r.gruppi.length || r.altri.length) out[nome] = r
  await pg.close()
}
await b.close(); srv.kill()
writeFileSync(ROOT + 'scratchpad/bolle-tempi-kit.json', JSON.stringify(out, null, 1))
for (const [p, r] of Object.entries(out)) {
  for (const g of r.gruppi)
    console.log(`${p}  ${g.cls}\n  ` + g.span.map(s => `#${s.i} ${s.dur}/${s.del}`).join('  '))
  const u = [...new Map(r.altri.map(a => [a.nome + a.dur + a.del + a.ease + a.it, a])).values()]
  u.forEach(a => console.log(`${p}  ALTRO ${a.nome} ${a.dur} delay=${a.del} ${a.ease} x${a.it}  ${a.sel}`))
}
