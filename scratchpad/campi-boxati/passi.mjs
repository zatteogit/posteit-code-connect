import { createRequire } from 'node:module'; import { join } from 'node:path'
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs'
const require = createRequire(join(process.env.NODE_PATH, 'x')); const { chromium } = require('playwright')
const b = await chromium.launch({ executablePath: trovaChromium() })
const pg = await (await b.newContext({ viewport: { width: 390, height: 900 } })).newPage()
await pg.goto('http://localhost:8091/prova.html', { waitUntil: 'networkidle' })
console.log(JSON.stringify(await pg.evaluate(() => {
  const n = v => Math.round(v * 10) / 10, R = e => e.getBoundingClientRect()
  const passo = sel => { const a = [...document.querySelectorAll(sel)].map(R); return a.slice(1).map((r, i) => n(r.top - a[i].top)).join(',') + ' (alt ' + a.map(r => n(r.height)).join(',') + ')' }
  const otp = [...document.querySelectorAll('[data-otp] input')].map(R)
  const chip = [...document.querySelectorAll('label[for^="fascia-"]')].map(R)
  const cl = R(document.querySelector('.box-messages-dismiss'))
  const leg = s => { const l = document.querySelector(s), f = l.closest('fieldset'); const first = f.querySelector('.form-check, .box-rack, .btn-group-chip, label'); return n(R(first).top - R(l).bottom) }
  return {
    checkbox: passo('label[for^="consenso-"]'), interruttori: passo('label[for^="notifiche-"]'), radio: passo('label[for^="sesso-"]'),
    otp: otp.map(r => n(r.width) + '×' + n(r.height)).join(' ') + ' gap ' + n(otp[1].left - otp[0].right),
    chip: chip.map(r => n(r.width) + '×' + n(r.height)).join(' ') + ' gap ' + n(chip[1].left - chip[0].right),
    chiudi: n(cl.width) + '×' + n(cl.height),
    legenda: { sesso: leg('#sesso-legenda'), consegna: leg('#consegna-legenda'), consensi: leg('#consensi-legenda') }
  } })))
await b.close()
