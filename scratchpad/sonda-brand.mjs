import { chromium } from 'playwright-core'
import { trovaChromium } from '../tools/gate/chromium.mjs'
import { INIT_EAGER, attendiImmagini } from '../tools/gate/eager.mjs'
import { spawn } from 'node:child_process'
const PORTA = 8213
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: '/home/user/posteit-code-connect/kit_posteit_current/', stdio: 'ignore' })
await new Promise(r => setTimeout(r, 900))
const b = await chromium.launch({ executablePath: trovaChromium() })
const out = {}
for (const w of [414, 768, 1024, 1334]) {
  const p = await b.newPage({ viewport: { width: w, height: 1000 } })
  await p.addInitScript(INIT_EAGER)
  await p.goto(`http://127.0.0.1:${PORTA}/__sonda_brand.html`, { waitUntil: 'networkidle' })
  await attendiImmagini(p)
  out[w] = await p.evaluate(() => {
    const R = n => n ? { w: +n.getBoundingClientRect().width.toFixed(2), h: +n.getBoundingClientRect().height.toFixed(2), x: +n.getBoundingClientRect().left.toFixed(2) } : null
    const infotabs = document.querySelector('#vertical-nav-tabs-001 h2')
    // card «Scopri la nostra offerta»: .panel-cards-detailed-bg ?
    const off = document.querySelectorAll('#content-main + .content .panel, .panel-cards-detailed, .panel-cards-detailed-bg')
    const cardOfferta = [...document.querySelectorAll('.panel')].filter(n => n.textContent.includes('Nuovo conto BancoPosta'))[0]
    // notizie
    const notizie = document.querySelector('.content.slick-h-scroll')
    const nlist = notizie ? notizie.querySelector('.slick-list') : null
    const nslide = notizie ? notizie.querySelector('.slick-slide') : null
    const narrows = notizie ? notizie.querySelectorAll('.slick-prev, .slick-next').length : null
    return {
      infotabsH2: infotabs ? { ...R(infotabs), ta: getComputedStyle(infotabs).textAlign, cls: infotabs.className, parentCls: infotabs.parentElement.className } : null,
      offerta: cardOfferta ? {
        panel: R(cardOfferta),
        wrapRight: R(cardOfferta.querySelector('.panel-wrap-right, .panel-wrap')),
        p: (() => { const x = cardOfferta.querySelector('p'); return x ? { ...R(x), ta: getComputedStyle(x).textAlign, mh: getComputedStyle(x).maxHeight, cls: x.className } : null })(),
        pic: R(cardOfferta.querySelector('picture, img')),
        cls: cardOfferta.className
      } : null,
      notizie: { blocco: R(notizie), list: R(nlist), slide: R(nslide), frecce: narrows,
                 arrowVis: notizie ? [...notizie.querySelectorAll('.slick-prev, .slick-next')].map(a => ({ ...R(a), d: getComputedStyle(a).display })) : null }
    }
  })
  await p.close()
}
await b.close(); srv.kill()
console.log(JSON.stringify(out, null, 1))
