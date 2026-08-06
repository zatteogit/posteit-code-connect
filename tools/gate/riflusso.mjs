// IL RIFLUSSO INTERNO: una composizione può cambiare completamente fra due
// breakpoint senza che nessuna proprietà del suo elemento radice si muova.
//
// PERCHÉ ESISTE. `scatti.mjs` misura padding, raggio, bordo, colori, tipografia
// e (da oggi) la scatola dell'elemento ANCORATO, e da lì propone di togliere gli
// assi breakpoint inerti. Su un controllo la misura è completa. Su un footer non
// lo è nemmeno lontanamente: le colonne passano da quattro affiancate a una
// impilata e il `<footer>` resta largo quanto il container, alto quanto il suo
// contenuto, senza padding né bordi diversi. La firma non si muove di un bit e
// il verdetto che ne esce — «asse di troppo, cancellalo» — è il più sbagliato
// possibile, perché cancella l'unica cosa che quella famiglia ha da dire.
//
// Lo strumento lo dichiarava già («una famiglia può cambiare dentro — riflusso,
// posizione dell'immagine, colonne — senza che nessuna di queste si muova»), il
// che è peggio, non meglio: il limite era scritto e la lista veniva letta lo
// stesso come una lista di cancellazioni.
//
// CHE COSA SI MISURA. L'impaginazione dei DISCENDENTI resi, normalizzata sulla
// larghezza del contenitore così che la fluidità non conti come cambiamento:
//   · il numero di RIGHE — discendenti raggruppati per coordinata y. Da quattro
//     righe a una è il riflusso in forma pura, ed è ciò che il CSS a colonne fa;
//   · la larghezza frazionaria di ogni figlio (1/1, 1/2, 1/4…), arrotondata,
//     che è come Bootstrap scrive le colonne;
//   · quanti discendenti sono resi — `hidden-xs`/`visible-xs` fanno comparire e
//     sparire pezzi interi, e un pezzo che compare è un cambiamento.
//
// USO
//   node tools/gate/riflusso.mjs [nome-famiglia …]      (senza argomenti: tutte le ancorate)
import { readFileSync, readdirSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'

const ROOT = new URL('..', import.meta.url).pathname.replace(/\/tools\/$/, '/')
const KIT = join(ROOT, 'kit_posteit_current')
const DUMPS = join(ROOT, 'scratchpad', 'gate')
const PORTA = 8098
const BANDE = [['xs', 375], ['sm', 768], ['md', 992], ['lg', 1200]]
// ⚠ LA PROFONDITÀ È UN PARAMETRO DEL RISULTATO, non un dettaglio. Con due livelli
// `Footer` risultava a impaginazione FERMA: le sue colonne stanno al terzo, e la
// sonda non le vedeva. Un «non cambia» ottenuto senza guardare dove il
// cambiamento vive non e' una prova — e' la stessa forma dell'errore che questo
// file esiste per correggere, un livello piu' in la'.
// Il default e' il valore a cui la misura CONVERGE, non un numero comodo: con 2
// livelli rifluiva 1 famiglia su 10, con 4 ne rifluivano 2, con 7 quattro — e
// da 7 a 12 la risposta non si muove piu'. `Footer` cambia impaginazione al
// SETTIMO livello, ed era la famiglia con 169 istanze vive che stavo per
// dichiarare «asse di troppo».
const PROF = Number((process.argv.find(a => a.startsWith('--prof=')) || '').split('=')[1]) || 12

const filtro = process.argv.slice(2).filter(a => !a.startsWith('--'))

function trovaChromium() {
  for (const d of readdirSync('/opt/pw-browsers')) {
    for (const c of [join('/opt/pw-browsers', d, 'chrome-linux', 'chrome'), join('/opt/pw-browsers', d, 'chrome-linux', 'headless_shell')]) {
      if (existsSync(c)) return c
    }
  }
  throw new Error('Chromium di Playwright non trovato sotto /opt/pw-browsers')
}

const ancore = []
for (const f of readdirSync(DUMPS).filter(x => x.startsWith('figma-') && x.endsWith('.json'))) {
  const d = JSON.parse(readFileSync(join(DUMPS, f), 'utf8'))
  if (!d.campi) continue
  const i = Object.fromEntries(d.campi.map((c, k) => [c, k]))
  for (const r of d.famiglie) {
    if (!r[i.sel] || !r[i.pagina]) continue
    if (filtro.length && !filtro.includes(r[i.nome])) continue
    ancore.push({ nome: r[i.nome], sel: r[i.sel], pagina: r[i.pagina] })
  }
}
if (!ancore.length) { console.error('nessuna famiglia ancorata corrisponde'); process.exit(2) }

const SONDA = ({ sel, prof }) => {
  const n = Array.from(document.querySelectorAll(sel)).find(x => {
    const b = x.getBoundingClientRect(); return b.width > 0 && b.height > 0
  })
  if (!n) return { errore: 'nessun elemento reso' }
  const base = n.getBoundingClientRect()
  if (!base.width) return { errore: 'larghezza nulla' }
  // Si guardano i discendenti RESI fino a due livelli: il primo livello di una
  // composizione Bootstrap e' spesso un solo `.row` di involucro, e fermarsi li'
  // farebbe vedere «una riga» a tutte le larghezze — cioe' nessun riflusso, su
  // qualunque cosa.
  const figli = []
  const giro = (p, liv) => {
    for (const c of p.children) {
      const b = c.getBoundingClientRect()
      if (b.width > 0 && b.height > 0) figli.push({ b, liv })
      if (liv < prof) giro(c, liv + 1)
    }
  }
  giro(n, 1)
  if (!figli.length) return { righe: 0, colonne: '', resi: 0 }
  // Le righe: coordinate y raggruppate a 4px di tolleranza. La tolleranza serve
  // perche' due colonne affiancate non partono mai dallo stesso pixel esatto
  // quando hanno bordi o margini diversi.
  const perLivello = {}
  for (const f of figli) (perLivello[f.liv] ||= []).push(f)
  const desc = [], forma = [], taglie = []
  for (const liv of Object.keys(perLivello).sort()) {
    const g = perLivello[liv]
    const ys = []
    for (const f of g.slice().sort((a, b) => a.b.top - b.b.top)) {
      const r = ys.find(y => Math.abs(y - f.b.top) <= 4)
      if (r === undefined) ys.push(f.b.top)
    }
    const frazioni = g.map(f => {
      const q = f.b.width / base.width
      // 1/1, 1/2, 1/3, 1/4, 1/6, 1/12: il vocabolario di una griglia a 12
      const d = [1, 2, 3, 4, 6, 12].map(k => [k, Math.abs(q - 1 / k)]).sort((a, b) => a[1] - b[1])[0]
      return d[1] < 0.06 ? '1/' + d[0] : Math.round(q * 100) + '%'
    })
    desc.push(`L${liv}:${ys.length}righe[${frazioni.join(' ')}]`)
    forma.push(`L${liv}:${ys.length}`)
    for (const f of g) taglie.push([Number(liv), Math.round(f.b.width * 100) / 100, Math.round(f.b.width / base.width * 1000) / 1000])
  }
  return { righe: desc.join('  '), forma: forma.join(' '), resi: figli.length, taglie }
}

const perPagina = new Map()
for (const a of ancore) { if (!perPagina.has(a.pagina)) perPagina.set(a.pagina, []); perPagina.get(a.pagina).push(a) }

const fatte = []
for (const p of perPagina.keys()) {
  const abs = join(KIT, p.replace(/^\//, ''))
  if (!existsSync(abs)) { console.error(`pagina inesistente: ${p}`); continue }
  const out = '__gate_rifl_' + p.replace(/[^a-z0-9]+/gi, '_') + '.html'
  execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), p, out], { cwd: ROOT })
  fatte.push({ sorgente: p, file: out })
}

