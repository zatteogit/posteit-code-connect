// Confronta la geometria Figma con quella del kit RENDERIZZATO, famiglia per famiglia.
//
// PERCHÉ ESISTE. Le ancore erano il mezzo: contare quante famiglie sono
// CONFRONTABILI non è confrontarle. Questo file chiude il ciclo — prende
// `misure-kit-<larghezza>.json` (lato kit, da `misura_kit.mjs`) e i
// `geometria-<page>.json` (lato Figma, da `dump_geometria.js`) e dice dove i due
// non coincidono.
//
// USO
//   node tools/gate/misura_kit.mjs --larghezza=1200
//   …poi i dump di geometria, una chiamata `use_figma` per page…
//   node tools/gate/confronta.mjs [--larghezza=1200] [--tutto]
//
// ─────────────────────────────────────────────────────────────────────────────
// LE NORMALIZZAZIONI SONO IL CONTENUTO DI QUESTO FILE.
//
// Un confronto grezzo fra due sistemi che disegnano in modo diverso produce
// differenze vere e differenze finte nella stessa lista, e la lista non serve
// più a niente. Ognuna delle regole qui sotto è una misura già fatta in questo
// repo, non una comodità:
//
// 1. RAGGIO, si confronta l'EFFETTIVO. Figma scrive 999 dove il kit scrive 30, e
//    su una pillola alta 36 rendono **lo stesso**: entrambi vengono tagliati a
//    metà altezza. Era una voce di backlog («4 varianti su 16 hanno raggio 999
//    dove il kit dà 10») e la sua risoluzione è proprio questa. Si confronta
//    `min(dichiarato, altezza/2)`.
// 2. LA SCATOLA, non la radice. Su Action **tutte e dieci** le famiglie hanno la
//    radice trasparente: `button/default/on-light` è un frame 130×52 vuoto, e il
//    rettangolo col raggio è `wrap`, 128×50, un livello sotto. L'ancora punta a
//    `.btn`, che nel kit *è* la scatola dipinta: si confronta quella.
// 3. LO STROKE `OUTSIDE` STA FUORI DAL BOX. Il kit ha `border-box` globale
//    (bootstrap.css:1070), quindi il bordo è DENTRO la misura; in Figma un bordo
//    `OUTSIDE` da 1 aggiunge 2 alla larghezza. È già costato due pomelli larghi
//    22 invece di 20. Alla scatola `OUTSIDE` si somma il doppio dello spessore
//    prima di confrontarla col box del kit.
// 4. LA LARGHEZZA NON SI CONFRONTA. Nel kit è quasi sempre quella del
//    `.container` — una proprietà della pagina, non del componente. L'ALTEZZA sì,
//    ma solo dove il CSS la fissa.
// 5. IL PADDING SI CONFRONTA SOLO SE CAMBIA LA SCATOLA. `link/default` in Figma
//    ha padding 0 e nel kit 2/0/2/0, e rendono entrambi alto 24: il padding sta
//    dentro l'interlinea. Una differenza di padding a parità di altezza è una
//    differenza di MODELLO, e va detta come tale — non come difetto di resa.
// ─────────────────────────────────────────────────────────────────────────────
import { readFileSync, readdirSync, existsSync } from 'node:fs'
import { join } from 'node:path'

const ROOT = new URL('..', import.meta.url).pathname.replace(/\/tools\/$/, '/')
const DUMPS = join(ROOT, 'scratchpad', 'gate')
const LARGHEZZA = Number((process.argv.find(a => a.startsWith('--larghezza=')) || '').split('=')[1]) || 1200
const TUTTO = process.argv.includes('--tutto')

const fk = join(DUMPS, `misure-kit-${LARGHEZZA}.json`)
if (!existsSync(fk)) { console.error(`Manca ${fk}: esegui prima tools/gate/misura_kit.mjs --larghezza=${LARGHEZZA}`); process.exit(2) }
const kit = new Map(JSON.parse(readFileSync(fk, 'utf8')).misure.map(m => [m.famiglia, m]))

