import { createRequire } from 'node:module'; import { join } from 'node:path'
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs'
const require = createRequire(join(process.env.NODE_PATH, 'x')); const { chromium } = require('playwright')
const b = await chromium.launch({ executablePath: trovaChromium() })
const pg = await (await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 8 })).newPage()
await pg.goto('http://localhost:8091/prova.html', { waitUntil: 'networkidle' })
await pg.evaluate(() => document.getElementById('notifiche-app').scrollIntoView({ block: 'center' }))
const k = await pg.evaluate(() => { const l = document.querySelector('.toggles:has(#notifiche-app) .lever').getBoundingClientRect(); return { x: l.left + 10, y: l.top - 2, w: 18, h: 18 } })
await pg.screenshot({ path: process.env.S + '/sp-pomello.png', clip: { x: k.x, y: k.y, width: 18, height: 18 } })
await pg.screenshot({ path: process.env.S + '/sp-nuova.png', clip: { x: k.x - 12, y: k.y - 4, width: 34, height: 26 } })
await b.close()
