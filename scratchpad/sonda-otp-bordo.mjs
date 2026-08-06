// La casella OTP ha un bordo o no? La sonda generica dice «bordo null» a tutte e
// quattro le larghezze, e in Figma l'atomo porta una sottolineatura: uno dei due
// e' sbagliato, e il campo aggregato non basta a dirlo. Qui si leggono i quattro
// lati per nome, il loro colore, e i pseudo-elementi — perche' una riga sotto un
// input puo' essere un border, un box-shadow o un ::after, e sono tre modelli
// Figma diversi.
import { readdirSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'

const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8101
const PAGINA = '/pages/ui-elements-form.shtml'

function trovaChromium() {
  for (const d of readdirSync('/opt/pw-browsers')) {
    for (const c of [join('/opt/pw-browsers', d, 'chrome-linux', 'chrome'), join('/opt/pw-browsers', d, 'chrome-linux', 'headless_shell')]) {
      if (existsSync(c)) return c
    }
  }
  throw new Error('Chromium non trovato')
}

const SONDA = () => {
  const out = []
  const guarda = (el, etichetta) => {
    const s = getComputedStyle(el)
    const r = el.getBoundingClientRect()
    const b = ['Top', 'Right', 'Bottom', 'Left'].map(l => `${s['border' + l + 'Width']} ${s['border' + l + 'Style']} ${s['border' + l + 'Color']}`)
    const ps = ['::before', '::after'].map(p => {
      const c = getComputedStyle(el, p)
      return c.content === 'none' ? null : `${p} content=${c.content} h=${c.height} bg=${c.backgroundColor} bb=${c.borderBottomWidth} ${c.borderBottomColor}`
    }).filter(Boolean)
    out.push({
      etichetta, cls: el.className, box: [Math.round(r.width * 100) / 100, Math.round(r.height * 100) / 100],
      bordi: b, ombra: s.boxShadow, sfondo: s.backgroundColor, outline: s.outlineWidth + ' ' + s.outlineColor,
      pseudo: ps
    })
  }
  const g = document.querySelector('.input-group-otp')
  if (g) {
    guarda(g, 'gruppo')
    const inp = g.querySelectorAll('input.form-control')
    guarda(inp[0], 'casella[0]')
    if (inp[1]) guarda(inp[1], 'casella[1]')
  }
  // e uno stato di errore, se in pagina c'e'
  const err = document.querySelector('.has-error .input-group-otp input.form-control, .form-otp .has-error input')
  if (err) guarda(err, 'casella in errore')
  return out
}

const slugFile = '__gate_otpbordo.html'
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), PAGINA, slugFile], { cwd: ROOT })
const { chromium } = await import('playwright-core')
const server = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 700))
const browser = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
try {
  for (const L of [375, 1200]) {
    const page = await browser.newPage({ viewport: { width: L, height: 900 } })
    await page.goto(`http://localhost:${PORTA}/${slugFile}`, { waitUntil: 'networkidle' })
    const r = await page.evaluate(SONDA)
    await page.close()
    console.log(`\n═══ ${L}px`)
    for (const x of r) {
      console.log(`  ${x.etichetta}  ${x.box.join('x')}  cls="${x.cls}"`)
      console.log(`      T ${x.bordi[0]}\n      R ${x.bordi[1]}\n      B ${x.bordi[2]}\n      L ${x.bordi[3]}`)
      console.log(`      sfondo ${x.sfondo}  ombra ${x.ombra}  outline ${x.outline}`)
      x.pseudo.forEach(p => console.log('      ' + p))
    }
  }
} finally { await browser.close(); server.kill() }
