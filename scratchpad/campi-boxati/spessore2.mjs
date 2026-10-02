import { createRequire } from 'node:module'; import { join } from 'node:path'
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs'
const require = createRequire(join(process.env.NODE_PATH, 'x')); const { chromium } = require('playwright')
const b = await chromium.launch({ executablePath: trovaChromium() })
const pg = await (await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 4 })).newPage()
await pg.goto('http://localhost:8091/prova.html', { waitUntil: 'networkidle' })
// stati OTP in errore e attenzione: li simulo su copie del gruppo
const casi = [['campo', '#nome', '#nome'], ['codice fiscale (errore)', '#codice-fiscale', '#codice-fiscale'], ['email (valido)', '#email', '#email'], ['comune (addon)', '#comune', '.form-group:has(#comune) .input-group'], ['telefono (attenzione)', '#telefono-fisso', '.form-group:has(#telefono-fisso) .input-group'], ['tendina', '#provincia', '#provincia'], ['area di testo', '#note-ritiro', '#note-ritiro'], ['data nativa', '#data-ritiro', '#data-ritiro'], ['otp', '#otp-2', '#otp-2']]
for (const [n, sel, box] of casi) {
  await pg.evaluate(s => { const e = document.querySelector(s); e.scrollIntoView({ block: 'center' }); e.classList.add('focus-mouse'); e.focus() }, sel); await pg.waitForTimeout(450)
  const R = await pg.locator(box).boundingBox(); const f = `${process.env.S}/sp2.png`
  await pg.screenshot({ path: f, clip: { x: R.x + R.width / 2 - 2, y: R.y - 1, width: 4, height: 8 } })
  const { execSync } = await import('node:child_process')
  const px = execSync(`python3 -c "from PIL import Image; im=Image.open('${f}').convert('RGB'); x=im.size[0]//2; print(sum(1 for y in range(im.size[1]) if (lambda p: max(p)-min(p)>60 and min(p)<200)(im.getpixel((x,y)))))"`).toString().trim()
  const col = await pg.evaluate(s => getComputedStyle(document.querySelector(s)).borderTopColor, box)
  console.log(n.padEnd(26), (px / 4) + ' px', col)
}
await b.close()
