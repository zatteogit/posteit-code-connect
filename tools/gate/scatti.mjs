// Dove il kit CAMBIA DAVVERO, per famiglia — e quindi quali breakpoint una
// famiglia Figma deve distinguere.
//
// PERCHÉ ESISTE. «Una variante per breakpoint» non è una regola: è un'ipotesi.
// Alcune cose cambiano a ogni scatto (raramente), altre a uno solo, altre mai — e
// una famiglia con `breakpoint = xs | sm-md-lg` è **giusta** se il kit cambia solo
// a `sm`. Fin qui il confronto sapeva scegliere la variante della banda misurata,
// ma non sapeva dire se l'ASSE fosse quello giusto: se una variante manca, o se
// due varianti distinguono qualcosa che nel kit è identico.
//
// Si misura invece di dedurre: quattro fotografie del kit alle quattro larghezze
// (375, 768, 992, 1200), e per ogni famiglia si guarda dove i valori si muovono.
// Bootstrap fa scattare le regole **dal breakpoint minore in su**, quindi la
// partizione naturale si scrive col trattino: `xs` cambia, `sm-md-lg` no → l'asse
// giusto ha due varianti, non quattro.
//
// USO
//   node tools/gate/misura_kit.mjs --larghezza=375   (e 768, 992, 1200)
//   node tools/gate/scatti.mjs
import { readFileSync, readdirSync, existsSync } from 'node:fs'
import { join } from 'node:path'

const ROOT = new URL('..', import.meta.url).pathname.replace(/\/tools\/$/, '/')
const DUMPS = join(ROOT, 'scratchpad', 'gate')
const BANDE = [['xs', 375], ['sm', 768], ['md', 992], ['lg', 1200]]

// ─────────────────────────────────────────────────────────────────────────────
// «NON HA UN ASSE BREAKPOINT» ERA IL TEST SBAGLIATO.
//
// Fino al 06/08 la domanda «la famiglia distingue i breakpoint?» si decideva
// leggendo i NOMI DELLE VARIANTI (`breakpoint=…`), e su diciassette accuse ne ha
// prodotte dieci false. La gerarchia dei portatori di questo progetto dice **modo
// prima di slot prima di variante**: una famiglia che risponde al breakpoint con
// variabili per modo sta rispondendo nel modo GIUSTO — e il rapporto la metteva
// nella stessa riga di una che non risponde affatto. Una regola che misura il
// portatore preferito come se fosse l'assenza del portatore peggiore non è
// severa: è cieca, e il suo costo è che la lista di lavoro chiede di creare
// varianti dove il lavoro è già fatto.
//
// `permodo.tsv` (da `tools/gate/dump_permodo.js`) porta, per famiglia, le
// variabili della collection `Responsive` i cui valori DIFFERISCONO fra i modi.
// Il file è FACOLTATIVO: se manca, il rapporto torna al test dei nomi e lo dice.
const perModo = new Map()
{
  const f = join(DUMPS, 'permodo.tsv')
  if (existsSync(f)) {
    for (const riga of readFileSync(f, 'utf8').split('\n')) {
      if (!riga || riga.startsWith('#') || riga.startsWith('nome\t')) continue
      const c = riga.split('\t')
      if (c.length < 5) continue
      perModo.set(c[0], { n: Number(c[3]) || 0, altre: Number(c[4]) || 0, vars: (c[5] || '').split(',').filter(Boolean) })
    }
  }
}

const misure = new Map()
for (const [banda, w] of BANDE) {
  const f = join(DUMPS, `misure-kit-${w}.json`)
  if (!existsSync(f)) { console.error(`Manca ${f}: esegui tools/gate/misura_kit.mjs --larghezza=${w}`); process.exit(2) }
  for (const m of JSON.parse(readFileSync(f, 'utf8')).misure) {
    if (!misure.has(m.famiglia)) misure.set(m.famiglia, {})
    misure.get(m.famiglia)[banda] = m
  }
}

