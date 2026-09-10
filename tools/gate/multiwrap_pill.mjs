// LATO KIT: che cosa distingue una fascia a pillola DENTRO un .content-multiwrap
// da una fascia a pillola normale.
//
// PERCHE' ESISTE. `content-pills` deve prendere l'asse `wrap: standalone |
// multiwrap` che la sorella `content-cards` ha gia' (RESIDUI.md §66-a, decisione
// dell'utente del 10/09). Su `content-cards` quell'asse cambia due cose — il
// FONDO e il RITMO — e i valori li ha ereditati da una misura sua. Per la
// pillola quei valori non esistono: il conteggio (13 fasce) dice che il caso
// c'e', non quanto vale.
//
// ⚠ E il fondo NON si puo' cuocere nel componente: nel kit cambia per pagina
// (`bg-cyan` sui concept A, `bg-white` su B, `menu`, `landing`, `premium`).
// Quindi la domanda che questa sonda deve chiudere e' precisa: **quale parte
// della differenza e' del componente e quale del consumatore.**
//
// COSA MISURA, per ogni `.content` che contiene UNA sola `.main-pills`
// (predicato sul TOKEN esatto: `main-pills-wrap` e' il wrapper, e con un confine
// di parola ogni pillola risulta doppia — 102 fasce invece di 81):
//   · se e' `.content-multiwrap` o no
//   · chi dipinge (il .content, il .content-wrap, o nessuno) e con quale colore
//   · il ritmo: padding e margin RESI del .content e del wrap che tiene la pill
//   · lo stacco dai fratelli, cioe' lo spazio che la fascia lascia sopra e sotto
//
// USO:  node tools/gate/multiwrap_pill.mjs [--larghezze=414,768,1024,1334]
//       → scrive scratchpad/gate/multiwrap-pill.json e stampa il riepilogo
import { readdirSync, existsSync, writeFileSync, mkdirSync, rmSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { trovaChromium } from './chromium.mjs'
import { preparaPagina, attendiImmagini } from './eager.mjs'

const ROOT = new URL('../..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const DUMPS = join(ROOT, 'scratchpad', 'gate')
const PORTA = 8311
const arg = (k, d) => (process.argv.find((a) => a.startsWith(`--${k}=`)) || `=${d}`).split('=').slice(1).join('=')
const LARGHEZZE = arg('larghezze', '414,768,1024,1334').split(',').map(Number)

const pagine = []
;(function cammina(dir) {
  for (const n of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, n.name)
    if (n.isDirectory()) cammina(p)
    else if (n.name.endsWith('.shtml') && !n.name.startsWith('ui-elements') && !n.name.startsWith('__'))
      pagine.push('/' + p.slice(KIT.length + 1).replace(/\\/g, '/'))
  }
})(join(KIT, 'pages'))

const slug = (p) => '__mw_' + p.replace(/^\//, '').replace(/[/\\]/g, '_').replace(/\.shtml$/, '') + '.html'

const SONDA = () => {
  const px = (v) => Math.round(parseFloat(v) * 100) / 100 || 0
  const dipinge = (s) => s.backgroundColor !== 'rgba(0, 0, 0, 0)' || s.backgroundImage !== 'none'
  const out = []
  for (const c of document.querySelectorAll('div.content')) {
    const cl = Array.from(c.classList)
    if (!cl.includes('content')) continue
    // il predicato che conta: token esatto
    const pills = Array.from(c.querySelectorAll('div')).filter((d) => d.classList.contains('main-pills'))
    if (pills.length !== 1) continue
    const sc = getComputedStyle(c)
    const rc = c.getBoundingClientRect()
    const wraps = Array.from(c.children).filter((x) => x.classList.contains('content-wrap'))
    const wrapDellaPill = wraps.find((w) => w.contains(pills[0])) || null
    const sw = wrapDellaPill ? getComputedStyle(wrapDellaPill) : null
    const prec = c.previousElementSibling, succ = c.nextElementSibling
    const rp = prec ? prec.getBoundingClientRect() : null
    const rs = succ ? succ.getBoundingClientRect() : null
    out.push({
      classi: cl.join(' '),
      multiwrap: cl.includes('content-multiwrap'),
      h: Math.round(rc.height * 100) / 100,
      nWrap: wraps.length,
      contentDipinge: dipinge(sc),
      contentBg: sc.backgroundColor,
      contentPad: [px(sc.paddingTop), px(sc.paddingBottom)],
      contentMar: [px(sc.marginTop), px(sc.marginBottom)],
      wrapClassi: wrapDellaPill ? Array.from(wrapDellaPill.classList).join(' ') : null,
      wrapDipinge: sw ? dipinge(sw) : null,
      wrapBg: sw ? sw.backgroundColor : null,
      wrapPad: sw ? [px(sw.paddingTop), px(sw.paddingBottom)] : null,
      wrapMar: sw ? [px(sw.marginTop), px(sw.marginBottom)] : null,
      staccoSopra: rp ? Math.round((rc.top - rp.bottom) * 100) / 100 : null,
      staccoSotto: rs ? Math.round((rs.top - rc.bottom) * 100) / 100 : null,
    })
  }
  return out
}

const fatte = []
for (const p of pagine) {
  const out = slug(p)
  try {
    execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), p, out], { cwd: ROOT, stdio: 'ignore' })
    fatte.push({ sorgente: p, file: out })
  } catch (e) {
    console.error('SALTATA (assemblaggio fallito):', p)
  }
}
console.log(`assemblate ${fatte.length}/${pagine.length} pagine`)

