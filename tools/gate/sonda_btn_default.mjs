// CENSIMENTO DEI PADDING DEL `.btn-default` PICCOLO — quali valori il kit RENDE.
//
// PERCHE' ESISTE. In Figma `button-default Size=xs` porta un padding orizzontale
// di 4 su ogni consumatore. Nel kit i valori sono TRE, e a sceglierli non e' solo
// la classe ma anche la POSIZIONE:
//
//   .btn-xs.btn-default:not(.btn-cta)            padding: 2px 0     (core.css:9967)
//   .btn + .btn-xs.btn-default:not(.btn-cta)     padding: 2px 4px   (core.css:9974)
//   .btn-responsive.btn-default                  padding: 2px 8px   (core.css:13494 e :13705,
//                                                                    bande xs e sm)
//
// La seconda e' una regola sul FRATELLO ADIACENTE, e la trappola e' gia' scritta
// nel diario (05/08): «un confronto fra due fratelli non isola niente in un kit che
// ha regole sui fratelli». Un grep sul markup la approssima e basta — il fratello
// adiacente nel DOM non e' il tag precedente nel file. Quindi si misura il RESO.
//
// Un padding sbagliato qui non muove nessuna altezza: cambia solo la larghezza del
// bottone, e si vede solo se il testo va a capo. E' la classe «difetto di sola
// larghezza», invisibile alle 200 altezze e alle fasce.
//
// USO
//   node tools/gate/sonda_btn_default.mjs [--larghezze=414,768,1024,1334]
//        [--pagine=gamma,a03] [--json=FILE]
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { preparaPagina, attendiImmagini } from './eager.mjs'
import { trovaChromium } from './chromium.mjs'

const ROOT = new URL('../..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const arg = (k, d) => (process.argv.find(a => a.startsWith(`--${k}=`)) || `=${d}`).split('=').slice(1).join('=')
const PORTA = Number(arg('porta', 8196))
const LARG = arg('larghezze', '414,768,1024,1334').split(',').map(Number)
const JSONOUT = arg('json', join(ROOT, 'scratchpad', 'btn-default-padding.json'))
const SOLO = arg('pagine', '').split(',').filter(Boolean)

const pagine = readFileSync(join(ROOT, 'scratchpad', 'pagine.tsv'), 'utf8').trim().split('\n')
  .map(r => r.split('\t')).filter(([n]) => !SOLO.length || SOLO.includes(n))

const RACCOGLI = () => {
  const r2 = n => Math.round(n * 100) / 100
  const out = []
  let ord = 0
  for (const e of document.querySelectorAll('.btn-default')) {
    const s = getComputedStyle(e)
    if (s.display === 'none' || s.visibility === 'hidden') continue
    const b = e.getBoundingClientRect()
    if (!b.width || !b.height) continue            // dichiarato e non reso: non conta
    const cls = String(e.className || '').trim().split(/\s+/)
    if (cls.includes('btn-cta')) continue          // altra ancora, altre regole
    // il fratello ADIACENTE nel DOM, che e' cio' che il selettore `.btn + …` legge
    const prec = e.previousElementSibling
    out.push({
      ord: ord++,
      // il join kit <-> Figma sono le COORDINATE: i frame sono renderizzati alle
      // larghezze del kit, quindi x/y relativi al frame coincidono alla cifra.
      // Il protocollo vieta lo scroll, percio' il rect E' gia' in coordinate documento.
      x: r2(b.x), y: r2(b.y),
      cls: cls.join(' '),
      testo: (e.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 40),
      w: r2(b.width), h: r2(b.height),
      // COORDINATE DEL DOCUMENTO: sono il join con Figma, che rende i frame alle
      // stesse larghezze del kit — quindi x/y relativi al frame coincidono alla cifra.
      x: r2(b.x + window.scrollX), y: r2(b.y + window.scrollY),
      padX: r2(parseFloat(s.paddingLeft)), padY: r2(parseFloat(s.paddingTop)),
      raggio: r2(parseFloat(s.borderTopLeftRadius)),
      fs: r2(parseFloat(s.fontSize)), lh: r2(parseFloat(s.lineHeight)),
      fratelloBtn: !!(prec && String(prec.className || '').split(/\s+/).includes('btn')),
      dentroSpan: e.parentElement ? e.parentElement.tagName.toLowerCase() : null,
    })
  }
  return out
}

const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })

const righe = []
const saltate = []
for (const [nome, path] of pagine) {
  const slug = `__btnd_${nome.replace(/[^a-z0-9]/gi, '_')}.html`
  try { execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), path, slug], { cwd: ROOT }) }
  catch (e) { saltate.push(`${nome}: ssi ${e.message}`); continue }
  for (const L of LARG) {
    const pg = await b.newPage({ viewport: { width: L, height: 1000 }, deviceScaleFactor: 1 })
    try {
      await preparaPagina(pg)
      await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 45000 })
      await attendiImmagini(pg)
      await pg.addStyleTag({ content: '*,*::before,*::after{animation:none!important;transition:none!important}' })
      await pg.waitForTimeout(120)
      for (const r of await pg.evaluate(RACCOGLI)) righe.push({ pagina: nome, larghezza: L, ...r })
    } catch (e) { saltate.push(`${nome}@${L}: ${e.message}`) }
    await pg.close()
  }
}
await b.close(); srv.kill()

// classifica ogni riga nel caso del kit
const caso = r => {
  const c = r.cls.split(/\s+/)
  if (c.includes('btn-responsive') || c.includes('btn-xs-responsive')) return `responsive padX=${r.padX}`
  if (c.includes('btn-xs')) return `btn-xs ${r.fratelloBtn ? 'dopo un .btn' : 'da solo'} padX=${r.padX}`
  return `altro (h=${r.h}) padX=${r.padX}`
}
const per = {}
for (const r of righe) {
  const k = caso(r)
  ;(per[k] = per[k] || { n: 0, pagine: new Set(), larghezze: new Set(), esempi: [] })
  per[k].n++; per[k].pagine.add(r.pagina); per[k].larghezze.add(r.larghezza)
  if (per[k].esempi.length < 4) per[k].esempi.push(`${r.pagina}@${r.larghezza} «${r.testo}» ${r.w}x${r.h}`)
}
console.log(`${righe.length} .btn-default resi su ${pagine.length} pagine x ${LARG.length} larghezze`)
if (saltate.length) console.log(`⚠ saltate: ${saltate.length}\n  ` + saltate.slice(0, 6).join('\n  '))
for (const [k, v] of Object.entries(per).sort((a, c) => c[1].n - a[1].n)) {
  console.log(`\n${String(v.n).padStart(5)}  ${k}`)
  console.log(`       ${v.pagine.size} pagine, larghezze ${[...v.larghezze].sort((a,c)=>a-c).join('/')}`)
  for (const e of v.esempi) console.log(`       ${e}`)
}
mkdirSync(dirname(JSONOUT), { recursive: true })
writeFileSync(JSONOUT, JSON.stringify({ righe, saltate }, null, 1))
console.log(`\n→ ${JSONOUT}`)