// LE PROPRIETÀ CHE CONTANO PER LO SCATTO. La larghezza NO: cambia con la finestra
// per definizione, e includerla direbbe «tutto cambia sempre». Si guarda ciò che
// il CSS decide — padding, raggio, bordo, colori, tipografia — più l'altezza, che
// su un controllo è una proprietà e su un contenitore segue il contenuto (e per
// questo si riporta a parte).
const firma = m => m && !m.errore ? JSON.stringify([
  m.padding, m.raggio, m.bordo, m.bordoColore, m.sfondo,
  m.tipo ? [m.tipo.size, m.tipo.peso, m.tipo.interlinea, m.tipo.colore] : null,
]) : null
const firmaConAltezza = m => m && !m.errore ? firma(m) + '|h=' + m.box[1] : null

// ⚠ ESCLUDERE LA SCATOLA È GIUSTO SU UN CONTENITORE E CIECO SU UN CONTROLLO.
// La firma qui sopra lascia fuori larghezza e altezza, e la ragione scritta —
// «cambia con la finestra per definizione» — vale per una card, una tabella, un
// box messaggio: la loro larghezza è quella del `.container`, cioè una proprietà
// della pagina. Non vale per un pallino di carosello, dove la scatola *è* tutto
// il rendering: `.slick-dots li button` passa da 16×13,2 a 46×8 fra xs e sm
// (`core.css:7356`), e con la scatola fuori dalla firma il kit «non cambia mai».
// Su quella lettura avevo proposto di cancellare l'asse breakpoint della
// famiglia: la misura del DOM l'ha smentita.
//
// Il discriminante non è il nome della famiglia ma la LARGHEZZA MISURATA: un
// elemento fluido ha quattro larghezze diverse alle quattro bande, perché segue
// il contenitore; uno intrinseco si ripete. La regola sbaglia su un elemento
// fluido che per caso rende identico in due bande — e sbaglia dichiarandolo
// intrinseco, cioè TENENDO una variante invece di cancellarla: l'errore cade
// dal lato recuperabile, che è il criterio con cui è stata scelta.
const fluida = per => {
  const w = BANDE.map(([b]) => per[b]).filter(m => m && !m.errore).map(m => m.box[0])
  return w.length >= 2 && new Set(w).size === w.length
}
const firmaConScatola = m => m && !m.errore ? firma(m) + '|box=' + m.box.join('x') : null

// ⚠ L'ELEMENTO DEVE ESSERE LO STESSO ALLE QUATTRO LARGHEZZE. Il kit nasconde e
// mostra con `hidden-xs`/`visible-xs`: se la prima occorrenza resa cambia, il
// «cambiamento» che si misura è un altro elemento, non uno scatto. È la stessa
// guardia della fluidità, e serve per la stessa ragione.
const stessoElemento = per => {
  const v = BANDE.map(([b]) => per[b]).filter(m => m && !m.errore)
  if (v.length < 2) return false
  return v.every(m => m.classi === v[0].classi && m.tag === v[0].tag)
}

