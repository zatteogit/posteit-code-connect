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
    figma.set(nome, { page: d.page, id, tipo, i, iS, gruppi, layoutSet: rec[4] || null })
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
// Due colori a un gradino di distanza non sono uguali e non sono nemmeno un
// difetto di resa: `#FDFDFD` (il fondo pagina del kit) e `#FFFFFF` (quello che
// Figma dipinge) differiscono di 2 su 255 e nessun occhio li separa. Ma questo
// repo tratta gia' «due grigi a un valore di distanza» come un difetto da
// nominare, quindi non si ingoiano: si contano a parte, col loro delta.
const canali = c => { const m = /rgba?\((\d+),\s*(\d+),\s*(\d+)/.exec(c || ''); return m ? [+m[1], +m[2], +m[3]] : null }
const deltaColore = (a, b) => { const x = canali(a), y = canali(b); return (x && y) ? Math.max(...x.map((v, i) => Math.abs(v - y[i]))) : null }

// ─────────────────────────────────────────────────────────────────────────────
// LE FAMIGLIE IN CUI IL MODO CAMBIA L'ALBERO, NON SOLO I VALORI.
//
// In questo file 20 variabili BOOLEAN su 31 variano fra i modi, e alcune sono
// legate alla `visible` dei nodi: l'header mostra la nav compressa a xs/sm e
// quella estesa a md/lg, le card fanno comparire il bordo sinistro da sm, la
// didascalia di tabella ha il bordo superiore SOLO a xs.
//
// Il dump di geometria legge al modo di DEFAULT della collection (`xs`), quindi
// per queste famiglie non sta leggendo valori diversi: sta leggendo un ALBERO
// diverso — nodi che a un altro breakpoint non esistono, e nodi che a un altro
// breakpoint esisterebbero e qui non ci sono. Una differenza che ne esce puo'
// essere interamente un artefatto del modo.
//
// Finche' il dump non sa fissare il modo (serve `setExplicitVariableModeForCollection`
// su un frame contenitore, la stessa tecnica delle anteprime dell'header), queste
// righe si MARCANO. Marcarle e' meno che risolverle, ed e' molto piu' che
// lasciarle indistinguibili dalle altre.
const fvis = join(DUMPS, 'visibilita-per-modo.json')
const modoSensibili = existsSync(fvis) ? new Set(Object.keys(JSON.parse(readFileSync(fvis, 'utf8')).famiglie)) : new Set()

const righe = []
const perFamiglia = []
const sospese = []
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
      // ⚠ ANCHE L'ALTEZZA, ED E' UN COMPROMESSO DICHIARATO. Provata la sola
      // larghezza (che sembrava piu' giusta: la decorazione e' stretta, l'icona di
      // `link/default` e' larga 14 dentro 142) le differenze sono passate da 17 a
      // 20, perche' una fascia interna larga quanto la radice — l'intestazione di
      // un accordion, il footer di una card — veniva presa per la scatola.
      // Il prezzo del vincolo: dove la radice porta del padding verticale, la
      // scatola vera viene scartata. `.atom/divider/separator` ha radice 800x16
      // (regola + spazio sotto) e regola 800x8: il confronto ricade sulla radice,
      // che il raggio non ce l'ha, e riporta 0 contro 8 su un raggio che in Figma
      // e' gia' corretto. Stessa cosa per `.pattern/card/news`, dove l'8 sta su
      // `wrap`. **La proprieta' di una scatola puo' stare su un nodo che non la
      // dipinge**, e per vederlo servirebbe che il dump registrasse il raggio del
      // discendente piu' esterno che ne porta uno — non un'altra soglia qui.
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

    const diff = [], modello = []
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
    // Un fill che COINCIDE COL FONDO su cui l'elemento sta non e' una differenza
    // di resa: si vede lo stesso colore. `abstract/myposte-bacheca` dipinge
    // bianco dove il kit e' trasparente sopra una pagina bianca — identici.
    // Resta pero' una differenza di MODELLO, e va detta: un fill esplicito
    // sopravvive a un cambio di fondo, la trasparenza no.
    const ds = eqColore(sfondoF, k.sfondo)
    const dFondo = deltaColore(sfondoF, k.sfondoEffettivo)
    const sfondoCoincide = ds === false && trasparente(k.sfondo) && sfondoF && dFondo !== null && dFondo <= 3
    if (ds === false && !sfondoCoincide) diff.push(`sfondo ${sfondoF} vs kit ${k.sfondo}`)
    if (sfondoCoincide) modello.push(`sfondo ${sfondoF} opaco dove il kit e' trasparente sopra ${k.sfondoEffettivo}`
      + (dFondo ? ` (delta ${dFondo}/255: invisibile, ma non e' lo stesso valore)` : '')
      + `: stessa resa, ma il fill esplicito non segue un cambio di fondo`)
    const spessK = k.bordo[0]
    const bordoVisibileK = spessK > 0 && !trasparente(k.bordoColore[0])
    // ⚠ UN COLORE NON È UN BORDO: SERVE ANCHE UNO SPESSORE. Figma tiene i due
    // dati separati, e `.building-blocks/table/responsive-viewport` ha uno stroke
    // arancione legato a `table/overflow-indicator` con **peso 0** — cioè non lo
    // disegna. Il confronto lo riportava come «bordo arancione dove il kit non ne
    // ha», ed era il difetto più vistoso dell'elenco: non esisteva.
    // Specularmente, `strokeWeight` può essere `mixed` (spessori per lato): è un
    // bordo, e trattarlo come assente ha fatto passare `Table/Default` per «senza
    // bordo» mentre ne ha uno legato a `color/neutral/80`, cioè quello giusto.
    const spessF = usaScatola ? sc('bordo') : (Array.isArray(get('bordo')) ? get('bordo')[0] : null)
    const bordoVisibileF = !!bordoColF && !trasparente(bordoColF) && spessF !== 0 && spessF !== null
    if (bordoVisibileF !== bordoVisibileK) diff.push(`bordo ${bordoVisibileF ? bordoColF : 'assente'} vs kit ${bordoVisibileK ? k.bordoColore[0] : 'assente'}`)
    else if (bordoVisibileF && eqColore(bordoColF, k.bordoColore[0]) === false) {
      const d = deltaColore(bordoColF, k.bordoColore[0])
      // Un gradino di distanza su un bordo NON si assolve: e' la firma
      // dell'errore chiuso il 01/08 (`#F0F0F3` contro `#F3F3F3`), che era un
      // token letterale sbagliato e non un arrotondamento. Si segnala col delta,
      // perche' il delta distingue il refuso dalla scelta.
      diff.push(`colore bordo ${bordoColF} vs kit ${k.bordoColore[0]}${d !== null ? ` (delta ${d}/255)` : ''}`)
    }
    // ⚠ «IL PRIMO TESTO» NON È LO STESSO TESTO NEI DUE SISTEMI. Su un CONTROLLO
    // lo è — c'è un'etichetta sola e le due sonde la trovano entrambe. Su un
    // CONTENITORE no: la sonda Figma prende il primo nodo TEXT in ordine
    // d'albero, quella del kit il primo nodo di testo in ordine di documento, e
    // basta un occhiello sopra il titolo perché siano due cose diverse.
    // `abstract/my-poste` dava 24/36/700 contro 48/56/600 — cioè un'etichetta
    // contro l'`h1` della pagina, due misure giuste di due elementi diversi.
    // Confrontare i due insiemi COMPLETI di stili sarebbe la risposta, e
    // richiede che entrambe le sonde li raccolgano: finché non lo fanno, la
    // tipografia si confronta solo dove il testo è uno solo. Stessa soglia
    // dell'altezza, e per la stessa ragione.
    if (tipo && k.tipo && confrontabileH) {
      if (eqNum(num(tipo[0]), k.tipo.size, 0.5) === false) diff.push(`font-size ${tipo[0]} vs kit ${k.tipo.size}`)
      const pesoF = { 'Regular': '400', 'Medium': '500', 'Semi Bold': '600', 'Bold': '700', 'Extra Bold': '800' }[tipo[1]] || tipo[1]
      if (String(pesoF) !== String(k.tipo.peso)) diff.push(`peso ${tipo[1]}(${pesoF}) vs kit ${k.tipo.peso}`)
      if (typeof tipo[2] === 'number' && eqNum(tipo[2], k.tipo.interlinea, 0.5) === false) diff.push(`interlinea ${tipo[2]} vs kit ${k.tipo.interlinea}`)
      if (eqColore(tipo[3], k.tipo.colore) === false) diff.push(`colore testo ${tipo[3]} vs kit ${k.tipo.colore}`)
    }
    // Regola 5: il padding si segnala a parte, e solo se l'altezza torna.
    const padF = arr4(usaScatola ? sc('padding') : get('padding'))
    if (!confrontabileH && tipo && k.tipo && (tipo[0] !== k.tipo.size))
      modello.push(`tipografia ${tipo[0]}/${tipo[2]}/${tipo[1]} vs kit ${k.tipo.size}/${k.tipo.interlinea}/${k.tipo.peso} — contenitore, "primo testo" non e' lo stesso testo: non confrontabile`)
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
  // ⚠ SE LA FAMIGLIA HA UN ASSE `breakpoint`, LA VARIANTE NON SI SCEGLIE: E' DATA.
  // Prendere «quella che differisce di meno» fra tutti i breakpoint fa scegliere
  // alla misura il proprio bersaglio, e nasconde proprio i difetti responsive che
  // si stanno cercando. Il kit e' misurato a una larghezza nota: si confronta la
  // variante di QUELLA banda, e se non c'e' si dice.
  const banda = LARGHEZZA >= 1200 ? 'lg' : (LARGHEZZA >= 992 ? 'md' : (LARGHEZZA >= 768 ? 'sm' : 'xs'))
  let mie = perFamiglia.filter(r => r.nome === nome)
  const conBp = mie.filter(r => /breakpoint\s*=/.test(r.variante || ''))
  if (conBp.length) {
    const giuste = conBp.filter(r => {
      const m = /breakpoint\s*=\s*([^,]+)/.exec(r.variante)
      return m && m[1].trim().split('-').includes(banda)
    })
    mie = giuste.length ? giuste : mie
    if (!giuste.length) sospese.push(`${nome}: nessuna variante per il breakpoint ${banda}`)
  }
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

// ─────────────────────────────────────────────────────────────────────────────
// ELASTICITA'. Un contenitore di component set ha le regole di un frame: se ha
// auto-layout, le varianti dentro possono essere FILL. Due cose si possono dire
// senza nemmeno guardare il kit, e sono le piu' forti perche' non hanno bisogno
// di un riferimento esterno:
//   · una variante la cui RADICE non ha auto-layout non puo' ridisporre niente:
//     questo si' e' un vincolo del componente, e vale per le sue istanze;
//   · un set senza auto-layout riguarda come le varianti stanno sulla TAVOLA,
//     non il comportamento delle istanze — igiene, non fedelta';
//   · dentro una stessa famiglia, varianti che si comportano in modo DIVERSO
//     sullo stesso asse sono un'incoerenza fra fratelli. `Footer` e' FILL a xs e
//     a sm e FIXED a md: qualunque sia la ragione, non puo' valere per due
//     breakpoint su tre.
// Il confronto col kit viene dopo e ha bisogno di due larghezze: un elemento la
// cui larghezza cambia fra 375 e 1200 e' FLUIDO, e una variante FIXED che lo
// modella congela una misura che nel kit segue il viewport.
// ─────────────────────────────────────────────────────────────────────────────
// Il lato kit della fluidita': un elemento la cui larghezza CAMBIA fra 375 e 1200
// e' fluido — la larghezza gliela da' il contenitore, non il componente. Non e'
// una deduzione: sono due misure, e servono entrambe. Se il file dell'altra
// larghezza non c'e', la domanda non si pone e lo si dice invece di rispondere.
const ALTRA = LARGHEZZA === 375 ? 1200 : 375
const fa = join(DUMPS, `misure-kit-${ALTRA}.json`)
const kitAltra = existsSync(fa) ? new Map(JSON.parse(readFileSync(fa, 'utf8')).misure.map(m => [m.famiglia, m])) : null
const fluidoNelKit = nome => {
  if (!kitAltra) return null
  const a = kit.get(nome), b = kitAltra.get(nome)
  if (!a || !b || a.errore || b.errore) return null
  // ⚠ GUARDIA: «piu' stretto a 375» non vuol dire fluido se alle due larghezze il
  // selettore ha preso DUE ELEMENTI DIVERSI. Il kit nasconde e mostra con
  // `hidden-xs`/`visible-xs`, quindi la prima occorrenza resa cambia — e su
  // `button/default/on-light` cambia davvero. Se la firma di classe non e' la
  // stessa, la domanda sulla fluidita' non e' posta bene e non si risponde.
  if ((a.classi || '') !== (b.classi || '') || a.tag !== b.tag) return null
  return Math.abs(a.box[0] - b.box[0]) > 2
}

const elast = []
let mancaIlDato = false
for (const [nome, g] of figma) {
  const iH = g.i.sizeH
  if (iH === undefined) continue
  const modi = [...new Set(g.gruppi.map(x => x[iH]).filter(Boolean))]
  const iL = g.i.layout, iF = g.i.nFigli
  // Il controllo si ESEGUE solo se il dump porta i numeri che lo rendono
  // affidabile. Senza, riporterebbe come difetto anche il frame vuoto e l'anello
  // — cioe' costruirebbe il segnale falso che questo file esiste per evitare.
  const senzaLayout = iF === undefined ? [] : g.gruppi.filter(x =>
    x[iL] === 'NONE' && x[iF] >= 2 && x[g.i.sovrapposti] === 0 && x[g.i.fuoriBox] === 0)
  if (iF === undefined) mancaIlDato = true
  if (senzaLayout.length) elast.push([nome, `${senzaLayout.length}/${g.gruppi.length} gruppi hanno la RADICE senza auto-layout, e dentro c'e' un flusso da esprimere (piu' figli, senza sovrapposizioni ne' sbordamenti)`, senzaLayout.map(x => x[g.i.unNome]).slice(0, 6)])
  if (g.layoutSet === 'NONE') elast.push([nome, `il SET non ha auto-layout — riguarda come le varianti stanno sulla tavola, non il comportamento delle istanze`])
  else if (modi.length > 1) {
    const per = g.gruppi.filter(x => x[iH]).map(x => `${x[g.i.unNome]} → ${x[iH]}`)
    elast.push([nome, `varianti con comportamento orizzontale diverso: ${modi.join(', ')}`, per.slice(0, 8)])
  }
  // E il confronto col kit: FIXED dove il kit e' fluido congela una larghezza che
  // nel kit segue il viewport. Il caso opposto — FILL dove il kit e' fisso — non
  // e' un difetto simmetrico: un FILL dentro un contenitore della misura giusta
  // rende uguale, e sopravvive a un cambio di contenitore. Si segnala solo il primo.
  // ⚠ QUESTO CONTROLLO E' STATO TOLTO, ED E' LA CORREZIONE PIU' IMPORTANTE DEL FILE.
  //
  // C'era: «tutte le varianti FIXED ma nel kit la larghezza cambia → larghezza
  // congelata», e dava 27 famiglie. Era **la misura sbagliata**.
  // `layoutSizingHorizontal` di una variante dice come quella variante sta DENTRO
  // il contenitore del set — non come si comporta un'istanza messa su una pagina.
  // Cio' che rende elastico un componente e' che la sua RADICE abbia un
  // auto-layout e che i FIGLI siano FILL, e verificandolo si e' visto che c'e':
  // `Card/bg/stretch` ha `wrap: FILL/HUG`, `Tile/Default` ha `Content: FILL/HUG`,
  // `Accordion/Default` ha `Items: FILL/HUG`.
  // La prova definitiva e' `Footer`: **169 istanze vive a sette larghezze
  // diverse** — 360, 414, 575, 768, 992, 1200, 1334 — con la variante `FIXED` nel
  // set. L'elasticita' funziona gia'; il FIXED non la impedisce.
  //
  // Resta vero e misurabile un difetto piu' stretto: una variante la cui RADICE
  // non ha auto-layout non puo' ridisporre niente. Quello si' che e' un vincolo
  // del componente, ed e' il controllo qui sotto.
}
if (mancaIlDato) console.log(`\n  ⚠ I dump di geometria non portano \`nFigli\`: il controllo sull'auto-layout della radice e' SOSPESO.\n    Senza quel dato riporterebbe come difetto anche un frame vuoto e un anello con l'arco.\n    Rifai i dump con la versione corrente di tools/gate/dump_geometria.js.`)
if (elast.length) {
  console.log(`\nELASTICITA' — ${elast.length} famiglie da guardare\n`)
  for (const e of elast) { console.log(`  ${e[0]}\n      ${e[1]}`); if (e[2]) for (const x of e[2]) console.log(`        ${x}`) }
}

if (conDiff.length) {
  console.log(`\nDIFFERENZE DI RESA\n`)
  const perFam = new Map()
  for (const r of conDiff) { if (!perFam.has(r.nome)) perFam.set(r.nome, []); perFam.get(r.nome).push(r) }
  for (const [nome, rs] of perFam) {
    console.log(`  ${nome}${modoSensibili.has(nome) ? '  ⚠ MODO' : ''}   \`${rs[0].sel}\`  ${rs[0].pagina}`)
    if (modoSensibili.has(nome)) console.log(`      ⚠ in questa famiglia il MODO cambia quali nodi esistono (visibilita' legata a una booleana per modo):`)
    if (modoSensibili.has(nome)) console.log(`        la geometria e' letta al modo xs, quindi una differenza qui puo' essere un artefatto del modo.`)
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
if (sospese.length) { console.log(`\nSENZA LA VARIANTE DEL BREAKPOINT MISURATO\n`); for (const x of sospese) console.log(`  ${x}`) }
console.log(`\n  ⚠ CORREZIONE (06/08): «le geometrie Figma sono lette al modo di default» e' FALSO`)
console.log(`  per 54 set di questo file. Le loro varianti portano un modo ESPLICITO proprio, e`)
console.log(`  quelle con l'asse breakpoint pinnano \`Responsive=xs/sm/md/lg\` in accordo col`)
console.log(`  nome: ognuna rende gia' al proprio breakpoint. Al default leggono solo i`)
console.log(`  componenti singoli e i set NON pinnati — fra cui tre che l'asse ce l'hanno e il`)
console.log(`  pin no (list/file/item, box-message/default/large, tab/tab), e quelle varianti`)
console.log(`  rendono a xs mentre il loro nome dice altro.`)
console.log(`  Il dump registra ora \`modoEsplicito\` per variante: finche' i dump non sono`)
console.log(`  rifatti, l'accoppiamento larghezza↔modo di questo rapporto resta una convenzione.`)
console.log(`\n  Il confronto vale a ${LARGHEZZA}px e non altrove: il kit è responsive e una`)
console.log(`  famiglia Figma può modellare un breakpoint diverso da quello misurato.\n`)