const { chromium } = await import('playwright-core')
const server = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise((r) => setTimeout(r, 700))
const browser = await chromium.launch({ executablePath: trovaChromium() })
const misure = []
try {
  for (const larghezza of LARGHEZZE) {
    const ctx = await browser.newContext({ viewport: { width: larghezza, height: 2000 } })
    const pg = await ctx.newPage()
    await preparaPagina(pg)
    for (const f of fatte) {
      await pg.goto(`http://127.0.0.1:${PORTA}/${f.file}`, { waitUntil: 'load' })
      await attendiImmagini(pg)
      for (const x of await pg.evaluate(SONDA)) misure.push({ ...x, pagina: f.sorgente, larghezza })
    }
    await ctx.close()
  }
} finally {
  await browser.close()
  server.kill()
  // ⚠ gli artefatti __*.html restano nel kit e gonfiano ogni conteggio sul markup
  for (const f of fatte) { try { rmSync(join(KIT, f.file)) } catch {} }
}

mkdirSync(DUMPS, { recursive: true })
writeFileSync(join(DUMPS, 'multiwrap-pill.json'), JSON.stringify({ larghezze: LARGHEZZE, misure }, null, 0))

const mw = misure.filter((m) => m.multiwrap)
const st = misure.filter((m) => !m.multiwrap)
console.log(`\nFASCE A PILLOLA SINGOLA — ${misure.length} misure (${mw.length} multiwrap, ${st.length} semplici) su ${LARGHEZZE.length} larghezze\n`)
const riga = (etichetta, gruppo, campo, fn = (x) => JSON.stringify(x)) => {
  const c = new Map()
  for (const m of gruppo) { const k = fn(m[campo]); c.set(k, (c.get(k) || 0) + 1) }
  console.log(`  ${etichetta.padEnd(22)} ${[...c.entries()].sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k}×${v}`).join('  ')}`)
}
for (const [nome, g] of [['MULTIWRAP', mw], ['SEMPLICI', st]]) {
  console.log(` ${nome}`)
  for (const campo of ['nWrap', 'contentDipinge', 'contentBg', 'contentPad', 'contentMar', 'wrapClassi', 'wrapDipinge', 'wrapBg', 'wrapPad', 'wrapMar', 'staccoSopra', 'staccoSotto'])
    riga(campo, g, campo)
  console.log('')
}
