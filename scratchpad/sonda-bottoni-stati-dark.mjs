// Gli stati del bottone su fondo scuro contro fondo chiaro: enabled, hover, active, disabled.
// Misurati dal DOM con hover/active VERI e un caso positivo di controllo, non dedotti dalla cascata.
import { readdirSync, existsSync } from 'node:fs'; import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
const ROOT = new URL('..', import.meta.url).pathname, KIT = join(ROOT, 'kit_posteit_current'), PORTA = 8141
function chr() { for (const d of readdirSync('/opt/pw-browsers')) for (const c of [join('/opt/pw-browsers', d, 'chrome-linux', 'chrome'), join('/opt/pw-browsers', d, 'chrome-linux', 'headless_shell')]) if (existsSync(c)) return c }
const { chromium } = await import('playwright-core')
const s = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' }); await new Promise(r => setTimeout(r, 700))
const b = await chromium.launch({ executablePath: chr(), args: ['--no-sandbox'] })

// Costruisco i casi DA FUORI: prendo una pagina con .mode-dark e ci inietto una batteria di
// bottoni dentro e fuori dal contenitore scuro. Cosi' ogni combinazione esiste davvero.
const slug = '__gate_btn_stati.html'
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), '/pages/posteit/scheda-concept-b01-elenco.shtml', slug], { cwd: ROOT })
const pg = await b.newPage({ viewport: { width: 1200, height: 900 } })
await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle' })
await pg.evaluate(() => {
  const tipi = ['btn-primary', 'btn-secondary', 'btn-default']
  const mk = (modo) => {
    const box = document.createElement('div')
    box.className = 'banco ' + modo
    box.style.cssText = 'padding:24px;background:' + (modo === 'mode-dark' ? '#123' : '#fff')
    for (const t of tipi) for (const dis of [false, true]) {
      const a = document.createElement('button')
      a.type = 'button'
      a.className = 'btn ' + t + (dis ? ' disabled' : '')
      if (dis) a.disabled = true
      a.id = 'prova-' + modo + '-' + t + (dis ? '-dis' : '')
      a.textContent = 'Etichetta'
      box.appendChild(a)
    }
    return box
  }
  const host = document.createElement('div')
  host.id = 'banco-prova'
  host.appendChild(mk('mode-light'))
  host.appendChild(mk('mode-dark'))
  document.body.insertBefore(host, document.body.firstChild)
})
const leggi = id => pg.evaluate(i => {
  const el = document.getElementById(i); if (!el) return null
  const c = getComputedStyle(el)
  return { bg: c.backgroundColor, bordo: c.borderColor, testo: c.color, opacity: c.opacity }
}, id)
const righe = []
for (const modo of ['mode-light', 'mode-dark']) {
  for (const t of ['btn-primary', 'btn-secondary', 'btn-default']) {
    const id = 'prova-' + modo + '-' + t
    const riposo = await leggi(id)
    await pg.hover('#' + id).catch(() => {}); await pg.waitForTimeout(600)
    const hover = await leggi(id)
    await pg.mouse.down(); await pg.waitForTimeout(400)
    const attivo = await leggi(id)
    await pg.mouse.up()
    await pg.mouse.move(5, 5); await pg.waitForTimeout(500)
    const disab = await leggi(id + '-dis')
    righe.push({ modo, tipo: t, riposo, hover, attivo, disab })
  }
}
await pg.close(); await b.close(); s.kill()
for (const r of righe) {
  console.log('\n' + r.modo + ' · ' + r.tipo)
  console.log('  riposo  ', JSON.stringify(r.riposo))
  console.log('  hover   ', JSON.stringify(r.hover), r.hover && JSON.stringify(r.hover) !== JSON.stringify(r.riposo) ? '(cambia)' : '(NON cambia)')
  console.log('  active  ', JSON.stringify(r.attivo), r.attivo && JSON.stringify(r.attivo) !== JSON.stringify(r.hover) ? '(cambia da hover)' : '(uguale a hover)')
  console.log('  disabled', JSON.stringify(r.disab))
}
