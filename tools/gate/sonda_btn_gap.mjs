// IL GAP FRA DUE `.btn` AFFIANCATI DENTRO UN `.btn-container` — quanto rende il kit.
//
// PERCHE' ESISTE. In Figma il gap lo porta l'`itemSpacing` dello slot `Bottoni`
// di `button-group` e vale 8. Nel kit non c'e' NESSUNA regola di gap: i `.btn`
// sono inline-block e a separarli e' il WHITESPACE del sorgente, cioe' la
// larghezza di uno spazio al font del contenitore. Due modelli diversi, e la
// differenza si vede solo sulla POSIZIONE del secondo bottone — mai sull'altezza.
//
// USO  node tools/gate/sonda_btn_gap.mjs [--larghezze=414,768,1024,1334]
import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { preparaPagina, attendiImmagini } from './eager.mjs'
import { trovaChromium } from './chromium.mjs'

const ROOT = new URL('../..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const arg = (k, d) => (process.argv.find(a => a.startsWith(`--${k}=`)) || `=${d}`).split('=').slice(1).join('=')
const PORTA = Number(arg('porta', 8197))
const LARG = arg('larghezze', '414,768,1024,1334').split(',').map(Number)
const pagine = readFileSync(join(ROOT, 'scratchpad', 'pagine.tsv'), 'utf8').trim().split('\n').map(r => r.split('\t'))

const RACCOGLI = () => {
  const r2 = n => Math.round(n * 100) / 100
  const out = []
  for (const c of document.querySelectorAll('.btn-container')) {
    const btn = [...c.querySelectorAll('.btn')].filter(b => {
      const s = getComputedStyle(b); const r = b.getBoundingClientRect()
      return s.display !== 'none' && r.width && r.height
    })
    if (btn.length < 2) continue
    for (let i = 1; i < btn.length; i++) {
      const a = btn[i - 1].getBoundingClientRect(), b = btn[i].getBoundingClientRect()
      // affiancati = stessa riga (stessa y, entro 2px)
      if (Math.abs(a.y - b.y) > 2) continue
      // il wrapper: <span class="block-xs"> oppure il .btn nudo
      const wa = btn[i - 1].parentElement, wb = btn[i].parentElement
      const spanA = wa && wa !== c ? wa.className : null
      // IL GAP SI SCOMPONE, NON SI DEDUCE. Fra due bottoni affiancati la distanza
      // e' `margin-right del primo + margin-left del secondo + whitespace inline`,
      // e ognuno dei tre ha un portatore diverso. Dedurre il discriminante dalla
      // classe del contenitore e' costato una voce di backlog sbagliata (04/09):
      // `.btn-container-flow` sta su 4 pagine e il gap 8 su 4 pagine, ma
      // l'intersezione e' 2 — `landing` e `premium` rendono 8 senza quella classe.
      const sa = getComputedStyle(btn[i - 1]), sb = getComputedStyle(btn[i])
      const sc = getComputedStyle(c)
      out.push({
        gap: r2(b.x - (a.x + a.width)),
        span: spanA, n: btn.length,
        cls: btn[i].className,
        clsPrec: btn[i - 1].className,
        contCls: String(c.className || ''),
        // i tre addendi, misurati invece che dedotti
        mrPrec: r2(parseFloat(sa.marginRight)), mlSucc: r2(parseFloat(sb.marginLeft)),
        floatPrec: sa.float, floatSucc: sb.float, dispPrec: sa.display,
        contDisp: sc.display, contGap: sc.gap, contTa: sc.textAlign,
        // il wrapper fra il .btn e il .btn-container, se c'e'
        wrapPrec: wa && wa !== c ? wa.tagName.toLowerCase() + '.' + String(wa.className || '') : null,
        fs: r2(parseFloat(sc.fontSize)),
      })
    }
  }
  return out
}

const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
const righe = [], saltate = []
for (const [nome, path] of pagine) {
  const slug = `__btng_${nome.replace(/[^a-z0-9]/gi, '_')}.html`
  try { execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), path, slug], { cwd: ROOT }) }
  catch (e) { saltate.push(`${nome}: ${e.message}`); continue }
  for (const L of LARG) {
    const pg = await b.newPage({ viewport: { width: L, height: 1000 }, deviceScaleFactor: 1 })
    try {
      await preparaPagina(pg)
      await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 45000 })
      await attendiImmagini(pg)
      for (const r of await pg.evaluate(RACCOGLI)) righe.push({ pagina: nome, larghezza: L, ...r })
    } catch (e) { saltate.push(`${nome}@${L}: ${e.message}`) }
    await pg.close()
  }
}
await b.close(); srv.kill()

const per = {}
for (const r of righe) { const k = String(r.gap); (per[k] = per[k] || []).push(r) }
console.log(`${righe.length} coppie di .btn AFFIANCATI dentro un .btn-container`)
if (saltate.length) console.log(`saltate: ${saltate.length}`)
for (const [g, v] of Object.entries(per).sort((a, c) => c[1].length - a[1].length)) {
  const pg = new Set(v.map(x => x.pagina))
  console.log(`\n  gap ${g}  x${v.length}  ${pg.size} pagine  (span: ${[...new Set(v.map(x => x.span))].join(' | ')})`)
  console.log(`     es. ${v.slice(0, 3).map(x => `${x.pagina}@${x.larghezza}`).join(', ')}`)
}
writeFileSync(join(ROOT, 'scratchpad', 'btn-default', 'gap-kit.json'), JSON.stringify({ righe, saltate }, null, 1))
