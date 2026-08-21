import { trovaChromium } from '../tools/gate/chromium.mjs'
import { spawn } from 'node:child_process'
const { chromium } = await import('playwright-core')
const porta = 8197
const srv = spawn('python3', ['-m','http.server', String(porta)], { cwd: process.cwd()+'/kit_posteit_current', stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: trovaChromium() })
const p = await (await b.newContext({ viewport: { width: 768, height: 900 } })).newPage()
await p.goto(`http://localhost:${porta}/__sonda_home.html`, { waitUntil: 'load' })
console.log(JSON.stringify(await p.evaluate(async () => {
  await document.fonts.ready
  const meas = (t, f) => { const s = document.createElement('span'); s.style.cssText = `position:absolute;white-space:nowrap;font:400 16px ${f}`; s.textContent = t; document.body.appendChild(s); const w = s.getBoundingClientRect().width; s.remove(); return Math.round(w*100)/100 }
  const el = document.querySelector('.mosaic-content .panel-cards-picture .line-clamp')
  return {
    interLoaded: document.fonts.check('16px Inter'),
    families: [...document.fonts].map(f => f.family + ' ' + f.weight + ' ' + f.status).slice(0, 12),
    l1: meas('Hai bisogno di un conto semplice e', 'Inter, sans-serif'),
    l2: meas('affidabile per gestire le tue esigenze?', 'Inter, sans-serif'),
    l2b: meas('affidabile per gestire le tue esigenze?', 'sans-serif'),
    full: meas("Cards picture - Contenuto con picture cablata (con CROP", 'Inter, sans-serif'),
    boxW: el ? el.getBoundingClientRect().width : null,
    clientW: el ? el.clientWidth : null
  }
}), null, 1))
await b.close(); srv.kill()
