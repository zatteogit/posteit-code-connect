// Che cosa cambia, nel kit, fra concept-b chiaro e concept-b mode-dark, dentro .abstract-advantage.
// Misura dal DOM renderizzato (non dal CSS): bottone, voci di lista, spunta, h1, sottotitolo.
import { readdirSync, existsSync } from 'node:fs'; import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
const ROOT = new URL('..', import.meta.url).pathname, KIT = join(ROOT, 'kit_posteit_current'), PORTA = 8123
function chr() { for (const d of readdirSync('/opt/pw-browsers')) for (const c of [join('/opt/pw-browsers', d, 'chrome-linux', 'chrome'), join('/opt/pw-browsers', d, 'chrome-linux', 'headless_shell')]) if (existsSync(c)) return c }
const { chromium } = await import('playwright-core')
const s = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' }); await new Promise(r => setTimeout(r, 700))
const b = await chromium.launch({ executablePath: chr(), args: ['--no-sandbox'] })
// b01/b02 sono mode-dark; b04/b05 sono concept-b chiari; a01 e' il controllo concept-a.
for (const p of ['a01-elenco', 'b01-elenco', 'b04-boxed', 'b05-base']) {
  const slug = `__gate_dk_${p.replace(/-/g, '_')}.html`
  execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), `/pages/posteit/scheda-concept-${p}.shtml`, slug], { cwd: ROOT })
  const pg = await b.newPage({ viewport: { width: 1200, height: 900 } })
  await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle' })
  const r = await pg.evaluate(() => {
    const g = (el, ...props) => { if (!el) return null; const s = getComputedStyle(el); const o = {}; for (const k of props) o[k] = s[k]; return o }
    const abs = document.querySelector('#content-abstract')
    const btn = document.querySelector('#content-abstract .btn-container .btn') || document.querySelector('#content-abstract .btn')
    const li = document.querySelector('#content-abstract .list-check li')
    const spunta = li ? getComputedStyle(li, '::before') : null
    return {
      classi: abs ? abs.className : null,
      contenitore: g(abs, 'color', 'backgroundColor'),
      h1: g(document.querySelector('#content-abstract h1'), 'color', 'fontSize', 'lineHeight', 'fontWeight'),
      sottotitolo: g(document.querySelector('#content-abstract .abstract-subtitle'), 'color', 'fontSize', 'lineHeight'),
      bottone: btn ? { classi: btn.className, ...g(btn, 'color', 'backgroundColor', 'borderColor', 'borderWidth', 'height') } : null,
      voce: g(li, 'color', 'fontSize', 'lineHeight'),
      spunta: spunta ? { backgroundImage: (spunta.backgroundImage || '').slice(0, 110), color: spunta.color, w: spunta.width, h: spunta.height } : null
    }
  })
  await pg.close(); console.log('\n' + p); console.log(JSON.stringify(r, null, 1))
}
await b.close(); s.kill()