const righe = []
for (const [nome, per] of misure) {
  const presenti = BANDE.filter(([b]) => per[b] && !per[b].errore).map(([b]) => b)
  if (presenti.length < 2) { righe.push({ nome, nota: `reso solo a ${presenti.join(', ') || 'nessuna'} larghezza` }); continue }
  if (!stessoElemento(per)) { righe.push({ nome, nota: 'elemento diverso fra le larghezze: lo scatto non e\' misurabile' }); continue }

  // La partizione: bande consecutive con la stessa firma stanno insieme.
  //
  // ⚠ «CONSECUTIVE» È UN'IPOTESI SUL KIT, e su questo kit è falsa a tratti.
  // Il commento in cima a questo file la dichiara — «Bootstrap fa scattare le
  // regole dal breakpoint minore in su, quindi la partizione naturale si scrive
  // col trattino» — e vale per `bootstrap.css`, che usa solo `min-width`. Non
  // vale per `core.css`, che le sue regole responsive le scrive quasi tutte in
  // BANDE CHIUSE: `(min-width:768px) and (max-width:991px)`, `(min-width:992px)
  // and (max-width:1199px)`. Una banda chiusa non cascata: la proprietà torna al
  // valore base appena la banda finisce, e la partizione che ne esce può NON
  // essere fatta di bande contigue.
  //
  // Il caso misurato: `#content-abstract-hero .slick-dots li button` è alto
  // 0.5rem in `(768,991)`, 0.375rem in `(992,1199)` e di nuovo 0.5rem da 1200
  // (core.css:7356, :7394, :7456 — tre blocchi separati, sm e lg dichiarano lo
  // STESSO valore). La partizione vera è `xs | sm+lg | md`, e un raggruppamento
  // che confronta ogni banda solo con la PRECEDENTE non può scriverla: emette
  // quattro gruppi e fa sembrare che servano quattro varianti.
  //
  // Si tengono entrambe le letture. La contigua resta quella che il confronto
  // con Figma usa, perché è il modello che una famiglia con `breakpoint=` sa
  // esprimere; le classi di valore dicono quante varianti servirebbero DAVVERO,
  // e la differenza fra i due numeri è essa stessa il risultato.
  const contigua = (fn) => {
    const g = []
    for (const b of presenti) {
      const f = fn(per[b])
      if (g.length && g[g.length - 1].f === f) g[g.length - 1].bande.push(b)
      else g.push({ f, bande: [b] })
    }
    return g
  }
  // Le classi di valore: bande con la stessa firma stanno insieme anche se non
  // si toccano. L'ordine è quello di prima apparizione, così `xs | sm+lg | md`
  // si legge nell'ordine dei breakpoint.
  const classi = (fn) => {
    const m = new Map()
    for (const b of presenti) {
      const f = fn(per[b])
      if (!m.has(f)) m.set(f, [])
      m.get(f).push(b)
    }
    return [...m.values()]
  }
  const gruppi = contigua(firma)
  const gruppiH = contigua(firmaConAltezza)
  const gruppiB = contigua(firmaConScatola)
  // Quale firma governa questa famiglia è già deciso più sotto (la scatola entra
  // solo se l'elemento non è fluido): la non-contiguità si misura sulla stessa.
  const fn = fluida(per) ? firma : firmaConScatola
  const cl = classi(fn)
  const co = contigua(fn)

  righe.push({
    nome,
    asse: gruppi.map(g => g.bande.join('-')),
    asseConAltezza: gruppiH.map(g => g.bande.join('-')),
    asseConScatola: gruppiB.map(g => g.bande.join('-')),
    classiDiValore: cl.map(g => g.join('+')),
    // La contigua calcolata sulla STESSA firma delle classi di valore. Stamparne
    // un'altra (`asse`, che è sempre senza scatola) accosterebbe due letture che
    // non parlano dello stesso dato: su `.atoms/carousel-b-item` dava
    // «contigua: xs-sm-md-lg» accanto a «classi: xs | sm+lg | md», cioè un
    // gruppo contro tre, che è impossibile e fa sembrare rotto il confronto.
    contiguaStessaFirma: co.map(g => g.bande.join('-')),
    nonContigua: cl.length !== co.length,
    fluida: fluida(per),
    scatole: BANDE.map(([b]) => per[b] && !per[b].errore ? per[b].box.join('×') : '-').join('  '),
    larghezze: BANDE.map(([b]) => per[b] && !per[b].errore ? per[b].box[0] : '-').join(' / '),
  })
}

const misurabili = righe.filter(r => r.asse)
const perScatti = new Map()
for (const r of misurabili) {
  const k = r.asse.join(' | ')
  if (!perScatti.has(k)) perScatti.set(k, [])
  perScatti.get(k).push(r.nome)
}

