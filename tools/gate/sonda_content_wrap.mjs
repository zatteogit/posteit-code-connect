// Misura, dal DOM renderizzato, la GEOMETRIA VERTICALE dei blocchi `.content` di una
// pagina: che cosa porta il `.content`, che cosa il `.content-wrap`, che cosa il
// `.container`, e quali stacchi separano le righe dentro il container.
//
// PERCHE' ESISTE (12/09, RESIDUI §72y-bis). La fusione `.content` + `.content-wrap`
// sposta le righe dal container interno allo slot del blocco, e **butta via tutto cio'
// che stava sui due livelli in mezzo**. Sulla parte 0 sono spariti 244px su quattro
// schermate: `posteid` −100, `index · MyPoste` −88, `profilo` −24, `scheda-default` −32.
// Il censimento diceva «184 su 186 hanno UN content-wrap», e da li' sembrava che i due
// livelli fossero ridondanti: non lo sono, perche' i CONSUMATORI li usano tutti e due —
// padding-top 32, padding-bottom 24, gap 24, e su `posteid` un FONDO.
//
// ⚠ E il fondo e' il caso che la fusione non puo' assorbire. Il `.content` porta il
// proprio `margin-bottom` modellato in Figma come `padding-bottom` (lecito «perche'
// questo box non dipinge»): fuso con chi dipinge, il fondo si prende anche il margine.
// E' la ragione misurata per cui serve un asse invece di un componente solo.
//
// COSA MISURA, e perche' proprio questo:
//  · `.content`      → margin-bottom (in Figma e' il padding-bottom del blocco)
//  · `.content-wrap` → padding sui quattro lati e background-color (il livello che dipinge)
//  · `.container`    → padding-top e padding-bottom (in Figma lo slot `container`)
//  · le RIGHE dentro il container → margin-top/bottom di ognuna, che in CSS collassano
//    fra loro e in auto-layout si sommano: si registrano separati, e lo stacco RESO si
//    legge dalla differenza fra i `getBoundingClientRect` di due righe adiacenti, che e'
//    l'unico numero che non dipende da come si modella.
//
// ⚠ Si misura il DOM, non il CSS: `getComputedStyle` su una regola commentata non
// risponde, e una classe che il markup non porta non esiste. E si misura DOPO
// `preparaPagina`, che toglie il `loading=lazy`: un `<img>` mai portato in viewport
// restituisce comunque un numero, e sarebbe zero.
//
// USO
//   node tools/gate/sonda_content_wrap.mjs --larghezza=414 [--pagine=posteid,profilo]
//     → scrive `scratchpad/gate/content-wrap-<larghezza>.json` e stampa una tabella
import { existsSync, writeFileSync, unlinkSync, mkdirSync } from 'node:fs'
import { join, relative } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { trovaChromium } from './chromium.mjs'
import { preparaPagina } from './eager.mjs'

const ROOT = new URL('..', import.meta.url).pathname.replace(/\/tools\/$/, '/')
const KIT = join(ROOT, 'kit_posteit_current')
const DUMPS = join(ROOT, 'scratchpad', 'gate')
const PORTA = 8097
const arg = n => (process.argv.find(a => a.startsWith('--' + n + '=')) || '').split('=')[1]
const LARGHEZZA = Number(arg('larghezza')) || 414

// Le quattro schermate che la migrazione della parte 0 ha accorciato, piu' la loro
// chiave nel ciclo: lo SLUG non e' il nome del file, e la mappa va scritta a mano.
const PAGINE = [
  { slug: 'posteid', file: 'pages/posteit-area/iniziative/posteid/posteid.shtml' },
  { slug: 'index · MyPoste (area clienti)', file: 'pages/posteit-area/private/myposte/index.shtml' },
  { slug: 'profilo · Il tuo profilo', file: 'pages/posteit-area/private/myposte/profilo.shtml' },
  { slug: 'scheda-default · Scheda prodotto', file: 'pages/posteit/scheda-default.shtml' },
]
const filtro = arg('pagine') ? arg('pagine').split(',') : null
const scelte = filtro ? PAGINE.filter(p => filtro.some(f => p.slug.includes(f))) : PAGINE

