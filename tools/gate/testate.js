// Genera la testata di ogni page di libreria: `page-header · <page>` in (0,0), 1440 di larghezza,
// bianca come le tavole guida (la versione blu era troppo pesante: rilievo dell'utente, 28/09).
// Struttura delle page (decisione dell'utente, 28/09): i DIVISORI separano le categorie; la prima
// page di un gruppo, in MAIUSCOLO, è la page di CATEGORIA: SENZA componenti, solo descrizione e indice
// delle famiglie (decisione dell'utente, 28/09); le page seguenti sono le famiglie, e le piccole stanno
// raggruppate in page dal nome parlante (Body sections, Media, Wayfinding…). La testata di categoria elenca le sue famiglie,
// quella di famiglia rimanda alla categoria. Come l'Indice è una cache dei nomi: si RIGENERA.
// Idempotente: toglie la testata vecchia e sposta il resto della page della differenza d'altezza
// (l'offset applicato sta in sharedPluginData 'posteit/testata-offset' della page).
const W = 1440, GAP_SOTTO = 160 // il metro è la vista di Figma a zoom 100% (1150-1400 px di tela): ciò che sta
// più a destra non si vede, quindi si va IN BASSO, non a destra (rilievo dell'utente con screenshot, 28/09)
const SALTA = ['Cover', 'Indice', 'Foundations', 'Pages']
const DESC = {
  'CONTENT SECTIONS': 'Fasce di pagina già composte: per comporre una pagina si parte da qui.',
  'Abstract': 'L’apertura della pagina: titolo, sottotitolo e percorso, nelle versioni per sito pubblico, area personale, accesso e funnel.',
  'Hero': 'L’apertura con immagine: la promozione della home e le schede prodotto.',
  'ACTION': 'Bottoni, gruppi di bottoni e link.',
  'Buttons': 'I bottoni: pieni, di default, su fondo colorato, di sola icona.',
  'Button groups': 'Bottoni e chip in gruppo: allineamento, impilamento a xs, selezione singola o multipla.',
  'DISPLAY': 'Tutto ciò che mostra contenuto: card, box, accordion, liste, tabelle, caroselli, media.',
  'Card': 'Le card del sito: di default, con fondo, con immagine, reattive, dettagliate, a mosaico.',
  'Accordions': 'Contenuti che si aprono e si chiudono, dalle domande frequenti alle credenziali di PosteID.',
  'Boxes': 'Box con fascia colorata, file, pagamenti e liste di documenti, e i media object: illustrazione e testo affiancati, come «Cosa ti serve».',
  'Carousels': 'Caroselli di card e di banner, con puntini e frecce.',
  'Tables': 'Tabelle, righe specializzate e tabelle con didascalia (figure-table).',
  'Lists': 'Liste puntate, con spunta e con freccia.',
  'Advantage': 'I vantaggi di un prodotto, in elenco o in tabella.',
  'FEEDBACK': 'Lo stato e la risposta del sistema: progress, messaggi, esiti, tag.',
  'Progress': 'L’avanzamento: barre, stepper, passi e anello di completamento del profilo.',
  'Messages': 'I messaggi di sistema in tre misure, con l’icona di stato.',
  'INPUT': 'I campi dei form: testo, select, toggle, slider, upload.',
  'Text inputs': 'Campi di testo, codice OTP, ricerca e area di testo, con i loro stati.',
  'Toggles': 'Checkbox, radio e interruttori, singoli o in gruppo.',
  'NAVIGATION': 'Header e footer, menu, tab, breadcrumb, paginazione.',
  'Headers': 'La testata del sito: una famiglia sola per sito pubblico, area personale e flussi operativi, più la barra del carrello.',
  'Footer': 'Il piede del sito, nelle versioni per sito pubblico, funnel e co-branding, coi suoi pezzi.',
  'Tabs': 'Schede orizzontali e verticali.',
  'Drilldown menu': 'Il menu a livelli: voci, sezioni e separatori. Lavori in corso (WIP): la famiglia non è ancora completa né verificata sul kit HTML, e può cambiare.',
  'Offcanvas': 'I pannelli laterali: menu, assistenza, siti, bacheca e profilo.',
  'OVERLAY': 'Ciò che si apre sopra la pagina: modali, popover, scrim.',
  'Body sections': 'Le fasce che seguono l’apertura: esito, vetrina, campagna, card, pannelli, ricerca, stepper.',
  'Links': 'I link: testuali, a leva, con icona, e il rimando a un contenuto correlato.',
  'Media': 'Video incorporati e animazioni.',
  'Summaries': 'Riepiloghi di dati: il box di riepilogo con i suoi campi e i tile.',
  'Showcases': 'Vetrine di contenuto a contenitori.',
  'Dividers': 'Il separatore fra blocchi di contenuto.',
  'Tag': 'Etichette brevi di stato o di categoria.',
  'Outcome': 'L’esito di un’operazione, positivo o negativo, con i passi successivi.',
  'Selects': 'La scelta da un elenco.',
  'Sliders': 'La scelta di un valore o di un intervallo su una scala.',
  'Uploads': 'Il caricamento di documenti.',
  'Wayfinding': 'Per orientarsi: breadcrumb, paginazione, liste di contenuti e leve.',
  'Social': 'I collegamenti ai canali social.',
  'Modals': 'Le finestre modali.',
  'Popovers': 'I suggerimenti che si aprono accanto a un elemento.',
  'Layout': 'Il guscio di pagina e le strutture che reggono la composizione.',
  'Image assets': 'Immagini e illustrazioni di esempio usate nelle schermate.',
  'Extra': 'Pezzi fuori dal sistema principale — TG Poste, cookie banner, DEM, barre di Safari — e gli strumenti della documentazione.',
}
const TIER = { COMPONENT: 'public', 'BUILDING BLOCK': 'internal', ATOM: 'atom', STRUCTURE: 'structure', CONTENT: 'content', COMPOSITION: 'composition', DOCUMENTATION: 'documentation' }
const isCat = n => n === n.toUpperCase() && /[A-Z]/.test(n)