console.log(`\nDOVE IL KIT CAMBIA — ${misurabili.length} famiglie misurate alle quattro larghezze\n`)
console.log(`  L'asse e' la partizione delle bande in cui le proprieta' del kit restano identiche.`)
console.log(`  \`xs | sm-md-lg\` vuol dire: due varianti bastano, e la seconda copre tre bande.\n`)
for (const [k, nomi] of [...perScatti].sort((a, b) => b[1].length - a[1].length)) {
  console.log(`  ${k.padEnd(28)} ${String(nomi.length).padStart(3)} famiglie`)
  if (k !== 'xs-sm-md-lg') for (const n of nomi) console.log(`      ${n}`)
}

// LE PARTIZIONI NON CONTIGUE, dette a parte perché chiedono un modello diverso.
// Una famiglia con `breakpoint = xs | sm | md | lg` sa dire «quattro bande
// diverse»; per dire «sm e lg uguali, md no» servono nomi di variante che
// raggruppino bande non adiacenti — ed è esattamente la forma che ha
// `box-message/head-my-poste`, le cui varianti si chiamano `md-xs` e `lg-sm` e
// che era in elenco come sospetta proprio per quei nomi.
const nonCont = misurabili.filter(r => r.nonContigua)
if (nonCont.length) {
  console.log(`\nPARTIZIONI NON CONTIGUE — ${nonCont.length}\n`)
  console.log(`  Il kit torna a un valore già visto dopo esserne uscito: le bande che`)
  console.log(`  condividono un valore non si toccano. Succede dove core.css scrive la`)
  console.log(`  regola in una BANDA CHIUSA (min-width … and max-width …) invece che`)
  console.log(`  mobile-first, e allora la lettura contigua conta una variante di piu'.\n`)
  for (const r of nonCont) {
    console.log(`  ${r.nome}`)
    console.log(`      contigua: ${r.contiguaStessaFirma.join(' | ').padEnd(24)} classi di valore: ${r.classiDiValore.join(' | ')}`)
  }
}
// ─────────────────────────────────────────────────────────────────────────────
// IL CONFRONTO CON L'ASSE CHE FIGMA HA DAVVERO.
//
// Qui la misura diventa una domanda sul modello: la famiglia distingue esattamente
// i breakpoint in cui il kit cambia? Tre esiti, e sono tre lavori diversi:
//   · l'asse c'e' e non serve  → varianti di troppo, che vanno tenute allineate a
//     mano per sempre e non dicono niente di diverso;
//   · l'asse manca e servirebbe → il componente non sa rendere uno degli scatti;
//   · l'asse c'e' ma partiziona diversamente → o la partizione o la misura sbaglia,
//     e si guarda quale.
// ─────────────────────────────────────────────────────────────────────────────
const geo = new Map()
for (const f of readdirSync(DUMPS).filter(x => x.startsWith('geometria-') && x.endsWith('.json'))) {
  const d = JSON.parse(readFileSync(join(DUMPS, f), 'utf8'))
  if (!d.campi) continue
  const i = d.campi.indexOf('unNome')
  for (const rec of d.famiglie) {
    if (!Array.isArray(rec[3])) continue
    const bande = new Set()
    let haAsse = false
    for (const g of rec[3]) {
      const m = /breakpoint\s*=\s*([^,]+)/.exec(g[i] || '')
      if (!m) continue
      haAsse = true
      bande.add(m[1].trim())
    }
    geo.set(rec[0], { haAsse, gruppi: [...bande] })
  }
}
// ─────────────────────────────────────────────────────────────────────────────
// L'ASSE DEL KIT È L'UNIONE DI DUE MISURE, non di una.
//
// Questo file misura l'elemento ANCORATO; `riflusso.mjs` misura l'impaginazione
// dei suoi discendenti. Le due si vedono a vicenda i punti ciechi: un controllo
// cambia scatola senza rifluire, una composizione rifluisce senza che una sola
// proprieta' della radice si muova (`Footer`, e sono 169 istanze vive che stavo
// per dichiarare «asse di troppo»). La partizione vera e' il RAFFINAMENTO
// COMUNE: due bande stanno insieme solo se stanno insieme in ENTRAMBE.
//
// Si legge il rapporto invece di rifare la misura: rifarla qui vorrebbe dire due
// implementazioni della stessa domanda, ed e' il modo in cui due numeri
// cominciano a divergere.
const assiRiflusso = new Map()
{
  const fr = join(DUMPS, 'riflusso.txt')
  if (existsSync(fr)) {
    for (const m of readFileSync(fr, 'utf8').matchAll(/^ {2}(\S.*?)\s+→\s+(.+)$/gm)) {
      assiRiflusso.set(m[1].trim(), m[2].trim().split('|').map(x => x.trim()))
    }
  }
}
// Il raffinamento comune di due partizioni di bande consecutive: si taglia dove
// taglia almeno una delle due.
const raffina = (a, b) => {
  if (!b || !b.length) return a
  const tagli = new Set()
  for (const p of [a, b]) { let i = 0; for (const g of p) { i += g.split('-').length; tagli.add(i) } }
  const ordine = BANDE.map(([x]) => x).filter(x => a.join('-').split('-').includes(x))
  const out = []; let cur = []
  ordine.forEach((x, i) => { cur.push(x); if (tagli.has(i + 1)) { out.push(cur.join('-')); cur = [] } })
  if (cur.length) out.push(cur.join('-'))
  return out
}
const ordina = a => a.slice().sort((x, y) => BANDE.findIndex(b => b[0] === x.split('-')[0]) - BANDE.findIndex(b => b[0] === y.split('-')[0]))

