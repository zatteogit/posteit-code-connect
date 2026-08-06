// Quali famiglie stanno DENTRO altre famiglie, misurato nel kit renderizzato.
//
// PERCHÉ ESISTE. Deciso il 06/08 che il wrapper responsive si fa «solo dove serve
// davvero» — per le famiglie che finiscono nelle composizioni di pagina, non per
// gli atomi, che stanno già dentro a qualcosa di responsive. La regola serve
// scritta, e scriverla sui NOMI (`.atom/*` è un atomo, `Card/*` è una
// composizione) sarebbe una convenzione: invecchia, e questo repo ha già pagato
// due volte per aver dedotto dal nome invece che dal contenuto.
//
// Si misura. Per ogni pagina di produzione citata da un'ancora si risolvono
// TUTTE le ancore che vi rendono, e si guarda chi contiene chi nel DOM. Una
// famiglia il cui elemento è sempre discendente di un'altra famiglia ancorata è
// un pezzo; una che compare almeno una volta al livello più alto è una
// composizione, e il wrapper lo merita.
//
// USO
//   node tools/gate/annidamento.mjs
import { readFileSync, readdirSync, existsSync, unlinkSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'

const ROOT = new URL('..', import.meta.url).pathname.replace(/\/tools\/$/, '/')
const KIT = join(ROOT, 'kit_posteit_current')
const DUMPS = join(ROOT, 'scratchpad', 'gate')
const PORTA = 8092
const LARGHEZZA = Number((process.argv.find(a => a.startsWith('--larghezza=')) || '').split('=')[1]) || 1200

function trovaChromium() {
  for (const d of readdirSync('/opt/pw-browsers')) {
    for (const c of [join('/opt/pw-browsers', d, 'chrome-linux', 'chrome'), join('/opt/pw-browsers', d, 'chrome-linux', 'headless_shell')]) {
      if (existsSync(c)) return c
    }
  }
  throw new Error('Chromium di Playwright non trovato sotto /opt/pw-browsers')
}
const slug = p => '__gate_' + relative(join(KIT, 'pages'), p).replace(/[/\\]/g, '_').replace(/\.shtml$/, '') + '.html'

const ancore = []
for (const f of readdirSync(DUMPS).filter(x => x.startsWith('figma-') && x.endsWith('.json'))) {
  const d = JSON.parse(readFileSync(join(DUMPS, f), 'utf8'))
  if (!d.campi) continue
  const i = Object.fromEntries(d.campi.map((c, k) => [c, k]))
  for (const r of d.famiglie) if (r[i.sel] && r[i.pagina]) ancore.push({ famiglia: r[i.nome], sel: r[i.sel], pagina: r[i.pagina] })
}
if (!ancore.length) { console.error('Nessuna ancora nei dump.'); process.exit(2) }

// ⚠ UN SELETTORE CONDIVISO VA RISOLTO SOLO SULLA SUA PAGINA. Le quattro
// `abstract/*` emettono tutte `.content.display-pop` e sono distinte dal secondo
// campo dell'ancora — la pagina. Risolvendole ovunque, ognuna "conteneva" tutto
// il resto di ogni pagina, e nel primo giro OGNI pezzo risultava dentro tutte e
// quattro. E' lo stesso errore di quando il vaglio le dichiarava ambigue: il
// selettore da solo non identifica la famiglia, la COPPIA si'.
const quante = new Map()
for (const a of ancore) quante.set(a.sel, (quante.get(a.sel) || 0) + 1)
const ammessa = (a, pagina) => quante.get(a.sel) === 1 || a.pagina === pagina

// Ogni pagina si carica UNA volta e vi si risolvono TUTTE le ancore ammesse, non
// solo quella che l'ha dichiarata: l'annidamento e' una relazione fra famiglie, e
// per vederla servono entrambe le parti sulla stessa pagina.
const pagine = [...new Set(ancore.map(a => a.pagina))]
const fatte = []
for (const p of pagine) {
  const abs = join(KIT, p.replace(/^\//, ''))
  if (!existsSync(abs)) continue
  const out = slug(abs)
  execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), p, out], { cwd: ROOT })
  fatte.push({ sorgente: p, file: out })
}

const { chromium } = await import('playwright-core')
const server = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 700))
const browser = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })

const dentro = new Map()   // famiglia → Set(famiglie che la contengono)
const vista = new Map()    // famiglia → n. pagine in cui rende
const alTop = new Map()    // famiglia → n. volte che rende senza nessuna famiglia sopra
for (const a of ancore) { dentro.set(a.famiglia, new Set()); vista.set(a.famiglia, 0); alTop.set(a.famiglia, 0) }