const ST = {}; for (const s of await figma.getLocalTextStylesAsync()) ST[s.name] = s
const V = {}
for (const c of await figma.variables.getLocalVariableCollectionsAsync()) {
  if (c.name !== '.Documentation') continue
  for (const id of c.variableIds) { const v = await figma.variables.getVariableByIdAsync(id); V[v.name] = v }
}
// il render legge il GREZZO di un paint legato (CLAUDE.md, «Letture che mentono»): si scrive il valore risolto al modo
// di default e poi si lega — col grezzo nero la radice dell'Indice rendeva nera (commento dell'utente, 28/09)
const RAW = {}
async function grezzo(v) { let x = v; for (let i = 0; i < 10 && x; i++) { const c = await figma.variables.getVariableCollectionByIdAsync(x.variableCollectionId); const val = x.valuesByMode[c.defaultModeId]; if (val && val.type === 'VARIABLE_ALIAS') { x = await figma.variables.getVariableByIdAsync(val.id); continue } return val } return null }
const paint = v => { const c = RAW[v.id] || { r: 0, g: 0, b: 0, a: 1 }; return figma.variables.setBoundVariableForPaint({ type: 'SOLID', color: { r: c.r, g: c.g, b: c.b }, opacity: c.a ?? 1 }, 'color', v) }
for (const v of Object.values(V)) if (v && v.resolvedType === 'COLOR') RAW[v.id] = await grezzo(v)

