// La curva come numeri: per ogni x, la prima y dall'alto in cui il pixel è
// bianco. Si campiona lo scatto già preso (deviceScaleFactor 2) caricandolo in
// un canvas dentro il browser, perché node non sa decodificare un PNG e la
// forma di questa sagoma è l'unica cosa che serve sapere per riprodurla.
import { readdirSync, existsSync, readFileSync } from 'node:fs'; import { join } from 'node:path'
import { spawn } from 'node:child_process'
const ROOT = new URL('..', import.meta.url).pathname
function chr(){for(const d of readdirSync('/opt/pw-browsers'))for(const c of [join('/opt/pw-browsers',d,'chrome-linux','chrome'),join('/opt/pw-browsers',d,'chrome-linux','headless_shell')])if(existsSync(c))return c}
const { chromium } = await import('playwright-core')
const b = await chromium.launch({ executablePath: chr(), args:['--no-sandbox'] })
const pg = await b.newPage()
await pg.goto('about:blank')
for (const nome of process.argv.slice(2)) {
  const b64 = readFileSync(join(ROOT,'scratchpad','scatti-concept',nome+'.png')).toString('base64')
  const r = await pg.evaluate(async (b64) => {
    const img = new Image(); img.src = 'data:image/png;base64,' + b64
    await img.decode()
    const c = document.createElement('canvas'); c.width = img.width; c.height = img.height
    const x = c.getContext('2d'); x.drawImage(img, 0, 0)
    const d = x.getImageData(0, 0, c.width, c.height).data
    const bianco = (i) => d[i] > 246 && d[i+1] > 246 && d[i+2] > 246
    const out = []
    for (let px = 0; px < c.width; px += 10) {
      let y = null
      for (let py = 0; py < c.height; py++) { const i = (py * c.width + px) * 4; if (bianco(i)) { y = py; break } }
      out.push([px / 2, y === null ? null : y / 2])   // deviceScaleFactor 2 -> px CSS
    }
    return { w: c.width / 2, h: c.height / 2, punti: out }
  }, b64)
  console.log('\n### ' + nome + '  ' + r.w + 'x' + r.h + '  (x, primo bianco dall’alto)')
  console.log(r.punti.map(([x,y]) => `${x}:${y===null?'—':y}`).join('  '))
}
await b.close()
