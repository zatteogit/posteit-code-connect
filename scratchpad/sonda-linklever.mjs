import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { rmSync } from 'node:fs'
import { preparaPagina, attendiImmagini } from '/home/user/posteit-code-connect/tools/gate/eager.mjs'
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs'
const ROOT = '/home/user/posteit-code-connect/'
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8317, slug = '__ll.html'
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), '/pages/ui-elements-form.shtml', slug], { cwd: ROOT })
const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
try {
  for (const W of [414, 1334]) {
    const pg = await b.newPage({ viewport: { width: W, height: 1000 } })
    await preparaPagina(pg)
    await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 60000 })
    await attendiImmagini(pg)
    const o = await pg.evaluate(() => {
      const n = x => Math.round(x * 100) / 100
      return [...document.querySelectorAll('a.link-lever')].map((a, i) => {
        const r = a.getBoundingClientRect(); const c = getComputedStyle(a)
        const ic = a.querySelector('span.icon'); const sv = a.querySelector('svg')
        const us = a.querySelector('use')
        const rc = ic ? ic.getBoundingClientRect() : null
        const rs = sv ? sv.getBoundingClientRect() : null
        return { i, txt: a.textContent.trim().slice(0,20), cls: a.className,
          box: n(r.width)+'x'+n(r.height), color: c.color, bg: c.backgroundColor, bc: c.borderColor,
          icon: us ? us.getAttribute('href').split('#')[1] : null,
          iconBox: rc ? n(rc.width)+'x'+n(rc.height) : null,
          svgBox: rs ? n(rs.width)+'x'+n(rs.height) : null,
          svgFill: sv ? getComputedStyle(sv).fill : null,
          mr: ic ? getComputedStyle(ic).marginRight : null,
          dx: rc && rs ? n(rs.x - r.x) : null }
      })
    })
    console.log('=== ' + W); for (const x of o) console.log(JSON.stringify(x))
    await pg.close()
  }
} finally { await b.close(); srv.kill(); try { rmSync(join(KIT, slug)) } catch {} }
