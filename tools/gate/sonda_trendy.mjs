import { spawn, execFileSync } from 'node:child_process'
import { unlinkSync } from 'node:fs'
import { join } from 'node:path'
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs'
import { preparaPagina } from '/home/user/posteit-code-connect/tools/gate/eager.mjs'
const ROOT = '/home/user/posteit-code-connect', KIT = join(ROOT, 'kit_posteit_current'), PORTA = 8767
const _pw = await import('/home/user/posteit-code-connect/node_modules/playwright-core/index.js')
const chromium = (_pw.default && _pw.default.chromium) || _pw.chromium
const slug = '__tr.html'
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), 'pages/posteit/home.shtml', slug], { cwd: ROOT })
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 900))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
try {
  for (const w of [414, 768, 1024, 1440]) {
    const pg = await b.newPage({ viewport: { width: w, height: 900 } })
    await preparaPagina(pg)
    await pg.goto(`http://127.0.0.1:${PORTA}/${slug}`, { waitUntil: 'networkidle' })
    await pg.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 30)) } })
    await pg.waitForTimeout(800)
    const r = await pg.evaluate(() => [...document.querySelectorAll('.panel-cards-trendy')].map(c => {
      const q = c.getBoundingClientRect(), im = c.querySelector('.picture-wrap img'), iq = im && im.getBoundingClientRect(), pw = c.querySelector('.panel-wrap').getBoundingClientRect()
      return { cls: c.className.replace('panel-cards panel-cards-trendy', '').trim().slice(0, 40), h: Math.round(q.height), minH: getComputedStyle(c).minHeight, testoFine: Math.round(pw.bottom - q.top), imgTop: iq && Math.round(iq.top - q.top), imgH: iq && Math.round(iq.height), vuotoSotto: iq && Math.round(q.bottom - iq.bottom) }
    }))
    console.log(w, JSON.stringify(r))
  }
} finally { await b.close(); srv.kill(); try { unlinkSync(join(KIT, slug)) } catch (e) {} }