try {
  const page = await browser.newPage({ viewport: { width: LARGHEZZA, height: 900 } })
  for (const f of fatte) {
    await page.goto(`http://localhost:${PORTA}/${f.file}`, { waitUntil: 'domcontentloaded' })
    const r = await page.evaluate(lista => {
      const reso = n => { const b = n.getBoundingClientRect(); return b.width > 0 && b.height > 0 }
      const trovati = lista.map(a => {
        let nodi = []
        try { nodi = Array.from(document.querySelectorAll(a.sel)).filter(reso) } catch (e) { }
        return { famiglia: a.famiglia, nodi }
      }).filter(x => x.nodi.length)
      const out = []
      for (const x of trovati) {
        // Chi lo contiene: un'altra famiglia ancorata di cui questo e' DISCENDENTE
        // stretto. `contains` e' vero anche per se stesso, quindi si esclude.
        const contenitori = new Set()
        let top = 0
        for (const n of x.nodi) {
          let dentroQualcuno = false
          for (const y of trovati) {
            if (y.famiglia === x.famiglia) continue
            if (y.nodi.some(m => m !== n && m.contains(n))) { contenitori.add(y.famiglia); dentroQualcuno = true }
          }
          if (!dentroQualcuno) top++
        }
        out.push({ famiglia: x.famiglia, contenitori: [...contenitori], resi: x.nodi.length, top })
      }
      return out
    }, ancore.filter(a => ammessa(a, f.sorgente)).map(a => ({ famiglia: a.famiglia, sel: a.sel })))
    for (const x of r) {
      vista.set(x.famiglia, (vista.get(x.famiglia) || 0) + 1)
      alTop.set(x.famiglia, (alTop.get(x.famiglia) || 0) + x.top)
      for (const c of x.contenitori) dentro.get(x.famiglia).add(c)
    }
  }
} finally {
  await browser.close()
  server.kill()
  for (const f of fatte) { const p = join(KIT, f.file); if (existsSync(p)) unlinkSync(p) }
}

// L'asse breakpoint misurato, per incrociarlo: il wrapper serve solo a chi ha
// qualcosa da commutare.
let asse = new Map()
const fs4 = ['375', '768', '992', '1200'].map(w => join(DUMPS, `misure-kit-${w}.json`))
if (fs4.every(existsSync)) {
  const per = new Map()
  const bande = ['xs', 'sm', 'md', 'lg']
  fs4.forEach((f, k) => {
    for (const m of JSON.parse(readFileSync(f, 'utf8')).misure) {
      if (!per.has(m.famiglia)) per.set(m.famiglia, {})
      per.get(m.famiglia)[bande[k]] = m
    }
  })
  const firma = m => m && !m.errore ? JSON.stringify([m.padding, m.raggio, m.bordo, m.bordoColore, m.sfondo,
    m.tipo ? [m.tipo.size, m.tipo.peso, m.tipo.interlinea, m.tipo.colore] : null]) : null
  for (const [nome, p] of per) {
    const v = bande.filter(b => p[b] && !p[b].errore)
    if (v.length < 2 || !v.every(b => p[b].classi === p[v[0]].classi)) continue
    const gr = []
    for (const b of v) { const f = firma(p[b]); if (gr.length && gr[gr.length - 1].f === f) gr[gr.length - 1].b.push(b); else gr.push({ f, b: [b] }) }
    asse.set(nome, gr.map(g => g.b))
  }
}

const righe = []
for (const [famiglia, cont] of dentro) {
  if (!vista.get(famiglia)) continue
  const a = asse.get(famiglia)
  righe.push({
    famiglia,
    composizione: alTop.get(famiglia) > 0,
    contenitori: [...cont],
    top: alTop.get(famiglia),
    scatti: a ? a.length : null,
    varianti: a ? a.map(g => g[0]) : null,   // il nome della variante e' la banda PIU' BASSA del gruppo
  })
}

const conAsse = righe.filter(r => r.scatti && r.scatti > 1)
const comp = conAsse.filter(r => r.composizione)
const pezzi = conAsse.filter(r => !r.composizione)

console.log(`\nANNIDAMENTO NEL KIT — ${righe.length} famiglie ancorate che rendono, larghezza ${LARGHEZZA}\n`)
console.log(`  Una famiglia e' una COMPOSIZIONE se il suo elemento compare almeno una volta senza`)
console.log(`  nessun'altra famiglia ancorata sopra; e' un PEZZO se sta sempre dentro qualcun altro.\n`)
console.log(`  con un asse breakpoint da commutare: ${conAsse.length}`)
console.log(`      composizioni (wrapper SI)  ${comp.length}`)
console.log(`      pezzi        (wrapper NO)  ${pezzi.length}\n`)

console.log(`WRAPPER DA FARE — ${comp.length}\n`)
for (const r of comp.sort((a, b) => a.famiglia.localeCompare(b.famiglia))) {
  console.log(`  ${r.famiglia.padEnd(46)} varianti: ${r.varianti.join(' | ')}`)
}
if (pezzi.length) {
  console.log(`\nPEZZI, niente wrapper — ${pezzi.length}\n`)
  for (const r of pezzi.sort((a, b) => a.famiglia.localeCompare(b.famiglia))) {
    console.log(`  ${r.famiglia.padEnd(46)} varianti: ${r.varianti.join(' | ')}   dentro: ${r.contenitori.join(', ')}`)
  }
}
console.log(`\n  ⚠ La misura vede solo le famiglie ANCORATE: se il contenitore di un pezzo non ha`)
console.log(`    un'ancora, il pezzo risulta "composizione" per assenza di prove. Il numero cresce`)
console.log(`    man mano che le ancore aumentano, e va riletto — non e' stabile.\n`)
