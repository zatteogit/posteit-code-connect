// Altezza del documento e di <main> di ogni pagina del kit a piu' larghezze (26/09: migrazione della banda lg
// da 1334 a 1440). Il confronto che serve e' la CRESCITA fra due larghezze, pagina per pagina, da mettere accanto
// a quella delle bande Figma ridimensionate.
//   node tools/gate/sonda_altezze_larghezze.mjs [--larghezze=1334,1440] [--pagine=home,brand]
import { readFileSync, writeFileSync, unlinkSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { preparaPagina, attendiImmagini } from './eager.mjs'
import { trovaChromium } from './chromium.mjs'
const ROOT = new URL('../..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const arg = (k, d) => (process.argv.find(a => a.startsWith(`--${k}=`)) || `=${d}`).split('=').slice(1).join('=')
const LARG = arg('larghezze', '1334,1440').split(',').map(Number)
const SOLO = arg('pagine', '').split(',').filter(Boolean)
const OUT = join(ROOT, 'scratchpad', 'altezze-larghezze'); mkdirSync(OUT, { recursive: true })
const pagine = readFileSync(join(ROOT, 'scratchpad', 'pagine.tsv'), 'utf8').trim().split('\n').map(r => r.split('\t')).filter(([n]) => !SOLO.length || SOLO.includes(n))
const { chromium } = await import('playwright-core')
const PORTA = 8323
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' }); await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
const ris = {}, saltate = [], artefatti = []
try {
  for (const [nome, path] of pagine) {
    const slug = `__alt_${nome.replace(/[^a-z0-9]/gi, '_')}.html`
    try { execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), path, slug], { cwd: ROOT, stdio: 'ignore' }) } catch (e) { saltate.push(nome); continue }
    artefatti.push(join(KIT, slug))
    for (const L of LARG) {
      const pg = await b.newPage({ viewport: { width: L, height: 1000 } })
      try {
        await preparaPagina(pg); await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 45000 })
        await attendiImmagini(pg); await pg.waitForTimeout(150)
        ;(ris[nome] = ris[nome] || {})[L] = await pg.evaluate(() => ({ doc: document.documentElement.scrollHeight, main: Math.round((document.querySelector('main') || document.body).getBoundingClientRect().height * 100) / 100 }))
      } catch (e) { saltate.push(`${nome}@${L}`) }
      await pg.close()
    }
  }
} finally { await b.close(); srv.kill(); for (const f of artefatti) { try { unlinkSync(f) } catch (e) {} } }
writeFileSync(join(OUT, LARG.join('-') + '.json'), JSON.stringify({ larghezze: LARG, saltate, ris }, null, 1))
const [a, c] = LARG
for (const [p, r] of Object.entries(ris)) if (r[a] && r[c]) console.log(p + '\t' + r[a].main + '\t' + r[c].main + '\t' + Math.round((r[c].main - r[a].main) * 100) / 100)
if (saltate.length) console.log('saltate: ' + saltate.join(', '))