// ⚠ UNA VARIANTE `md` COPRE md E lg — è la cascata di Bootstrap, ed è la
// convenzione di denominazione scelta per questa libreria («nomi semplici +
// cascata nel modo»). Confrontando le ETICHETTE, `Footer` con varianti
// `xs | sm | md` risultava diverso dal kit `xs | sm | md-lg`: sono la stessa
// cosa scritta in due modi, e la famiglia era GIÀ giusta. Il confronto si fa
// sui TAGLI — dove comincia una variante nuova — non su come si chiamano.
const aPartizione = valori => {
  const idx = BANDE.map(([b]) => b)
  // Ogni valore vale per la banda MINORE che nomina: `lg-md-sm` comincia a sm.
  const inizi = [...new Set(valori.map(v => Math.min(...v.split('-')
    .map(x => idx.indexOf(x)).filter(i => i >= 0))))].filter(i => i >= 0).sort((a, b) => a - b)
  if (!inizi.length) return []
  const out = []
  for (let k = 0; k < inizi.length; k++) {
    const fine = k + 1 < inizi.length ? inizi[k + 1] : idx.length
    out.push(idx.slice(inizi[k], fine).join('-'))
  }
  // Se la prima variante non parte da xs, le bande sotto non sono coperte: si
  // dichiara, invece di far finta che il primo gruppo cominci da xs.
  if (inizi[0] > 0) out.unshift('(scoperto:' + idx.slice(0, inizi[0]).join('-') + ')')
  return out
}
const disallineate = []
for (const r of misurabili) {
  const g = geo.get(r.nome)
  if (!g) continue
  // La scatola entra nella partizione solo se l'elemento NON e' fluido: su un
  // elemento fluido la larghezza e' una proprieta' della pagina, non sua.
  const base = r.fluida ? r.asse : raffina(r.asse, r.asseConScatola)
  r.asseKit = raffina(base, assiRiflusso.get(r.nome))
  const kitCambia = r.asseKit.length > 1
  // La scatola cambia mentre le proprieta' no, e l'elemento non e' fluido: allora
  // l'asse porta l'unica cosa che quel componente ha da dire, e «di troppo» sarebbe
  // esattamente il verdetto sbagliato.
  // ⚠ QUANDO L'UNICA COSA CHE SI MUOVE È LA SCATOLA, IL VERDETTO È INSTABILE.
  // La fluidità si decide su quattro campioni — «quattro larghezze diverse ⇒
  // fluido» — ed è un'euristica, non una misura. Su un elemento la cui
  // dimensione la scrive il JS in percentuale (una barra di avanzamento, un
  // pallino di carosello a runtime) due bande possono ritrovarsi larghe uguali
  // PER CASO: allora `fluida` diventa falsa, la scatola entra nella firma, e
  // l'elemento risulta «cambiare col breakpoint» quando il suo CSS non cambia
  // affatto. Misurato su `progress-bar/item`: due esecuzioni a poche ore di
  // distanza hanno dato 20/20,75/27,61/28,33 e poi 20/20/23,08/22,72 — firma CSS
  // identica alle quattro larghezze in entrambe, e verdetto opposto.
  //
  // Non è correggibile dentro una sola esecuzione: serve una seconda misura, e
  // la regola è che una scatola che cambia FRA DUE ESECUZIONI non è una
  // proprietà del breakpoint. Finché non c'è, si dichiara il sospetto invece di
  // emettere un verdetto pulito — il costo di una variante creata per niente è
  // più alto di quello di una riga di rapporto in più.
  // «Solo la scatola» vuol dire: né le proprietà CSS né l'impaginazione dei
  // discendenti discriminano. Se `riflusso` vede una forma diversa fra due
  // bande, la prova è indipendente dalla scatola e il sospetto non si applica —
  // marcarlo lo stesso metterebbe in dubbio famiglie come `Tile/Default`, che
  // rifluisce per davvero (xs | sm | md-lg) e non ha niente di instabile.
  //
  // ⚠ E IL RIFLUSSO NON BASTA A SALVARE IL VERDETTO SE L'ELEMENTO È FLUIDO.
  // La condizione qui sopra («se riflusso discrimina, la prova è indipendente»)
  // è vera solo finché il riflusso misura una FORMA. Su un elemento fluido i
  // discendenti scalano col contenitore per costruzione, e quando `riflusso` non
  // trova righe diverse ripiega sulle DIMENSIONI ASSOLUTE dei figli: quelle si
  // muovono sempre. Misurato su `slider`, che risultava `xs-sm | md-lg` con
  // 75,25 → 218,5: è `.form-range-track`, la porzione riempita, la cui larghezza
  // la scrive il JS in percentuale del valore — 25% di 301/654/874/1074 fa
  // 75,25/163,5/218,5/268,5, quattro numeri diversi e nessuna regola CSS dietro.
  // Il rapporto ne aveva visti due uguali per caso, esattamente come
  // `progress-bar/item`. Quindi: su un elemento FLUIDO le cui proprietà CSS non
  // cambiano, il sospetto vale comunque.
  const rifl = assiRiflusso.get(r.nome)
  const soloScatola = kitCambia && r.asse.length === 1 && (!rifl || rifl.length <= 1 || r.fluida)
  const sospetto = soloScatola
    ? (r.fluida && rifl && rifl.length > 1
      ? '  ⚠ elemento FLUIDO e nessuna proprietà CSS cambia: il riflusso può essere solo la scala del contenitore — verdetto da confermare con una seconda misura'
      : '  ⚠ solo la SCATOLA cambia, le proprietà CSS no: verdetto da confermare con una seconda misura')
    : ''
  // Chi non ha varianti ma ha legami per modo NON è muto: risponde col portatore
  // giusto. Resta una domanda aperta — se partizioni le bande come il kit — e per
  // questo ha una classe sua invece di sparire dal rapporto.
  const pm = perModo.get(r.nome)
  if (!g.haAsse && kitCambia && pm && pm.n > 0) {
    disallineate.push([r.nome, 'PER MODO', `il kit cambia (${r.asseKit.join(' | ')}); nessuna variante, ma ${pm.n} variabili per modo (${pm.vars.slice(0, 3).join(', ')}${pm.vars.length > 3 ? ', …' : ''}) — verificare che partizionino come il kit`])
  }
  else if (!g.haAsse && kitCambia) disallineate.push([r.nome, 'MANCA', `il kit cambia (${r.asseKit.join(' | ')}) e la famiglia non ha ne' varianti ne' legami per modo${pm && pm.altre ? ` (${pm.altre} legami, ma di un'altra collection: tema, non breakpoint)` : ''}${sospetto}`])
  else if (g.haAsse && !kitCambia && aPartizione(g.gruppi).length > 1) disallineate.push([r.nome, 'DI TROPPO', `${g.gruppi.length} varianti di breakpoint (${ordina(g.gruppi).join(', ')}) e il kit non cambia: ne' proprieta', ne' scatola, ne' impaginazione`])
  else if (g.haAsse && kitCambia) {
    const figma = aPartizione(g.gruppi)
    if (figma.join(' | ') !== r.asseKit.join(' | ')) {
      const troppe = figma.length - r.asseKit.length
      disallineate.push([r.nome, 'DIVERSO', `Figma ${ordina(g.gruppi).join(', ')} → ${figma.join(' | ')}  ·  kit ${r.asseKit.join(' | ')}` + (troppe > 0 ? `   (${troppe} in piu' per riga)` : '')])
    }
  }
}
if (disallineate.length) {
  console.log(`\nASSE BREAKPOINT: FIGMA ⇄ KIT — ${disallineate.length} famiglie disallineate\n`)
  if (!perModo.size) console.log(`  ⚠ manca scratchpad/gate/permodo.tsv: «MANCA» qui vuol dire «non ha varianti», non\n    «non risponde» — rigenerarlo con tools/gate/dump_permodo.js.\n`)
  for (const cl of ['MANCA', 'PER MODO', 'DI TROPPO', 'DIVERSO']) {
    const q = disallineate.filter(d => d[1] === cl)
    if (!q.length) continue
    console.log(`  ${cl}  (${q.length})`)
    for (const d of q) console.log(`      ${d[0].padEnd(46)} ${d[2]}`)
  }
  console.log(`\n  ⚠ «Il kit non cambia» vale sulle PROPRIETA' MISURATE dell'elemento ancorato:`)
  console.log(`    padding, raggio, bordo, colori, tipografia. Una famiglia puo' cambiare dentro`)
  console.log(`    — riflusso, posizione dell'immagine, colonne — senza che nessuna di queste si`)
  console.log(`    muova. "Di troppo" e' quindi una DOMANDA, non un verdetto.`)
}

const nonMisurabili = righe.filter(r => r.nota)
if (nonMisurabili.length) {
  console.log(`\nNON MISURABILI — ${nonMisurabili.length}\n`)
  for (const r of nonMisurabili) console.log(`  ${r.nome.padEnd(46)} ${r.nota}`)
}
console.log(`\n  L'altezza e' tenuta FUORI dalla firma: su un contenitore segue il contenuto,`)
console.log(`  e includerla farebbe risultare "cambiato" ogni riflusso di testo. Con l'altezza`)
console.log(`  dentro, le partizioni sarebbero:`)
const conH = new Map()
for (const r of misurabili) {
  const k = r.asseConAltezza.join(' | ')
  conH.set(k, (conH.get(k) || 0) + 1)
}
for (const [k, n] of [...conH].sort((a, b) => b[1] - a[1]).slice(0, 6)) console.log(`      ${k.padEnd(28)} ${n}`)
console.log('')
