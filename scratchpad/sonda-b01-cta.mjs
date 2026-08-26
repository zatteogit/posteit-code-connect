import { spawn, execFileSync } from 'node:child_process'
import { join } from 'node:path'
import { chromium } from 'playwright-core'
import { trovaChromium } from '../tools/gate/chromium.mjs'

const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const PORT = 8381
const pages = [
  ['a01', '/pages/posteit/scheda-concept-a01-elenco.shtml'],
  ['b01', '/pages/posteit/scheda-concept-b01-elenco.shtml'],
  ['menu', '/pages/posteit/menu.shtml'],
]
const widths = [414, 768, 1024, 1334]
const server = spawn('python3', ['-m', 'http.server', String(PORT)], { cwd: KIT, stdio: 'ignore' })
await new Promise(resolve => setTimeout(resolve, 700))
const browser = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })

try {
  for (const [name, source] of pages) {
    const slug = `__gate_cta_${name}.html`
    execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), source, slug], { cwd: ROOT })
    for (const width of widths) {
      const page = await browser.newPage({ viewport: { width, height: 1000 }, deviceScaleFactor: 1 })
      await page.goto(`http://localhost:${PORT}/${slug}`, { waitUntil: 'networkidle' })
      const result = await page.evaluate(() => {
        const round = value => Math.round(value * 100) / 100
        const box = node => {
          const rect = node.getBoundingClientRect()
          const style = getComputedStyle(node)
          return {
            tag: node.tagName.toLowerCase(),
            cls: node.className,
            x: round(rect.x), y: round(rect.y), w: round(rect.width), h: round(rect.height),
            display: style.display,
            margin: [style.marginTop, style.marginRight, style.marginBottom, style.marginLeft],
            padding: [style.paddingTop, style.paddingRight, style.paddingBottom, style.paddingLeft],
          }
        }
        const container = document.querySelector('#content-abstract .btn-container')
        return {
          advantage: box(document.querySelector('#content-abstract .abstract-advantage')),
          cell: box(container.parentElement),
          container: box(container),
          children: [...container.children].map(node => ({ ...box(node), children: [...node.children].map(box) })),
        }
      })
      console.log(JSON.stringify({ name, width, ...result }))
      await page.close()
    }
  }
} finally {
  await browser.close()
  server.kill()
}
