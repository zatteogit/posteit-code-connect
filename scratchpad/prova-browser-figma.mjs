// Il token e' un PAT: vale per api.figma.com, non per una sessione del web app.
// Verifica invece di supporre: si apre l'editor del file e si guarda dove finisce.
import { readdirSync, existsSync } from 'node:fs'
import { join } from 'node:path'
function trovaChromium() {
  for (const d of readdirSync('/opt/pw-browsers')) for (const c of [join('/opt/pw-browsers', d, 'chrome-linux', 'chrome'), join('/opt/pw-browsers', d, 'chrome-linux', 'headless_shell')]) if (existsSync(c)) return c
  throw new Error('Chromium non trovato')
}
const { chromium } = await import('playwright-core')
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox', '--ignore-certificate-errors', '--disable-quic', '--disable-features=UseChromiumHTTP3'], proxy: { server: process.env.HTTPS_PROXY } })
const p = await b.newPage({ viewport: { width: 1400, height: 900 } })
try {
  const r = await p.goto('https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/', { waitUntil: 'domcontentloaded', timeout: 45000 })
  await p.waitForTimeout(4000)
  console.log('status', r && r.status())
  console.log('url finale:', p.url())
  console.log('titolo:', await p.title())
  const testo = (await p.evaluate(() => document.body.innerText || '')).replace(/\s+/g, ' ').slice(0, 400)
  console.log('testo:', testo)
  await p.screenshot({ path: 'scratchpad/figma-browser.png' })
} catch (e) { console.log('errore:', String(e.message).slice(0, 300)) }
finally { await b.close() }
