// DOVE STA L'ETICHETTA DI UN `.form-group-abs` — misura kit-side per RESIDUI §6.
//
// PERCHE' ESISTE. In Figma `text-field`, `select` e `text-area` riservano all'etichetta
// una banda di 28 (il `margin-top: 1.75rem` del `.form-group-abs`) e ci centrano dentro
// un TEXT alto 24: il testo esce a y = -2. Nel kit l'etichetta e' ASSOLUTA e la sua `top`
// non e' una centratura — e non e' nemmeno un valore solo:
//
//   .form-group-abs label.stable / .active / :has(+ input con valore)   top: 3px   (core.css:4869)
//   .form-group-abs .control-label.label-like.stable                    top: 0     (core.css:4880)
//   .form-group-abs .label-like.stable                                  top: 0     (core.css:4885)
//
// piu' la forma a RIPOSO, dove l'etichetta non e' alzata affatto e sta DENTRO il campo
// a 16px. Quindi «l'etichetta sta 5px troppo in alto» e' una frase su UNA delle forme:
// quante siano, e quale banda occupino, si misura sul reso.
//
// Un difetto di sola posizione dentro una banda di altezza fissa non muove nessuna
// altezza di pagina: e' invisibile alle 204 altezze, alle fasce e quasi al diff a blocchi.
//
// USO
//   node tools/gate/sonda_label_abs.mjs [--larghezze=414,768,1024,1334]
//        [--pagine=form-01,ui-elements-form] [--json=FILE]
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { preparaPagina, attendiImmagini } from './eager.mjs'
import { trovaChromium } from './chromium.mjs'

const ROOT = new URL('../..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const arg = (k, d) => (process.argv.find(a => a.startsWith(`--${k}=`)) || `=${d}`).split('=').slice(1).join('=')
const PORTA = Number(arg('porta', 8231))
const LARG = arg('larghezze', '414,768,1024,1334').split(',').map(Number)
const JSONOUT = arg('json', join(ROOT, 'scratchpad', 'label-abs-kit.json'))
const SOLO = arg('pagine', '').split(',').filter(Boolean)

const pagine = readFileSync(join(ROOT, 'scratchpad', 'pagine.tsv'), 'utf8').trim().split('\n')
  .map(r => r.split('\t')).filter(([n]) => !SOLO.length || SOLO.includes(n))

const RACCOGLI = () => {
  const r2 = n => Math.round(n * 100) / 100
  const out = []
  let ord = 0
  for (const fg of document.querySelectorAll('.form-group.form-group-abs')) {
    const sfg = getComputedStyle(fg)
    if (sfg.display === 'none') continue
    const bfg = fg.getBoundingClientRect()
    if (!bfg.width) continue
    const mt = parseFloat(sfg.marginTop) || 0
    // la banda riservata dal margin-top: da (cima del form-group - mt) a (cima del form-group)
    const bandaY = bfg.y - mt
    const lab = fg.querySelector('label.control-label, label.label-like, .control-label, .label-like')
    const inp = fg.querySelector('.form-control')
    if (!lab) continue
    const sl = getComputedStyle(lab)
    if (sl.display === 'none') continue
    const bl = lab.getBoundingClientRect()
    const bi = inp ? inp.getBoundingClientRect() : null
    out.push({
      ord: ord++,
      cls: String(lab.className || '').trim(),
      tag: lab.tagName.toLowerCase(),
      testo: (lab.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 32),
      // la quantita' che conta: da dove comincia la scatola dell'etichetta,
      // misurata dalla CIMA DELLA BANDA di 28 che il margin-top riserva
      dallaBanda: r2(bl.y - bandaY),
      banda: r2(mt),
      pos: sl.position,
      top: sl.top,
      transform: sl.transform,
      fs: r2(parseFloat(sl.fontSize)), lh: r2(parseFloat(sl.lineHeight)),
      labH: r2(bl.height), labW: r2(bl.width),
      // fra il fondo dell'etichetta e la cima dell'input
      allInput: bi ? r2(bi.y - (bl.y + bl.height)) : null,
      inputH: bi ? r2(bi.height) : null,
      // il nodo di stato (l'icona valid/warning/error), quando c'e'
      stato: (() => {
        const s = fg.querySelector('.input-state, img[src*="input-state"]')
        if (!s) return null
        const bs = s.getBoundingClientRect()
        if (!bs.height) return null
        return { dallaBanda: r2(bs.y - bandaY), h: r2(bs.height), w: r2(bs.width) }
      })(),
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
const artefatti = []
try {
  for (const [nome, path] of pagine) {
    const slug = `__lab_${nome.replace(/[^a-z0-9]/gi, '_')}.html`
    try { execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), path, slug], { cwd: ROOT }); artefatti.push(join(KIT, slug)) }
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
} finally {
  await b.close(); srv.kill()
  // un artefatto che sopravvive a una corsa fallita gonfia ogni conteggio di chi viene dopo
  for (const a of artefatti) { try { rmSync(a) } catch {} }
}

// raggruppa per FORMA: (classi rilevanti, posizione, top, banda, dallaBanda)
const forma = r => {
  const c = r.cls.split(/\s+/).filter(x => /^(control-label|label-like|stable|active|sr-only)$/.test(x)).sort().join('.')
  return `${c || '(nude)'} | pos=${r.pos} top=${r.top} | banda=${r.banda} | fs=${r.fs}/${r.lh} | dallaBanda=${r.dallaBanda}`
}
const per = {}
for (const r of righe) {
  const k = forma(r)
  ;(per[k] = per[k] || { n: 0, pagine: new Set(), larghezze: new Set(), allInput: new Set(), stato: new Set(), esempi: [] })
  per[k].n++; per[k].pagine.add(r.pagina); per[k].larghezze.add(r.larghezza)
  per[k].allInput.add(r.allInput); if (r.stato) per[k].stato.add(r.stato.dallaBanda)
  if (per[k].esempi.length < 3) per[k].esempi.push(`${r.pagina}@${r.larghezza} «${r.testo}»`)
}
console.log(`${righe.length} etichette di .form-group-abs rese su ${pagine.length} pagine x ${LARG.length} larghezze`)
if (saltate.length) console.log(`⚠ saltate: ${saltate.length}\n  ` + saltate.slice(0, 6).join('\n  '))
for (const [k, v] of Object.entries(per).sort((a, c) => c[1].n - a[1].n)) {
  console.log(`\n${String(v.n).padStart(5)}  ${k}`)
  console.log(`       ${v.pagine.size} pagine, larghezze ${[...v.larghezze].sort((a, c) => a - c).join('/')}`)
  console.log(`       fondo etichetta -> cima input: ${[...v.allInput].join(', ')}`)
  if (v.stato.size) console.log(`       icona di stato dalla banda: ${[...v.stato].join(', ')}`)
  for (const e of v.esempi) console.log(`       ${e}`)
}
mkdirSync(dirname(JSONOUT), { recursive: true })
writeFileSync(JSONOUT, JSON.stringify({ righe, saltate }, null, 1))
console.log(`\n→ ${JSONOUT}`)