async function T(par, chars, style, col, mode) {
  const t = figma.createText(); par.appendChild(t)
  await t.setTextStyleIdAsync(ST[style].id); await figma.loadFontAsync(t.fontName)
  t.characters = chars; t.fills = [paint(col)]
  if (mode === 'hug') t.textAutoResize = 'WIDTH_AND_HEIGHT'
  else { t.resize(mode, t.height); t.textAutoResize = 'HEIGHT' }
  return t
}
function F(par, name, dir, gap, o = {}) {
  const f = figma.createFrame(); par.appendChild(f); f.name = name
  f.layoutMode = dir; f.itemSpacing = gap; f.fills = []; f.clipsContent = false
  if (o.pad) [f.paddingTop, f.paddingRight, f.paddingBottom, f.paddingLeft] = o.pad
  if (par.layoutMode && par.layoutMode !== 'NONE') f.layoutSizingHorizontal = o.hug ? 'HUG' : 'FILL'
  f.layoutSizingVertical = 'HUG'
  if (o.wrap) { f.layoutWrap = 'WRAP'; f.counterAxisSpacing = o.wrap }
  return f
}
const link = (t, id) => t.setRangeHyperlink(0, t.characters.length, { type: 'NODE', value: id })
async function chip(par, label, id, fill, border) {
  const c = F(par, 'chip · ' + label, 'HORIZONTAL', 0, { pad: [4, 12, 4, 12], hug: true })
  c.cornerRadius = 999; c.fills = [paint(fill)]
  if (border) { c.strokes = [paint(border)]; c.strokeWeight = 1; c.strokeAlign = 'INSIDE'; c.strokesIncludedInLayout = true }
  const t = await T(c, label, '.documentation/token-name', V['ink/strong'], 'hug'); link(t, id)
}

// gruppi dai divisori: categoria = prima page MAIUSCOLA del gruppo
const pagine = []
let cat = null
for (const p of figma.root.children) {
  if (p.isPageDivider) { cat = null; continue }
  if (p.name[0] === '.' || SALTA.includes(p.name)) continue
  if (isCat(p.name)) cat = p
  if (!DESC[p.name]) throw new Error('page senza descrizione: ' + p.name)
  await p.loadAsync()
  pagine.push({ p, cat: cat && cat !== p ? cat : null, isCat: cat === p })
}
const PILL = {}
for (const { p } of pagine) {
  const cerca = (n, d) => {
    if (d > 8 || n.type === 'INSTANCE' || n.type === 'COMPONENT_SET' || n.type === 'COMPONENT') return
    const m = n.name.match(/^block — ([A-Z ]+) · /)
    if (m) { const k = TIER[m[1]]; if (k && !PILL[k] && !/ anatomy$/.test(n.name)) { const pl = n.findOne(x => x.name === 'pill'); if (pl) PILL[k] = pl } return }
    if (n.children) for (const c of n.children) cerca(c, d + 1)
  }
  for (const c of p.children) if (!c.name.startsWith('page-header · ')) cerca(c, 0)
}

