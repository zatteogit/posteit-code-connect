// prova la spunta del pomello: argomenti w h left top (px); stampa l'inchiostro blu rispetto al centro del pomello
import { createRequire } from 'node:module'; import { join } from 'node:path'
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs'
const require = createRequire(join(process.env.NODE_PATH, 'x')); const { chromium } = require('playwright')
const [w, h, l, t] = process.argv.slice(2)
const b = await chromium.launch({ executablePath: trovaChromium() })
const pg = await (await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 8 })).newPage()
await pg.goto('http://localhost:8091/prova.html', { waitUntil: 'networkidle' })
if (w) await pg.addStyleTag({ content: `.container-toggles.toggles-boxed .toggles label input[type=checkbox]:checked + .lever::before{width:${w}px!important;height:${h}px!important;left:${l}px!important;top:${t}px!important;transition:none!important}` })
await pg.evaluate(() => document.getElementById('notifiche-app').scrollIntoView({ block: 'center' }))
await pg.waitForTimeout(300)
const k = await pg.evaluate(() => { const l = document.querySelector('.toggles:has(#notifiche-app:checked) .lever, .toggles .lever').getBoundingClientRect(); return { x: l.left, y: l.top } })
await pg.screenshot({ path: process.env.S + '/spunta.png', clip: { x: k.x, y: k.y, width: 28, height: 18 } })
await b.close()