const figma = new Map()
for (const f of readdirSync(DUMPS).filter(x => x.startsWith('geometria-') && x.endsWith('.json'))) {
  const d = JSON.parse(readFileSync(join(DUMPS, f), 'utf8'))
  if (!d.campi) { console.error(`${f}: senza intestazione \`campi\` — non è un dump di geometria`); continue }
  const i = Object.fromEntries(d.campi.map((c, k) => [c, k]))
  const iS = Object.fromEntries((d.campiScatola || []).map((c, k) => [c, k]))
  for (const rec of d.famiglie) {
    const [nome, id, tipo, gruppi] = rec
    if (!Array.isArray(gruppi)) continue
    figma.set(nome, { page: d.page, id, tipo, i, iS, gruppi })
  }
}
if (!figma.size) { console.error('Nessun dump di geometria in scratchpad/gate/geometria-*.json'); process.exit(2) }

const num = v => (typeof v === 'number' ? v : null)
const eqNum = (a, b, t = 1) => a === null || b === null ? null : Math.abs(a - b) <= t
// Il raggio EFFETTIVO: nessun angolo può superare metà del lato corto.
const raggioEff = (r, h) => r === null || h === null ? null : Math.min(r, h / 2)
const arr4 = a => (Array.isArray(a) ? a : [null, null, null, null])
// `rgba(0,0,0,0)` e «nessun fill» sono la stessa cosa: trasparente.
const trasparente = c => !c || c === 'rgba(0, 0, 0, 0)' || c === 'transparent'
const eqColore = (a, b) => (trasparente(a) && trasparente(b)) ? true : (!a || !b ? null : a === b)

