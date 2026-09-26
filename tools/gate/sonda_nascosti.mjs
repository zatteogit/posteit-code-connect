// Censimento dei contenuti NASCOSTI DIETRO UN'INTERAZIONE (direttiva utente 26/09: di ogni
// schermata che nasconde un contenuto per esigenze di layout si fanno la versione chiusa e
// quella aperta). Fuori perimetro, dichiarato: cio' che e' nascosto per BANDA (`hidden-*`,
// media query), che e' una questione di breakpoint e non di stato.
//
//   node tools/gate/sonda_nascosti.mjs [--larghezze=414,1334] [--pagine=home,cerca]
//
// Classi censite, per pagina e larghezza:
//   collapse   bersaglio di un [data-toggle=collapse] / [data-bs-toggle=collapse], chiuso o aperto
//              (accordion se sta in .panel-group / .accordion)
//   clamp      elementi con -webkit-line-clamp che TAGLIANO davvero (scrollHeight > clientHeight)
//   tab        .tab-pane non attivi
//   leggi      link o bottoni «mostra / leggi / vedi (di più|tutto|altro)»
import { readFileSync, writeFileSync, unlinkSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { preparaPagina, attendiImmagini } from './eager.mjs'
import { trovaChromium } from './chromium.mjs'

const ROOT = new URL('../..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const arg = (k, d) => (process.argv.find(a => a.startsWith(`--${k}=`)) || `=${d}`).split('=').slice(1).join('=')
const PORTA = Number(arg('porta', 8319))
const LARG = arg('larghezze', '414,1334').split(',').map(Number)
const SOLO = arg('pagine', '').split(',').filter(Boolean)
const OUT = join(ROOT, 'scratchpad', 'nascosti')
mkdirSync(OUT, { recursive: true })

const pagine = readFileSync(join(ROOT, 'scratchpad', 'pagine.tsv'), 'utf8').trim().split('\n')
  .map(r => r.split('\t')).filter(([n]) => !SOLO.length || SOLO.includes(n))

const RACCOGLI = () => {
  const vis = e => { const r = e.getBoundingClientRect(); const s = getComputedStyle(e); return r.height > 0 && s.display !== 'none' && s.visibility !== 'hidden' }
  const lab = e => (e.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 50)
  const out = { collapse: [], clamp: [], tab: [], leggi: [] }
  // collapse: un bersaglio conta una volta sola, anche se ha piu' toggle
  const visti = new Set()
  for (const t of document.querySelectorAll('[data-toggle="collapse"],[data-bs-toggle="collapse"]')) {
    if (!vis(t)) continue
    const sel = t.getAttribute('data-target') || t.getAttribute('data-bs-target') || t.getAttribute('href')
    let bers = null; try { bers = sel && sel.startsWith('#') ? document.querySelector(sel) : null } catch (e) {}
    if (!bers || visti.has(bers)) continue
    visti.add(bers)
    const aperto = bers.classList.contains('in') || bers.classList.contains('show')
    const acc = !!t.closest('.panel-group, .accordion')
    out.collapse.push({ tipo: acc ? 'accordion' : 'collapse', aperto, toggle: lab(t) })
  }
  for (const e of document.querySelectorAll('*')) {
    const s = getComputedStyle(e)
    const lc = s.webkitLineClamp || s.getPropertyValue('-webkit-line-clamp')
    if (lc && lc !== 'none' && vis(e) && e.scrollHeight > e.clientHeight + 1)
      out.clamp.push({ righe: lc, cls: String(e.className).slice(0, 60), testo: lab(e) })
  }
  for (const p of document.querySelectorAll('.tab-pane')) if (!p.classList.contains('active')) out.tab.push({ id: p.id })
  for (const a of document.querySelectorAll('a, button')) {
    if (!vis(a)) continue
    const t = lab(a)
    if (/^(mostra|leggi|vedi|scopri) (di pi[uù]|tutt[oie]|altr[oie]|meno)/i.test(t)) out.leggi.push({ testo: t, cls: String(a.className).slice(0, 60) })
  }
  return out
}

const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
const ris = {}, saltate = [], artefatti = []
try {
  for (const [nome, path] of pagine) {
    const slug = `__nasc_${nome.replace(/[^a-z0-9]/gi, '_')}.html`
    try { execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), path, slug], { cwd: ROOT }) }
    catch (e) { saltate.push(`${nome}: ssi`); continue }
    artefatti.push(join(KIT, slug))
    for (const L of LARG) {
      const pg = await b.newPage({ viewport: { width: L, height: 1000 } })
      try {
        await preparaPagina(pg)
        await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 45000 })
        await attendiImmagini(pg); await pg.waitForTimeout(150)
        ;(ris[nome] = ris[nome] || {})[L] = await pg.evaluate(RACCOGLI)
      } catch (e) { saltate.push(`${nome}@${L}: ${e.message.slice(0, 80)}`) }
      await pg.close()
    }
  }
} finally { await b.close(); srv.kill(); for (const f of artefatti) { try { unlinkSync(f) } catch (e) {} } }
writeFileSync(join(OUT, 'censimento.json'), JSON.stringify({ larghezze: LARG, pagine: pagine.length, saltate, ris }, null, 1))
const riga = []
for (const [p, per] of Object.entries(ris)) {
  const c = LARG.map(L => { const r = per[L]; if (!r) return '—'
    const acc = r.collapse.filter(x => x.tipo === 'accordion'), col = r.collapse.filter(x => x.tipo === 'collapse')
    return `acc ${acc.filter(x => !x.aperto).length}c/${acc.filter(x => x.aperto).length}a · col ${col.filter(x => !x.aperto).length}c/${col.filter(x => x.aperto).length}a · clamp ${r.clamp.length} · tab ${r.tab.length} · leggi ${r.leggi.length}` })
  if (c.some(x => !/acc 0c\/0a · col 0c\/0a · clamp 0 · tab 0 · leggi 0/.test(x))) riga.push(p + '\t' + c.join('\t'))
}
console.log('pagine ' + Object.keys(ris).length + '/' + pagine.length + ', con contenuto nascosto: ' + riga.length + (saltate.length ? '  ⚠ saltate: ' + saltate.join('; ') : ''))
console.log(riga.join('\n'))
