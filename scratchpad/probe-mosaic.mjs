import { INIT_EAGER, attendiImmagini } from '../tools/gate/eager.mjs'
import { trovaChromium } from '../tools/gate/chromium.mjs'
import { spawn } from 'node:child_process'
const { chromium } = await import('playwright-core')
const porta = 8198
const srv = spawn('python3', ['-m','http.server', String(porta)], { cwd: process.cwd()+'/kit_posteit_current', stdio: 'ignore' })
await new Promise(r => setTimeout(r, 900))
const b = await chromium.launch({ executablePath: trovaChromium() })
const out = {}
for (const w of [414, 768, 1024, 1334]) {
  const ctx = await b.newContext({ viewport: { width: w, height: 1000 } })
  await ctx.addInitScript(INIT_EAGER)
  const p = await ctx.newPage()
  await p.goto(`http://localhost:${porta}/__sonda_home.html`, { waitUntil: 'load' })
  await attendiImmagini(p)
  out[w] = await p.evaluate(() => {
    const R = e => { const r = e.getBoundingClientRect(); return [Math.round(r.width*100)/100, Math.round(r.height*100)/100] }
    return [...document.querySelectorAll('.panel-cards-picture.mode-xs-stretch')].filter(c=>c.getBoundingClientRect().width).map(c => {
      const pw = c.querySelector('.panel-wrap'), pic = c.querySelector('.picture-wrap'), img = c.querySelector('img')
      const cs = e => e ? getComputedStyle(e) : null
      return {
        card: R(c), cls: c.className.trim().slice(0,60),
        pictureWrap: pic ? R(pic) : null, imgSrc: img ? img.currentSrc.split('/').pop() : null, imgBox: img ? R(img) : null,
        imgFit: img ? cs(img).objectFit + ' ' + cs(img).objectPosition : null,
        panelWrap: pw ? R(pw) : null,
        heading: R(c.querySelector('.panel-heading')), h3m: cs(c.querySelector('h3')).margin,
        body: R(c.querySelector('.panel-body')), content: R(c.querySelector('.cards-content')),
        pMargin: cs(c.querySelector('.cards-content p')).margin,
        footer: R(c.querySelector('.panel-footer')), btnc: R(c.querySelector('.btn-container')),
        btn: R(c.querySelector('.btn')), btnM: cs(c.querySelector('.btn')).margin,
        btnFs: cs(c.querySelector('.btn')).fontSize + '/' + cs(c.querySelector('.btn')).lineHeight,
        h3Fs: cs(c.querySelector('h3')).fontSize + '/' + cs(c.querySelector('h3')).lineHeight + ' ' + cs(c.querySelector('h3')).fontWeight
      }
    })
  })
  await ctx.close()
}
await b.close(); srv.kill()
console.log(JSON.stringify(out, null, 1))