const { chromium } = await import('playwright-core')
const server = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 700))
const browser = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
const misure = new Map()
try {
  for (const [banda, L] of BANDE) {
    const page = await browser.newPage({ viewport: { width: L, height: 900 } })
    for (const f of fatte) {
      await page.goto(`http://localhost:${PORTA}/${f.file}`, { waitUntil: 'networkidle' })
      for (const a of perPagina.get(f.sorgente)) {
        const m = await page.evaluate(SONDA, { sel: a.sel, prof: PROF })
        if (!misure.has(a.nome)) misure.set(a.nome, {})
        misure.get(a.nome)[banda] = m
      }
    }
    await page.close()
  }
} finally { await browser.close(); server.kill() }

const rifluisce = [], fermi = [], rotti = []
for (const [nome, per] of misure) {
  const v = BANDE.map(([b]) => per[b]).filter(m => m && !m.errore)
  if (v.length < 2) { rotti.push([nome, (per.xs && per.xs.errore) || 'reso a meno di due larghezze']); continue }
  // ⚠ LA FRAZIONE CAMBIA ANCHE SENZA RIFLUSSO. Un figlio di larghezza INTRINSECA
  // dentro un genitore FLUIDO occupa una quota che cala man mano che il genitore
  // cresce: l'icona di `box-message` sta a 82% del testo a xs e a 90% a lg senza
  // che si sia mosso niente. Presa come prova, quella variazione dichiarava
  // «riflusso» su quattro famiglie su sei — lo stesso errore che avevo appena
  // corretto in `scatti.mjs`, commesso di nuovo un livello piu' sotto, perche'
  // una proprieta' che discrimina in un regime e' rumore nell'altro.
  //
  // Il segnale che regge e' il NUMERO DI RIGHE (piu' quanti discendenti sono
  // resi): quattro colonne che diventano una si vedono li' e da nessun'altra
  // parte, e non c'e' fluidita' che possa produrlo.
  const gruppi = []
  for (let i = 0; i < BANDE.length; i++) {
    const m = per[BANDE[i][0]]; if (!m || m.errore) continue
    const k = m.forma + '|' + m.resi
    if (gruppi.length && gruppi[gruppi.length - 1].k === k) gruppi[gruppi.length - 1].b.push(BANDE[i][0])
    else gruppi.push({ k, b: [BANDE[i][0]], dett: m.righe })
  }
  // ⚠ IL SECONDO SEGNALE, e serve perche' il primo ha un punto cieco preciso.
  // La frazione e' normalizzata sul genitore: se il genitore e' fluido — e
  // `.hero-h-scroll-controls .controls-wrap` e' largo quanto il viewport e alto
  // ZERO — un figlio che passa da 16px a 46px puo' restare a 1/12 di un genitore
  // che nel frattempo e' cresciuto altrettanto. L'impaginazione risulta ferma e
  // il componente e' cambiato del tutto.
  //
  // Le due letture sono ambigue una per volta e non lo sono insieme:
  //   frazione ferma, assoluta cambia   → figlio FLUIDO, segue il genitore;
  //   frazione cambia, assoluta ferma   → figlio INTRINSECO in genitore fluido;
  //   cambiano ENTRAMBE                 → il figlio cambia taglia davvero.
  const bandePresenti = BANDE.map(([b]) => b).filter(b => per[b] && !per[b].errore)
  const t0 = per[bandePresenti[0]].taglie || []
  const cambiaTaglia = []
  if (bandePresenti.every(b => (per[b].taglie || []).length === t0.length)) {
    for (let k = 0; k < t0.length; k++) {
      const w = bandePresenti.map(b => per[b].taglie[k][1])
      const q = bandePresenti.map(b => per[b].taglie[k][2])
      const varia = a => new Set(a.map(x => Math.round(x * 100))).size > 1
      if (varia(w) && varia(q)) cambiaTaglia.push({ liv: t0[k][0], w, q })
    }
  }
  const asse = gruppi.map(g => g.b.join('-')).join(' | ')
  if (gruppi.length > 1) rifluisce.push([nome, asse, gruppi])
  else if (cambiaTaglia.length) {
    // La partizione la detta la larghezza assoluta dei figli che cambiano.
    // ⚠ E IL TAGLIO SI FA CON LE STESSE DUE LETTURE, non con la sola assoluta.
    // Raggruppando per larghezza assoluta, `list/file/item` — un figlio fluido
    // che passa da 88% a tutta la riga fra xs e sm — usciva `xs | sm | md | lg`,
    // cioe' quattro varianti, che e' esattamente il verdetto che questo giro di
    // lavoro esiste per evitare. Due bande adiacenti stanno nello stesso gruppo
    // se il CSS non e' cambiato, e il CSS non e' cambiato quando il figlio ha la
    // STESSA larghezza assoluta (regola intrinseca) OPPURE la STESSA frazione
    // (regola fluida). Serve la disgiunzione: nessuna delle due, da sola,
    // distingue «regola nuova» da «stessa regola, contenitore diverso».
    const eq = (x, y) => Math.round(x * 100) === Math.round(y * 100)
    // Il TERZO regime: fluido con un RIENTRO COSTANTE. `.list-file-excel` sta a
    // (larghezza del genitore − k) a tutte le bande da sm in su: la larghezza
    // assoluta cambia, e la frazione (W−k)/W deriva piano — 0,96 · 0,98 · 0,99 —
    // abbastanza da non essere «uguale» e troppo poco da essere una regola nuova.
    // Preso senza questo caso, l'elemento usciva `xs | sm | md | lg`, cioe'
    // quattro varianti proposte da una misura, che e' il contrario dello scopo.
    // Lo scarto genitore−figlio si ricava da w/q e lo distingue in un colpo.
    const scarto = (c, j) => c.q[j] ? c.w[j] / c.q[j] - c.w[j] : NaN
    const g2 = []
    for (let j = 0; j < bandePresenti.length; j++) {
      const b = bandePresenti[j]
      const dett = 'figli che cambiano taglia: ' + cambiaTaglia.map(c => 'L' + c.liv + '=' + c.w[j]).join(' ')
      const stessaRegola = j > 0 && cambiaTaglia.every(c =>
        eq(c.w[j], c.w[j - 1]) || eq(c.q[j], c.q[j - 1]) || Math.abs(scarto(c, j) - scarto(c, j - 1)) <= 1)
      if (g2.length && stessaRegola) g2[g2.length - 1].b.push(b)
      else g2.push({ k: dett, b: [b], dett })
    }
    // Se lo scarto e le due letture riconducono tutto a una regola sola, il
    // figlio cambiava taglia SEGUENDO il contenitore: nessun riflusso.
    if (g2.length > 1) rifluisce.push([nome, g2.map(g => g.b.join('-')).join(' | '), g2])
    else fermi.push([nome, 'xs-sm-md-lg', v[0].righe])
  }
  else fermi.push([nome, asse, v[0].righe])
}