const righe = []
const perFamiglia = []
for (const [nome, g] of figma) {
  const k = kit.get(nome)
  if (!k || k.errore) { righe.push({ nome, page: g.page, saltata: k ? k.errore : 'nessuna misura kit' }); continue }

  for (const gr of g.gruppi) {
    const v = Object.fromEntries(g.i.map ? [] : [])
    const get = c => gr[g.i[c]]
    const scatola = get('scatolaDipinta')
    const prof = get('profonditaDipinta')
    const sc = c => (scatola ? scatola[g.iS[c]] : null)

    // ⚠ UNA SCATOLA DIPINTA PIÙ PICCOLA DELLA RADICE NON È LA SCATOLA: È DECORAZIONE.
    // La ricerca in ampiezza del dump scende finché non trova un nodo con un
    // fill o uno stroke — e su un componente che NON ha sfondo, come un link,
    // il primo che trova è l'icona: `link/default` risultava avere una scatola
    // blu alta 14,38 a profondità 3, e il confronto la metteva contro un `.btn`
    // alto 24 e trasparente. Al primo giro 116 gruppi su 117 avevano
    // «differenze», che è il numero con cui uno strumento rotto si annuncia.
    //
    // La scatola cercata è la STESSA scatola disegnata un livello sotto —
    // `button/default/on-light` è un frame 130×52 vuoto con dentro `wrap`
    // 128×50 — quindi deve occupare quasi tutta la radice. Se non lo fa, il
    // componente semplicemente non ha una scatola dipinta, e il confronto va
    // fatto sulla radice: «trasparente» è una risposta, non un buco.
    const quasiTutta = scatola
      && num(scatola[g.iS.w]) !== null && num(scatola[g.iS.h]) !== null
      && num(get('w')) > 0 && num(get('h')) > 0
      && num(scatola[g.iS.w]) >= num(get('w')) - 4
      && num(scatola[g.iS.h]) >= num(get('h')) - 4
    const usaScatola = !!quasiTutta
    const hF = num(usaScatola ? sc('h') : get('h'))
    const allineamento = usaScatola ? sc('bordoAllineamento') : get('bordoAllineamento')
    const spess = usaScatola ? num(sc('bordo')) : (Array.isArray(get('bordo')) ? get('bordo')[0] : null)
    // Regola 3: un bordo OUTSIDE cresce fuori dal box; il kit lo tiene dentro.
    const hFigmaCss = hF === null ? null : hF + (allineamento === 'OUTSIDE' && spess ? 2 * spess : 0)

    const raggioF = raggioEff(num(arr4(usaScatola ? sc('raggio') : get('raggio'))[0]), hF)
    const raggioK = raggioEff(num(k.raggio[0]), k.box[1])
    const sfondoF = usaScatola ? sc('sfondo') : get('sfondo')
    const bordoColF = usaScatola ? sc('bordoColore') : get('bordoColore')
    const tipo = get('tipo')

    const diff = []
    // ⚠ L'ALTEZZA DI UN CONTENITORE NON È CONFRONTABILE. Segue il contenuto, e il
    // contenuto dei due sistemi non è lo stesso: la card `Card/bg/stretch` in
    // Figma ha un titolo di prova, nel kit ne ha uno vero, e i 304 contro 454 che
    // ne escono non dicono niente su nessuno dei due. Sono confrontabili solo i
    // CONTROLLI, la cui altezza è una proprietà del componente e non del testo
    // che ci hanno messo dentro — e in questo kit stanno tutti sotto i 64px
    // (bottone default 52, header 52/64, input 60, chip 35, tag 24, link 24).
    // Sopra quella soglia l'altezza si riporta come dato, non come differenza.
    const ALTEZZA_CONTROLLO = 64
    const confrontabileH = hFigmaCss !== null && hFigmaCss <= ALTEZZA_CONTROLLO && k.box[1] <= ALTEZZA_CONTROLLO
    const dh = confrontabileH ? eqNum(hFigmaCss, k.box[1], 1) : null
    if (dh === false) diff.push(`altezza ${hFigmaCss} vs kit ${k.box[1]}`)
    // Due pillole non hanno un raggio diverso: hanno un'altezza diversa. Se
    // entrambi i raggi DICHIARATI arrivano a metà altezza, la forma è la stessa
    // e l'unico dato è l'altezza — che è già confrontata sopra. Riportare anche
    // il raggio conterebbe due volte la stessa differenza.
    const raggioDichF = num(arr4(usaScatola ? sc('raggio') : get('raggio'))[0])
    const raggioDichK = num(k.raggio[0])
    const pillolaF = raggioDichF !== null && hF !== null && raggioDichF >= hF / 2
    const pillolaK = raggioDichK !== null && raggioDichK >= k.box[1] / 2
    const dr = (pillolaF && pillolaK) ? true : eqNum(raggioF, raggioK, 0.5)
    if (dr === false) diff.push(`raggio effettivo ${raggioF} vs kit ${raggioK}`)
    const ds = eqColore(sfondoF, k.sfondo)
    if (ds === false) diff.push(`sfondo ${sfondoF} vs kit ${k.sfondo}`)
    const spessK = k.bordo[0]
    const bordoVisibileK = spessK > 0 && !trasparente(k.bordoColore[0])
    const bordoVisibileF = !!bordoColF && !trasparente(bordoColF)
    if (bordoVisibileF !== bordoVisibileK) diff.push(`bordo ${bordoVisibileF ? bordoColF : 'assente'} vs kit ${bordoVisibileK ? k.bordoColore[0] : 'assente'}`)
    else if (bordoVisibileF && eqColore(bordoColF, k.bordoColore[0]) === false) diff.push(`colore bordo ${bordoColF} vs kit ${k.bordoColore[0]}`)
    if (tipo && k.tipo) {
      if (eqNum(num(tipo[0]), k.tipo.size, 0.5) === false) diff.push(`font-size ${tipo[0]} vs kit ${k.tipo.size}`)
      const pesoF = { 'Regular': '400', 'Medium': '500', 'Semi Bold': '600', 'Bold': '700', 'Extra Bold': '800' }[tipo[1]] || tipo[1]
      if (String(pesoF) !== String(k.tipo.peso)) diff.push(`peso ${tipo[1]}(${pesoF}) vs kit ${k.tipo.peso}`)
      if (typeof tipo[2] === 'number' && eqNum(tipo[2], k.tipo.interlinea, 0.5) === false) diff.push(`interlinea ${tipo[2]} vs kit ${k.tipo.interlinea}`)
      if (eqColore(tipo[3], k.tipo.colore) === false) diff.push(`colore testo ${tipo[3]} vs kit ${k.tipo.colore}`)
    }
    // Regola 5: il padding si segnala a parte, e solo se l'altezza torna.
    const padF = arr4(usaScatola ? sc('padding') : get('padding'))
    const modello = []
    if (!confrontabileH) modello.push(`altezza ${hFigmaCss} vs kit ${k.box[1]} — contenitore, l'altezza segue il contenuto: non confrontabile`)
    if (dh !== false && padF[0] !== null && (padF[0] !== k.padding[0] || padF[3] !== k.padding[3])) {
      modello.push(`padding ${padF.join('/')} vs kit ${k.padding.join('/')} (altezza uguale: differenza di modello, non di resa)`)
    }
    perFamiglia.push({ nome, page: g.page, variante: get('unNome'), n: gr[0], prof, diff, modello, sel: k.sel, pagina: k.pagina })
  }
  // ─────────────────────────────────────────────────────────────────────────
  // SI CONFRONTA LA FAMIGLIA, NON OGNI VARIANTE.
  //
  // Il kit e' stato misurato in UN punto: un elemento, in uno stato, a una
  // taglia. Una famiglia Figma copre invece tutto lo spazio delle varianti —
  // default/xs, primary/secondary, enabled/hover/pressed/disabled. Mettere ogni
  // variante contro quell'unico elemento fa "differire" `State=hover` perche' e'
  // di un altro colore, che e' esattamente cio' che deve essere: al primo giro
  // 107 gruppi su 117 risultavano difformi, e nessuno di quei 107 era un difetto.
  //
  // La domanda giusta e': **l'elemento misurato e' ritrovabile fra le varianti?**
  // Se qualche variante lo riproduce, la famiglia copre quel punto del kit. Se
  // NESSUNA lo riproduce, allora la differenza e' vera — e quella da mostrare e'
  // la variante che ci va piu' vicino, perche' e' quella che qualcuno ha inteso
  // come corrispondente.
  const mie = perFamiglia.filter(r => r.nome === nome)
  if (mie.length) {
    const migliore = mie.slice().sort((a, b) => a.diff.length - b.diff.length || a.modello.length - b.modello.length)[0]
    righe.push({ ...migliore, varianti: mie.length, alternative: mie.filter(r => r.diff.length === migliore.diff.length).length })
  }
}

