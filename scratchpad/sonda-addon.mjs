// L'addon di .input-group nel kit: login (password, icona occhio) e ui-elements-form
// (upload, icona cartella). Misura l'addon, l'icona dentro e il bordo inferiore.
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { rmSync, writeFileSync } from 'node:fs'
import { preparaPagina, attendiImmagini } from '../tools/gate/eager.mjs'
import { trovaChromium } from '../tools/gate/chromium.mjs'
const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8271
const PAGINE = { login: '/pages/posteit-area/login/login.shtml', uiform: '/pages/ui-elements-form.shtml' }
const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
const out = {}
const creati = []
try {
  for (const [nome, path] of Object.entries(PAGINE)) {
    const slug = `__addon_${nome}.html`
    execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), path, slug], { cwd: ROOT })
    creati.push(slug)
    out[nome] = {}
    for (const W of [414, 1334]) {
      const pg = await b.newPage({ viewport: { width: W, height: 1000 } })
      await preparaPagina(pg)
      await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 60000 })
      await attendiImmagini(pg)
      out[nome][W] = await pg.evaluate(() => {
        const n = x => Math.round(x * 10000) / 10000
        const bx = e => { const r = e.getBoundingClientRect(); return { x: n(r.x), y: n(r.y), w: n(r.width), h: n(r.height) } }
        const st = e => { const c = getComputedStyle(e); return {
          pad: [c.paddingTop, c.paddingRight, c.paddingBottom, c.paddingLeft].map(parseFloat),
          bb: c.borderBottomWidth + ' ' + c.borderBottomColor, bg: c.backgroundColor } }
        return [...document.querySelectorAll('.input-group')].map(ig => {
          const inp = ig.querySelector('.form-control')
          const ad = ig.querySelector('.input-group-addon')
          if (!ad) return null
          const ic = ad.querySelector('.icon')
          const svg = ad.querySelector('svg')
          const use = ad.querySelector('use')
          return { grp: bx(ig), inp: inp ? { ...bx(inp), ...st(inp) } : null,
            addon: { ...bx(ad), ...st(ad) },
            icon: ic ? { ...bx(ic), ...st(ic) } : null,
            svg: svg ? bx(svg) : null,
            href: use ? (use.getAttribute('xlink:href') || use.getAttribute('href')) : null }
        }).filter(Boolean)
      })
      await pg.close()
    }
  }
} finally { await b.close(); srv.kill(); for (const s of creati) { try { rmSync(join(KIT, s)) } catch {} } }
writeFileSync(join(ROOT, 'scratchpad', 'addon-kit.json'), JSON.stringify(out, null, 1))
for (const nome of Object.keys(out)) for (const W of Object.keys(out[nome])) {
  console.log('===', nome, W)
  out[nome][W].forEach((r, i) => console.log(' ', i, 'grp', r.grp.w, '| inp', r.inp.w, 'pad', JSON.stringify(r.inp.pad), r.inp.bb,
    '| addon', r.addon.w + 'x' + r.addon.h, 'pad', JSON.stringify(r.addon.pad), r.addon.bb, r.addon.bg,
    '| icon', r.icon ? r.icon.w + 'x' + r.icon.h + '@' + (r.icon.x - r.addon.x) : '-',
    '| svg', r.svg ? r.svg.w + 'x' + r.svg.h + '@' + (r.svg.x - r.addon.x) : '-', '|', r.href))
}