console.log(`\nRIFLUSSO INTERNO — ${misure.size} famiglie ancorate, quattro larghezze, ${PROF} livelli di discendenza\n`)
console.log(`  Si misura l'impaginazione dei DISCENDENTI (righe, frazioni di colonna, quanti`)
console.log(`  sono resi), non le proprieta' dell'elemento radice: e' la meta' che manca a`)
console.log(`  \`scatti.mjs\` e l'unica che vede una composizione cambiare forma.\n`)
console.log(`  rifluiscono                ${rifluisce.length}   ← l'asse breakpoint e' GIUSTIFICATO`)
console.log(`  impaginazione ferma        ${fermi.length}`)
if (rotti.length) console.log(`  non misurabili             ${rotti.length}`)

if (rifluisce.length) {
  console.log(`\nRIFLUISCONO — ${rifluisce.length}\n`)
  for (const [nome, asse, gruppi] of rifluisce.sort((a, b) => a[0].localeCompare(b[0]))) {
    console.log(`  ${nome}   →   ${asse}`)
    for (const g of gruppi) console.log(`      ${g.b.join('-').padEnd(12)} ${g.dett}${g.k.includes('|') ? '   resi=' + g.k.split('|')[1] : ''}`)
    console.log('')
  }
}
if (fermi.length) {
  console.log(`IMPAGINAZIONE FERMA — ${fermi.length}\n`)
  for (const [nome, , dett] of fermi.sort((a, b) => a[0].localeCompare(b[0]))) console.log(`  ${nome.padEnd(30)} ${dett}`)
}
if (rotti.length) {
  console.log(`\nNON MISURABILI — ${rotti.length}\n`)
  for (const [nome, p] of rotti) console.log(`  ${nome.padEnd(46)} ${p}`)
}
console.log(`\n  ⚠ LIMITE. «Impaginazione ferma» non e' «identico»: due bande possono avere le`)
console.log(`    stesse righe e le stesse frazioni con dentro testi, immagini o icone diverse.`)
console.log(`    Serve a ESCLUDERE un riflusso, non a certificare l'uguaglianza.\n`)
