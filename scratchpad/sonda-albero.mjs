// Dump dell'albero DOM sotto un selettore, con box e stili chiave.
// uso: node scratchpad/sonda-albero.mjs <pagina> <selettore> [profondita] [larghezza]
import { chromium } from 'playwright-core'
const [pagina, sel, prof = '6', W = '1200'] = process.argv.slice(2)
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args: ['--no-sandbox'] })
const ctx = await b.newContext({ viewport: { width: Number(W), height: 1000 }, deviceScaleFactor: 1 })
const pg = await ctx.newPage()
const r = await pg.goto(`http://localhost:8077/__c_${pagina}.html`, { waitUntil: 'networkidle' })
if (!r.ok()) throw new Error('http ' + r.status())
await pg.waitForTimeout(500)
await pg.evaluate(() => { window.scrollTo(0, 0); document.querySelectorAll('*').forEach(e => { e.scrollLeft = 0; e.scrollTop = 0 }) })
const txt = await pg.evaluate(([sel, prof]) => {
  const root = document.querySelector(sel)
  if (!root) return 'SELETTORE NON TROVATO'
  const lines = []
  const r0 = root.getBoundingClientRect()
  const walk = (e, d) => {
    if (d > prof) return
    const s = getComputedStyle(e)
    const r = e.getBoundingClientRect()
    const num = v => Math.round(v * 100) / 100
    const own = [...e.childNodes].filter(n => n.nodeType === 3 && n.textContent.trim()).map(n => n.textContent.trim().replace(/\s+/g, ' ')).join(' ')
    const parts = [
      '  '.repeat(d) + e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + (e.className && typeof e.className === 'string' ? '.' + e.className.trim().replace(/\s+/g, '.') : ''),
      `[${num(r.x)},${num(r.y + scrollY - r0.y - scrollY)},${num(r.width)},${num(r.height)}]`
    ]
    const m = [s.marginTop, s.marginRight, s.marginBottom, s.marginLeft].join(' ')
    if (m !== '0px 0px 0px 0px') parts.push('m:' + m)
    const p = [s.paddingTop, s.paddingRight, s.paddingBottom, s.paddingLeft].join(' ')
    if (p !== '0px 0px 0px 0px') parts.push('p:' + p)
    if (s.backgroundColor !== 'rgba(0, 0, 0, 0)') parts.push('bg:' + s.backgroundColor)
    if (s.backgroundImage !== 'none') parts.push('bgi:' + s.backgroundImage.slice(0, 60))
    if (s.borderTopWidth !== '0px' || s.borderBottomWidth !== '0px' || s.borderLeftWidth !== '0px') parts.push('b:' + [s.borderTopWidth, s.borderRightWidth, s.borderBottomWidth, s.borderLeftWidth].join('/') + ' ' + s.borderTopColor)
    if (s.borderRadius !== '0px') parts.push('r:' + s.borderRadius)
    if (s.boxShadow !== 'none') parts.push('sh:' + s.boxShadow.slice(0, 40))
    if (own) parts.push('«' + own.slice(0, 70) + '» ' + s.fontSize + '/' + s.lineHeight + '/' + s.fontWeight + ' ' + s.color)
    lines.push(parts.join(' '))
    for (const c of e.children) walk(c, d + 1)
  }
  walk(root, 0)
  return lines.join('\n')
}, [sel, Number(prof)])
console.log(txt)
await b.close()
