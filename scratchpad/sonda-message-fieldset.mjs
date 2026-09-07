// I SEI FIGLI DEL `.main-pills-wrap` DELLA PILLOLA `GenericForm - Message`, misurati dal DOM.
//
// PERCHE' ESISTE. In Figma quella pillola rende 3042,40 a lg contro i 2998,375 del kit
// (+44,02) mentre a md e' esatta, e la scomposizione dice che il primo `fieldset.separator`
// vale 1142 A MD E A LG mentre tutto il resto attorno si accorcia crescendo la larghezza.
// Un figlio che non si accorcia dove i fratelli lo fanno e' un'ipotesi, non un difetto: la
// prova e' il numero del lato kit, figlio per figlio.
//
// USO  node scratchpad/sonda-message-fieldset.mjs [--larghezze=414,768,1024,1334]
import { readFileSync, writeFileSync, rmSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { preparaPagina, attendiImmagini } from '../tools/gate/eager.mjs'
import { trovaChromium } from '../tools/gate/chromium.mjs'

const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const arg = (k, d) => (process.argv.find(a => a.startsWith(`--${k}=`)) || `=${d}`).split('=').slice(1).join('=')
const PORTA = Number(arg('porta', 8231))
const LARG = arg('larghezze', '414,768,1024,1334').split(',').map(Number)

const RACCOGLI = () => {
  const r2 = n => Math.round(n * 100) / 100
  // la pillola si identifica dal proprio h2, non dall'indice: l'ordine dei blocchi
  // e' cambiato una volta e un indice fisso avrebbe misurato un'altra pillola
  const h2 = [...document.querySelectorAll('.main-pills-wrap > .row h2.area-heading')]
    .find(h => h.textContent.trim() === 'GenericForm - Message')
  if (!h2) return { err: 'pillola non trovata' }
  const wrap = h2.closest('.main-pills-wrap')
  const pill = wrap.closest('.main-pills')
  const figli = [...wrap.children].map((c, i) => {
    const r = c.getBoundingClientRect(), s = getComputedStyle(c)
    return {
      i, tag: c.tagName.toLowerCase(), cls: String(c.className || '').slice(0, 40),
      h: r2(r.height), mt: r2(parseFloat(s.marginTop)), mb: r2(parseFloat(s.marginBottom)),
      pb: r2(parseFloat(s.paddingBottom)),
      // il contributo al flusso: altezza + il margine che NON collassa col vicino
      figli: [...c.children].map(g => ({
        cls: String(g.className || '').slice(0, 34), h: r2(g.getBoundingClientRect().height)
      }))
    }
  })
  return {
    pill: r2(pill.getBoundingClientRect().height),
    wrap: r2(wrap.getBoundingClientRect().height),
    padWrap: [getComputedStyle(wrap).paddingTop, getComputedStyle(wrap).paddingBottom],
    figli
  }
}

const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
const slug = '__msgfs_uiform.html'
const out = {}
try {
  execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), '/pages/ui-elements-form.shtml', slug], { cwd: ROOT })
  for (const L of LARG) {
    const pg = await b.newPage({ viewport: { width: L, height: 1000 }, deviceScaleFactor: 1 })
    await preparaPagina(pg)
    await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 60000 })
    await attendiImmagini(pg)
    out[L] = await pg.evaluate(RACCOGLI)
    await pg.close()
  }
} finally {
  await b.close(); srv.kill()
  try { rmSync(join(KIT, slug)) } catch {}   // un artefatto che sopravvive gonfia ogni conteggio successivo
}
for (const L of LARG) {
  const o = out[L]
  if (o.err) { console.log(`${L}: ${o.err}`); continue }
  console.log(`\n=== ${L}px  pillola ${o.pill}  wrap ${o.wrap}  pad ${o.padWrap.join('/')}`)
  for (const f of o.figli) console.log(`  [${f.i}] ${f.tag}.${f.cls}  h=${f.h}  m=${f.mt}/${f.mb}  pb=${f.pb}`)
}
writeFileSync(join(ROOT, 'scratchpad', 'message-fieldset-kit.json'), JSON.stringify(out, null, 1))