// ─────────────────────────────────────────────────────────────────────────────
const conDiff = righe.filter(r => r.diff && r.diff.length)
const soloModello = righe.filter(r => r.diff && !r.diff.length && r.modello.length)
const pulite = righe.filter(r => r.diff && !r.diff.length && !r.modello.length)
const saltate = righe.filter(r => r.saltata)

console.log(`\nCONFRONTO FIGMA ⇄ KIT — larghezza ${LARGHEZZA}\n`)
console.log(`  ${figma.size} famiglie con geometria — per ognuna, la variante che meglio riproduce`)
console.log(`  l'elemento misurato nel kit (${perFamiglia.length} gruppi di varianti esaminati)\n`)
console.log(`  senza differenze di resa   ${pulite.length}`)
console.log(`  con differenze di resa     ${conDiff.length}`)
console.log(`  solo differenze di modello ${soloModello.length}`)
if (saltate.length) console.log(`  saltate                    ${saltate.length}`)

if (conDiff.length) {
  console.log(`\nDIFFERENZE DI RESA\n`)
  const perFam = new Map()
  for (const r of conDiff) { if (!perFam.has(r.nome)) perFam.set(r.nome, []); perFam.get(r.nome).push(r) }
  for (const [nome, rs] of perFam) {
    console.log(`  ${nome}   \`${rs[0].sel}\`  ${rs[0].pagina}`)
    for (const r of rs) {
      console.log(`      variante piu' vicina: ${r.variante}  (su ${r.varianti} gruppi${r.prof ? `, scatola a profondità ${r.prof}` : ''})`)
      for (const d of r.diff) console.log(`        · ${d}`)
    }
  }
}
if (soloModello.length && TUTTO) {
  console.log(`\nDIFFERENZE DI MODELLO (la resa torna)\n`)
  for (const r of soloModello) console.log(`  ${r.nome} — ${r.variante}\n      ${r.modello.join('\n      ')}`)
} else if (soloModello.length) {
  console.log(`\n  (${soloModello.length} differenze di sole misure interne, a resa uguale: \`--tutto\` per vederle)`)
}
if (saltate.length) {
  console.log(`\nSALTATE\n`)
  for (const r of saltate) console.log(`  ${r.nome} — ${r.saltata}`)
}
console.log(`\n  Il confronto vale a ${LARGHEZZA}px e non altrove: il kit è responsive e una`)
console.log(`  famiglia Figma può modellare un breakpoint diverso da quello misurato.\n`)
