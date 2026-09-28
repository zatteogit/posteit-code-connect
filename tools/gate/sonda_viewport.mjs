// Il kit riempie il viewport? (26/09) Per ogni pagina e banda: altezza del documento contro altezza del viewport,
// min-height calcolati di html/body/main/content, e dove finisce il footer. La prova che discrimina un footer
// ancorato in basso e' un viewport PIU' ALTO del contenuto: se il footer finisce a filo del viewport, il kit lo
// ancora; se sotto resta del vuoto, no.
//   node tools/gate/sonda_viewport.mjs [--pagine=a,b] [--alto=3000]
import { readFileSync, writeFileSync, unlinkSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { preparaPagina, attendiImmagini } from './eager.mjs'
import { trovaChromium } from './chromium.mjs'
const ROOT = new URL('../..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const arg = (k, d) => (process.argv.find(a => a.startsWith(`--${k}=`)) || `=${d}`).split('=').slice(1).join('=')
const SOLO = arg('pagine', '').split(',').filter(Boolean)
const ALTO = Number(arg('alto', '3000'))
const VP = [[414, 896], [768, 1024], [1024, 1366], [1440, 1024], [414, ALTO], [1440, ALTO]]
const OUT = join(ROOT, 'scratchpad', 'viewport'); mkdirSync(OUT, { recursive: true })
const pagine = readFileSync(join(ROOT, 'scratchpad', 'pagine.tsv'), 'utf8').trim().split('\n').map(r => r.split('\t')).filter(([n]) => !SOLO.length || SOLO.includes(n))
const { chromium } = await import('playwright-core')
const PORTA = 8324
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' }); await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
const ris = {}, saltate = [], artefatti = []
try {
  for (const [nome, path] of pagine) {
    const slug = `__vp_${nome.replace(/[^a-z0-9]/gi, '_')}.html`
    try { execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), path, slug], { cwd: ROOT, stdio: 'ignore' }) } catch (e) { saltate.push(nome); continue }
    artefatti.push(join(KIT, slug))
    for (const [W, H] of VP) {
      const pg = await b.newPage({ viewport: { width: W, height: H } })
      try {
        await preparaPagina(pg); await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 45000 })
        await attendiImmagini(pg); await pg.evaluate(() => window.scrollTo(0, 0)); await pg.waitForTimeout(150)
        ;(ris[nome] = ris[nome] || {})[`${W}x${H}`] = await pg.evaluate(() => {
          const cs = e => e ? getComputedStyle(e) : null
          const f = document.querySelector('footer') || document.querySelector('#footer') || document.querySelector('[class*="footer"]')
          const m = document.querySelector('main'), c = document.querySelector('#content') || document.querySelector('.content')
          const r = e => e ? Math.round(e.getBoundingClientRect().bottom * 100) / 100 : null
          return {
            doc: document.documentElement.scrollHeight, vh: innerHeight,
            html: [cs(document.documentElement).height, cs(document.documentElement).minHeight],
            body: [cs(document.body).minHeight, cs(document.body).display, cs(document.body).flexDirection, Math.round(document.body.getBoundingClientRect().height)],
            main: m ? [cs(m).minHeight, cs(m).flexGrow, Math.round(m.getBoundingClientRect().height), m.className] : null,
            footer: f ? [f.tagName.toLowerCase() + '.' + f.className, cs(f).position, r(f), Math.round(f.getBoundingClientRect().height), cs(f).marginTop] : null,
          }
        })
      } catch (e) { saltate.push(`${nome}@${W}x${H}`) }
      await pg.close()
    }
  }
} finally { await b.close(); srv.kill(); for (const f of artefatti) { try { unlinkSync(f) } catch (e) {} } }
writeFileSync(join(OUT, 'viewport.json'), JSON.stringify({ VP, saltate, ris }, null, 1))
for (const [p, r] of Object.entries(ris)) {
  const a = r[`414x${ALTO}`], d = r[`1440x${ALTO}`]
  console.log([p, ...VP.slice(0, 4).map(([W, H]) => { const x = r[`${W}x${H}`]; return x ? `${W}:${x.doc}${x.doc <= x.vh ? '(corto)' : ''}` : '-' }),
    a && a.footer ? `alto414 footerBottom ${a.footer[2]} doc ${a.doc}` : '', d && d.footer ? `alto1440 footerBottom ${d.footer[2]}` : '', a ? 'body ' + a.body.join('/') + ' main ' + (a.main || []).slice(0, 3).join('/') : ''].join('\t'))
}
if (saltate.length) console.log('saltate: ' + saltate.join(', '))