const SONDA = () => {
  const px = v => Math.round((parseFloat(v) || 0) * 100) / 100
  const box = n => { const b = n.getBoundingClientRect(); return [Math.round(b.top * 100) / 100, Math.round(b.height * 100) / 100] }
  const main = document.querySelector('main') || document.body
  // I blocchi di primo livello: i `.content` che stanno dentro `main`, in ordine di
  // documento. ⚠ Si escludono i `.content-multiwrap`, che hanno un componente proprio
  // e nel kit contengono PIU' `.content-wrap` — sono l'altra meta' del censimento.
  const blocchi = Array.from(main.querySelectorAll('.content'))
    .filter(c => !c.classList.contains('content-multiwrap') && !c.closest('.content-multiwrap'))
  return blocchi.map((c, i) => {
    const sc = getComputedStyle(c)
    const wrap = c.querySelector(':scope > .content-wrap')
    const sw = wrap ? getComputedStyle(wrap) : null
    const cont = wrap ? wrap.querySelector(':scope > .container') : null
    const st = cont ? getComputedStyle(cont) : null
    const righe = cont ? Array.from(cont.children).filter(r => { const b = r.getBoundingClientRect(); return b.height > 0 }) : []
    return {
      i,
      classi: (c.getAttribute('class') || '').trim(),
      content: { box: box(c), marginBottom: px(sc.marginBottom), sfondo: sc.backgroundColor },
      wrap: wrap ? {
        box: box(wrap),
        padding: ['Top', 'Right', 'Bottom', 'Left'].map(l => px(sw['padding' + l])),
        sfondo: sw.backgroundColor,
        dipinge: sw.backgroundColor !== 'rgba(0, 0, 0, 0)' && sw.backgroundColor !== 'transparent',
        classi: (wrap.getAttribute('class') || '').trim(),
      } : null,
      container: cont ? {
        box: box(cont),
        padding: ['Top', 'Right', 'Bottom', 'Left'].map(l => px(st['padding' + l])),
        rowGap: st.rowGap === 'normal' ? 0 : px(st.rowGap),
      } : null,
      righe: righe.map(r => {
        const s = getComputedStyle(r)
        return { tag: r.tagName.toLowerCase(), classi: (r.getAttribute('class') || '').trim(), box: box(r), mT: px(s.marginTop), mB: px(s.marginBottom) }
      }),
      // Lo STACCO RESO fra righe adiacenti: non dipende da chi lo porta (margine di
      // sopra, margine di sotto, gap), quindi e' il numero da riprodurre in Figma.
      stacchi: righe.slice(1).map((r, k) => {
        const p = righe[k].getBoundingClientRect(), q = r.getBoundingClientRect()
        return Math.round((q.top - p.bottom) * 100) / 100
      }),
    }
  })
}

const nomeOut = f => '__cw_' + f.replace(/[/\\]/g, '_').replace(/\.shtml$/, '') + '.html'
const fatte = []
for (const p of scelte) {
  const out = nomeOut(p.file)
  execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), '/' + p.file, out], { cwd: ROOT })
  fatte.push({ ...p, out })
}

const { chromium } = await import('playwright-core')
const server = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 700))
const browser = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
const misure = []
try {
  const pg = await browser.newPage({ viewport: { width: LARGHEZZA, height: 900 } })
  await preparaPagina(pg)
  for (const f of fatte) {
    await pg.goto(`http://localhost:${PORTA}/${f.out}`, { waitUntil: 'load' })
    await pg.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
    await pg.waitForTimeout(400)
    await pg.evaluate(() => window.scrollTo(0, 0))
    misure.push({ slug: f.slug, file: f.file, blocchi: await pg.evaluate(SONDA) })
  }
} finally {
  await browser.close()
  server.kill()
  // ⚠ Gli artefatti `__*.html` restano nel kit e gonfiano ogni conteggio sul markup:
  // si ripuliscono sempre, in un `finally`.
  for (const f of fatte) { const p = join(KIT, f.out); if (existsSync(p)) unlinkSync(p) }
}

if (!existsSync(DUMPS)) mkdirSync(DUMPS, { recursive: true })
const fuori = join(DUMPS, `content-wrap-${LARGHEZZA}.json`)
writeFileSync(fuori, JSON.stringify({ larghezza: LARGHEZZA, misure }, null, 1))

console.log(`\nGEOMETRIA VERTICALE DEI BLOCCHI .content — larghezza ${LARGHEZZA}\n`)
for (const m of misure) {
  console.log(`\n${m.slug}   (${m.blocchi.length} blocchi)`)
  for (const b of m.blocchi) {
    const w = b.wrap, c = b.container
    const marca = w && w.dipinge ? ' ◼ DIPINGE ' + w.sfondo : ''
    console.log(
      `  #${String(b.i).padStart(2)}  h=${String(b.content.box[1]).padStart(9)}` +
      `  mB=${String(b.content.marginBottom).padStart(4)}` +
      `  wrapPad=${w ? w.padding.join('/') : '—'}` +
      `  contPad=${c ? c.padding[0] + '/' + c.padding[2] : '—'}` +
      `  stacchi=[${b.stacchi.join(', ')}]${marca}`)
  }
}
console.log(`\n  scritto in ${relative(ROOT, fuori)}\n`)