const HEAD = {}
async function testata(p, catPage) {
  const old = p.children.find(c => c.name.startsWith('page-header · '))
  if (old) old.remove()
  const h = figma.createFrame(); p.appendChild(h); h.name = 'page-header · ' + p.name
  h.layoutMode = 'VERTICAL'; h.resize(W, 100); h.counterAxisSizingMode = 'FIXED'; h.primaryAxisSizingMode = 'AUTO'
  h.itemSpacing = 28; [h.paddingTop, h.paddingRight, h.paddingBottom, h.paddingLeft] = [64, 80, 56, 80]
  h.fills = []; h.clipsContent = false   // diventa un GROUP alla fine: senza fondo (rilievo dell'utente, 28/09)
  const top = F(h, 'top', 'HORIZONTAL', 24); top.primaryAxisAlignItems = 'SPACE_BETWEEN'
  const eb = await T(top, (catPage ? catPage.name : isCat(p.name) ? 'CATEGORIA' : 'RISORSE') + '  ·  UI LIBRARY WEB', '.documentation/eyebrow-wide', V['accent/info'], 'hug')
  if (catPage && HEAD[catPage.id]) eb.setRangeHyperlink(0, catPage.name.length, { type: 'NODE', value: HEAD[catPage.id] })
  const cols = F(h, 'cols', 'VERTICAL', 40)
  const L = F(cols, 'left', 'VERTICAL', 28), R = F(cols, 'right', 'VERTICAL', 28)
  const head = F(L, 'head', 'VERTICAL', 12)
  await T(head, isCat(p.name) ? p.name[0] + p.name.slice(1).toLowerCase() : p.name, '.documentation/display', V['ink/strong'], 'hug')
  await T(head, DESC[p.name], '.documentation/title', V['ink/muted'], 880)
  // al posto della legenda uguale su ogni page, CHE COSA c'è in questa (rilievo dell'utente, 28/09)
  const conta = {}
  const cam = (n, d) => { if (d > 9 || n.type === 'INSTANCE' || n.type === 'COMPONENT_SET' || n.type === 'COMPONENT') return
    const m = n.name.match(/^block — ([A-Z ]+) · (.+)$/); if (m) { if (m[1] !== 'DOCUMENTATION') conta[m[1]] = (conta[m[1]] || 0) + 1; return }
    if (n.children) for (const c of n.children) cam(c, d + 1) }
  for (const c of p.children) if (c !== h) cam(c, 0)
  const tiers = Object.keys(conta)
  if (tiers.length) {
    const leg = F(L, 'tiers', 'HORIZONTAL', 12, { pad: [24, 0, 0, 0] }); leg.counterAxisAlignItems = 'CENTER'
    leg.strokes = [paint(V['divider/color/rule'])]; leg.strokeTopWeight = 1; leg.strokeBottomWeight = 0; leg.strokeLeftWeight = 0; leg.strokeRightWeight = 0; leg.strokeAlign = 'INSIDE'
    const ORD = ['CONTENT', 'COMPOSITION', 'COMPONENT', 'BUILDING BLOCK', 'STRUCTURE', 'ATOM']
    for (const k of ORD.filter(k => conta[k])) {
      const c = F(leg, 'tier · ' + k, 'HORIZONTAL', 6, { hug: true }); c.counterAxisAlignItems = 'CENTER'
      if (PILL[TIER[k]]) { const pl = PILL[TIER[k]].clone(); c.appendChild(pl); if (pl.layoutMode && pl.layoutMode !== 'NONE') pl.layoutSizingHorizontal = 'HUG' }
      await T(c, '× ' + conta[k], '.documentation/label-strong', V['ink/muted'], 'hug')
    }
    const COSA = { CONTENT: 'fasce di pagina già composte', COMPOSITION: 'composizioni pronte da mettere in uno slot', COMPONENT: 'componenti da comporre in pagina', 'BUILDING BLOCK': 'building block: non si usano da soli, si inseriscono negli slot dei componenti', STRUCTURE: 'strutture che reggono la composizione', ATOM: 'atom: pezzi interni dei componenti, non si usano da soli' }
    if (tiers.length === 1) await T(leg, 'Qui ci sono solo ' + COSA[tiers[0]] + '.', '.documentation/note', V['ink/muted'], 'hug')
  }
  // le categorie non hanno componenti (decisione dell'utente, 28/09): niente sommario vuoto
  const figli = p.children.filter(c => c !== h)
  const toc = figli.length ? F(R, 'toc', 'VERTICAL', 10) : null
  if (toc) await T(toc, 'IN QUESTA PAGE', '.documentation/eyebrow-wide', V['ink/muted'], 'hug')
  const w = toc ? F(toc, 'items', 'HORIZONTAL', 6, { wrap: 6 }) : null
  for (const c of figli) {
    if (c === h) continue
    if (c.name.startsWith('guide · ')) await chip(w, 'Guida · ' + c.name.slice(8), c.id, V['tier/documentation/surface'], V['tier/documentation/border'])
    else await chip(w, c.name, c.id, V['tier/lane/surface'], V['tier/lane/border'])
  }
  HEAD[p.id] = top.id; h.setSharedPluginData('posteit', 'right', R.id)
  return h
}
function posa(p, h) {
  const prima = +(p.getSharedPluginData('posteit', 'testata-offset') || 0)
  const dopo = Math.round(h.height) + GAP_SOTTO, d = dopo - prima
  if (d) for (const c of p.children) if (c !== h) c.y += d
  h.x = 0; h.y = 0; p.insertChild(0, h)
  p.setSharedPluginData('posteit', 'testata-offset', String(dopo))
  return d
}
const out = []
// 1. categorie, 2. famiglie (rimandano alla categoria), 3. le categorie elencano le famiglie
for (const x of pagine.filter(x => x.isCat)) x.h = await testata(x.p, null)
for (const x of pagine.filter(x => !x.isCat)) x.h = await testata(x.p, x.cat)
const TIER_NOMI = (p, rx) => { const r = []; const cam = (n, d) => { if (d > 9 || n.type === 'INSTANCE' || n.type === 'COMPONENT_SET' || n.type === 'COMPONENT') return; const m = n.name.match(rx); if (m) { r.push({ n: m[2], id: n.id }); return } if (n.children) for (const c of n.children) cam(c, d + 1) }; for (const c of p.children) if (!c.name.startsWith('page-header')) cam(c, 0); return r }
for (const x of pagine.filter(x => x.isCat)) {
  const fam = pagine.filter(y => y.cat === x.p)
  if (!fam.length) continue
  const R = await figma.getNodeByIdAsync(x.h.getSharedPluginData('posteit', 'right'))
  const box = F(R, 'families', 'VERTICAL', 12); R.insertChild(0, box)
  await T(box, 'LE FAMIGLIE DI QUESTA CATEGORIA', '.documentation/eyebrow-wide', V['ink/muted'], 'hug')
  const grid = F(box, 'grid', 'HORIZONTAL', 16, { wrap: 16 })
  for (const y of fam) {
    const k = F(grid, 'family · ' + y.p.name, 'VERTICAL', 8, { pad: [20, 20, 20, 20] })
    k.layoutSizingHorizontal = 'FIXED'; k.resize(632, k.height); k.layoutSizingVertical = 'HUG'
    k.cornerRadius = 12; k.fills = [paint(V['section/color/surface/default'])]; k.strokes = [paint(V['section/color/border/card'])]; k.strokeWeight = 1; k.strokeAlign = 'INSIDE'; k.strokesIncludedInLayout = true
    const t = await T(k, y.p.name + ' →', '.documentation/title', V['ink/strong'], 'hug'); link(t, HEAD[y.p.id])
    await T(k, DESC[y.p.name], '.documentation/note', V['ink/muted'], 592)
    // i componenti; se la famiglia non ne ha (Advantage), i suoi building block e strutture
    let nomi = TIER_NOMI(y.p, /^block — (COMPONENT|CONTENT|COMPOSITION) · (.+)$/)
    if (!nomi.length) nomi = TIER_NOMI(y.p, /^block — (BUILDING BLOCK|STRUCTURE) · (.+)$/)
    if (nomi.length) { const w = F(k, 'items', 'HORIZONTAL', 6, { wrap: 6 }); for (const c of nomi.slice(0, 10)) await chip(w, c.n, c.id, V['tier/public/surface'], V['tier/public/border']) }
  }
}
// la testata è un GROUP (rilievo dell'utente, 28/09: «facciamoli tutti così: group, quindi senza sfondo»)
for (const x of pagine) {
  x.h.x = 0; x.h.y = 0
  const g = figma.group([...x.h.children], x.p); g.name = x.h.name; x.h.remove(); x.h = g
  g.x = 0; g.y = 0
}
for (const x of pagine) out.push(x.p.name + ' Δ' + posa(x.p, x.h))
return { out, pill: Object.keys(PILL).length }
