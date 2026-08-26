import { chromium } from 'playwright-core'
import { spawn } from 'node:child_process'
import { join } from 'node:path'
import { trovaChromium } from '../../../tools/gate/chromium.mjs'
import { INIT_EAGER, attendiImmagini } from '../../../tools/gate/eager.mjs'

const root = new URL('../../..', import.meta.url).pathname
const port = 8241
const server = spawn('python3', ['-m', 'http.server', String(port)], {
  cwd: join(root, 'kit_posteit_current'),
  stdio: 'ignore',
})
await new Promise(resolve => setTimeout(resolve, 900))

const browser = await chromium.launch({ executablePath: trovaChromium() })
const output = {}
for (const width of [414, 768, 1024, 1334]) {
  const page = await browser.newPage({ viewport: { width, height: 1000 } })
  await page.addInitScript(INIT_EAGER)
  await page.goto(`http://127.0.0.1:${port}/__gate_pag_scheda_default.html`, { waitUntil: 'networkidle' })
  await attendiImmagini(page)
  output[width] = await page.evaluate(() => {
    const blocks = [...document.querySelectorAll('main > .content')]
    const rect = node => {
      const r = node.getBoundingClientRect()
      return { x: +r.x.toFixed(2), y: +r.y.toFixed(2), w: +r.width.toFixed(2), h: +r.height.toFixed(2) }
    }
    return [...document.querySelectorAll('main .btn')]
      .filter(node => {
        const r = node.getBoundingClientRect()
        const style = getComputedStyle(node)
        return r.width > 0 && r.height > 0 && style.display !== 'none' && style.visibility !== 'hidden'
      })
      .map(node => {
        const container = node.closest('.btn-container')
        const block = blocks.findIndex(candidate => candidate.contains(node))
        return {
          text: node.textContent.replace(/\s+/g, ' ').trim(),
          cls: node.className,
          ...rect(node),
          block,
          container: container ? { cls: container.className, ...rect(container) } : null,
          children: [...node.children].map(child => ({
            tag: child.tagName.toLowerCase(),
            cls: child.className,
            text: child.textContent.replace(/\s+/g, ' ').trim(),
            ...rect(child),
          })),
          textNodes: [...function* () {
            const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT)
            let current
            while ((current = walker.nextNode())) {
              if (!current.textContent.trim()) continue
              const range = document.createRange()
              range.selectNodeContents(current)
              const r = range.getBoundingClientRect()
              yield { text: current.textContent.trim(), x: +r.x.toFixed(2), y: +r.y.toFixed(2), w: +r.width.toFixed(2), h: +r.height.toFixed(2) }
            }
          }()],
        }
      })
  })
  await page.close()
}
await browser.close()
server.kill()
console.log(JSON.stringify(output, null, 2))
